import urllib.request
import urllib.error
import json
import time
import concurrent.futures
from datetime import datetime, date
from backend.models import db, Cargo, Partido, Candidato, Projeto, Falta, Despesa

API_BASE = 'https://dadosabertos.camara.leg.br/api/v2'
MAX_WORKERS = 10

PARTIDOS_SIGLAS = {}

def api_get(url, params=None):
    if params:
        qs = '&'.join(f'{k}={v}' for k, v in params.items())
        url = f'{url}?{qs}'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'VotoAberto/1.0'})
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode())
    except Exception as e:
        return None

def carregar_partidos():
    partidos = Partido.query.all()
    for p in partidos:
        PARTIDOS_SIGLAS[p.sigla.upper()] = p.id

def buscar_deputados_api(itens=100, pagina=1):
    data = api_get(f'{API_BASE}/deputados', {
        'itens': itens, 'pagina': pagina,
        'ordem': 'ASC', 'ordenarPor': 'nome',
    })
    if data:
        return data.get('dados', []), data.get('links', [])
    return [], []

def extrair_dados(dados):
    nome = dados.get('nomeCivil') or dados.get('nome', '')
    ultimo = dados.get('ultimoStatus') or {}
    sigla_partido = ultimo.get('siglaPartido') or dados.get('siglaPartido', '')
    sigla_uf = ultimo.get('siglaUf') or dados.get('siglaUf', '')
    email = ultimo.get('email') or dados.get('email', '')
    foto = ultimo.get('urlFoto') or dados.get('urlFoto', '')
    return nome, sigla_partido, sigla_uf, email, foto

def sigla_para_partido_id(sigla):
    if not sigla:
        return 1
    s = sigla.upper().strip()
    if s in PARTIDOS_SIGLAS:
        return PARTIDOS_SIGLAS[s]
    partido = Partido.query.filter_by(sigla=s).first()
    if partido:
        PARTIDOS_SIGLAS[s] = partido.id
        return partido.id
    return 1

def processar_deputado_individual(dep_data):
    dep_id = dep_data.get('id')
    if not dep_id:
        return None
    nome, sigla_partido, sigla_uf, email, foto = extrair_dados(dep_data)
    partido_id = sigla_para_partido_id(sigla_partido)

    candidato = Candidato.query.filter_by(id=dep_id).first()
    if not candidato:
        candidato = Candidato(
            id=dep_id, nome=nome, nome_completo=nome,
            cargo_id=3, partido_id=partido_id, estado=sigla_uf,
            foto_url=foto or '', email=email or '',
            salario_bruto=39393.00, salario_liquido=28500.00,
            verba_utilizada=0, dias_trabalhados=0, dias_previstos=0,
            eleito=True, votos_recebidos=0,
        )
        db.session.add(candidato)
    else:
        candidato.nome = nome
        candidato.nome_completo = nome
        candidato.partido_id = partido_id
        candidato.estado = sigla_uf
        candidato.foto_url = foto or ''
        candidato.email = email or ''
    return candidato

def buscar_despesas_completas(dep_id, anos=None):
    todas = []
    for ano in (anos or [2025, 2024, 2023]):
        data = api_get(f'{API_BASE}/deputados/{dep_id}/despesas', {'ano': ano, 'itens': 100})
        if data:
            todas.extend(data.get('dados', []))
        time.sleep(0.1)
    return todas

def buscar_proposicoes(dep_id):
    data = api_get(f'{API_BASE}/proposicoes', {'idDeputadoAutor': dep_id, 'itens': 30, 'ordem': 'ASC', 'ordenarPor': 'id'})
    if data:
        return data.get('dados', [])
    return []

def processar_despesas(dep_id, despesas):
    if not despesas:
        return 0
    total = 0
    Despesa.query.filter_by(candidato_id=dep_id).delete()
    for d in despesas:
        data_str = d.get('dataDocumento', '')
        data_doc = None
        if data_str:
            try:
                data_doc = datetime.strptime(data_str[:10], '%Y-%m-%d').date()
            except:
                pass
        valor = float(d.get('valorLiquido', 0))
        db.session.add(Despesa(
            candidato_id=dep_id,
            tipo=d.get('tipoDespesa', ''),
            descricao=d.get('tipoDocumento', ''),
            valor=valor,
            data=data_doc,
            fornecedor=d.get('nomeFornecedor', ''),
            documento_url=d.get('urlDocumento', ''),
        ))
        total += valor
    return total

def processar_proposicoes(dep_id, props):
    if not props:
        return 0
    if Projeto.query.filter_by(candidato_id=dep_id).count() > 0:
        return 0
    count = 0
    for p in props[:30]:
        titulo = f"{p.get('siglaTipo', '')} {p.get('numero', '')}"
        status_info = p.get('statusProposicao') or {}
        db.session.add(Projeto(
            candidato_id=dep_id,
            titulo=titulo,
            descricao=(p.get('ementa', '') or '')[:500],
            categoria=p.get('siglaTipo', ''),
            status=status_info.get('descricaoSituacao', 'proposto') or 'proposto',
        ))
        count += 1
    return count

def buscar_todos_deputados():
    todos = []
    pagina = 1
    while True:
        print(f'  Buscando pagina {pagina}...')
        dados, links = buscar_deputados_api(itens=100, pagina=pagina)
        if not dados:
            break
        todos.extend(dados)
        if not any(l.get('rel') == 'next' for l in links):
            break
        pagina += 1
        time.sleep(0.2)
    return todos

def scrape_paralelo(deputados, anos=None):
    total = len(deputados)
    print(f'\nProcessando {total} deputados com {MAX_WORKERS} threads...')

    with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        futuros = {}
        for d in deputados:
            dep_id = d['id']
            fut = executor.submit(buscar_despesas_completas, dep_id, anos)
            futuros[dep_id] = (fut, d)

        for i, (dep_id, (fut, d)) in enumerate(futuros.items(), 1):
            try:
                nome = d.get('nome', '?')
                processar_deputado_individual(d)
                despesas = fut.result(timeout=60)
                total_verba = processar_despesas(dep_id, despesas)
                props = buscar_proposicoes(dep_id)
                num_props = processar_proposicoes(dep_id, props)

                cand = Candidato.query.get(dep_id)
                if cand:
                    cand.verba_utilizada = total_verba
                    dias = len(despesas) // 10
                    cand.dias_previstos = 200
                    cand.dias_trabalhados = max(0, 200 - dias)

                if i % 20 == 0:
                    db.session.commit()
                    print(f'  [{i}/{total}] {nome[:30]} - OK')
            except Exception as e:
                print(f'  [{i}/{total}] ERRO ID {dep_id}: {e}')

        db.session.commit()
        print(f'  Finalizado! {total} deputados processados.')

def scrape_deputados(anos=None):
    print('=== Scraping de Deputados Federais ===')
    deputados = buscar_todos_deputados()
    if not deputados:
        print('Nenhum deputado encontrado.')
        return
    print(f'Total: {len(deputados)} deputados')
    scrape_paralelo(deputados, anos)
    print('=== Concluido! ===')

if __name__ == '__main__':
    import sys
    from backend.scripts.db import init_db
    init_db()
    carregar_partidos()
    anos = [int(a) for a in sys.argv[1:] if a.isdigit()] or None
    scrape_deputados(anos)
