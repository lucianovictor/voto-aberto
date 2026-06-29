import os
import sys
from flask import Flask, render_template, jsonify, request
from flask_cors import CORS
from datetime import datetime

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.models import db, Cargo, Partido, Candidato, Projeto, Falta, Promessa, Despesa, Ferias

app = Flask(
    __name__,
    template_folder=os.path.join(os.path.dirname(__file__), 'templates'),
    static_folder=os.path.join(os.path.dirname(__file__), 'static'),
)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(
    os.path.dirname(os.path.dirname(__file__)), 'data', 'voto.db'
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)

with app.app_context():
    db.create_all()
    from backend.seed_data import seed_database
    if not Candidato.query.first():
        seed_database()

ESTADOS_BRASIL = {
    'AC': 'Acre', 'AL': 'Alagoas', 'AP': 'Amapá', 'AM': 'Amazonas',
    'BA': 'Bahia', 'CE': 'Ceará', 'DF': 'Distrito Federal', 'ES': 'Espírito Santo',
    'GO': 'Goiás', 'MA': 'Maranhão', 'MT': 'Mato Grosso', 'MS': 'Mato Grosso do Sul',
    'MG': 'Minas Gerais', 'PA': 'Pará', 'PB': 'Paraíba', 'PR': 'Paraná',
    'PE': 'Pernambuco', 'PI': 'Piauí', 'RJ': 'Rio de Janeiro', 'RN': 'Rio Grande do Norte',
    'RS': 'Rio Grande do Sul', 'RO': 'Rondônia', 'RR': 'Roraima', 'SC': 'Santa Catarina',
    'SP': 'São Paulo', 'SE': 'Sergipe', 'TO': 'Tocantins',
}

@app.context_processor
def inject_globals():
    return {
        'estados': ESTADOS_BRASIL,
        'now': datetime.now(),
    }

@app.route('/')
def index():
    presidentes = Candidato.query.filter_by(cargo_id=1).order_by(Candidato.votos_recebidos.desc()).all()
    governadores = Candidato.query.filter_by(cargo_id=2).order_by(Candidato.estado).all()
    num_deputados = Candidato.query.filter_by(cargo_id=3).count()
    return render_template('index.html', presidentes=presidentes, governadores=governadores, num_deputados=num_deputados)

@app.route('/presidentes')
def presidentes():
    candidatos = Candidato.query.filter_by(cargo_id=1).order_by(Candidato.nome).all()
    return render_template('presidentes.html', candidatos=candidatos)

@app.route('/governadores')
def governadores():
    candidatos = Candidato.query.filter_by(cargo_id=2).order_by(Candidato.estado, Candidato.nome).all()
    estados = ESTADOS_BRASIL
    por_estado = {}
    for c in candidatos:
        por_estado.setdefault(c.estado, []).append(c)
    return render_template('governadores.html', por_estado=por_estado, estados=estados)

@app.route('/estado/<sigla>')
def estado(sigla):
    sigla = sigla.upper()
    nome_estado = ESTADOS_BRASIL.get(sigla)
    if not nome_estado:
        return render_template('404.html'), 404
    candidatos = Candidato.query.filter_by(estado=sigla, cargo_id=2).all()
    return render_template('estado.html', candidatos=candidatos, estado_sigla=sigla, estado_nome=nome_estado)

@app.route('/deputados')
def deputados():
    sigla = request.args.get('estado', '').upper()
    partido_id = request.args.get('partido', type=int)
    q = Candidato.query.filter_by(cargo_id=3)
    if sigla and sigla in ESTADOS_BRASIL:
        q = q.filter_by(estado=sigla)
    if partido_id:
        q = q.filter_by(partido_id=partido_id)
    q = q.order_by(Candidato.estado, Candidato.nome)
    candidatos = q.all()
    partidos = Partido.query.order_by(Partido.sigla).all()
    return render_template('deputados.html', candidatos=candidatos, partidos=partidos, estado_atual=sigla, partido_atual=partido_id)

@app.route('/deputado/<int:id>')
def deputado(id):
    c = Candidato.query.get_or_404(id)
    if c.cargo_id != 3:
        return render_template('404.html'), 404
    projetos = Projeto.query.filter_by(candidato_id=id).order_by(Projeto.id.desc()).limit(50).all()
    faltas = Falta.query.filter_by(candidato_id=id).order_by(Falta.data.desc()).all()
    despesas = Despesa.query.filter_by(candidato_id=id).order_by(Despesa.valor.desc()).limit(20).all()
    ferias = Ferias.query.filter_by(candidato_id=id).order_by(Ferias.data_inicio.desc()).all()
    return render_template('deputado.html', candidato=c, projetos=projetos, faltas=faltas, despesas=despesas, ferias=ferias)

@app.route('/candidato/<int:id>')
def candidato(id):
    c = Candidato.query.get_or_404(id)
    projetos = Projeto.query.filter_by(candidato_id=id).order_by(Projeto.id.desc()).all()
    faltas = Falta.query.filter_by(candidato_id=id).order_by(Falta.data.desc()).all()
    promessas = Promessa.query.filter_by(candidato_id=id).all()
    despesas = Despesa.query.filter_by(candidato_id=id).order_by(Despesa.valor.desc()).limit(20).all()
    ferias = Ferias.query.filter_by(candidato_id=id).order_by(Ferias.data_inicio.desc()).all()
    return render_template('candidato.html', candidato=c, projetos=projetos, faltas=faltas, promessas=promessas, despesas=despesas, ferias=ferias)

@app.route('/comparacao')
def comparacao():
    cargo_id = request.args.get('cargo', 1, type=int)
    ids = request.args.getlist('ids', type=int)
    candidatos = []
    if ids:
        candidatos = Candidato.query.filter(Candidato.id.in_(ids)).all()
    todos = Candidato.query.filter_by(cargo_id=cargo_id).order_by(Candidato.nome).all()
    return render_template('comparacao.html', candidatos=candidatos, todos=todos, cargo_id=cargo_id)

@app.route('/scrape-deputados')
def scrape_deputados():
    try:
        from backend.scraper import scrape_deputados as run_scrape
        run_scrape()
        return jsonify({'status': 'ok', 'message': 'Scraping concluído'})
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 500

@app.route('/api/health')
def api_health():
    try:
        Candidato.query.first()
        db_status = 'ok'
    except Exception:
        db_status = 'error'
    return jsonify({'status': 'ok', 'db': db_status, 'timestamp': datetime.utcnow().isoformat()})

def _cargo_dict(c):
    return {'id': c.id, 'nome': c.nome}

def _partido_dict(p):
    return {'id': p.id, 'sigla': p.sigla, 'nome': p.nome, 'numero': p.numero}

def _candidato_dict(c):
    return {
        'id': c.id, 'nome': c.nome, 'nomeCompleto': c.nome_completo,
        'cargoId': c.cargo_id, 'partidoId': c.partido_id,
        'cargo': _cargo_dict(c.cargo), 'partido': _partido_dict(c.partido),
        'estado': c.estado, 'municipio': c.municipio,
        'fotoUrl': c.foto_url,
        'salarioBruto': c.salario_bruto, 'salarioLiquido': c.salario_liquido,
        'biografia': c.biografia, 'dataNascimento': str(c.data_nascimento) if c.data_nascimento else None,
        'email': c.email, 'site': c.site,
        'votosRecebidos': c.votos_recebidos, 'eleito': c.eleito, 'turno': c.turno,
        'verbaUtilizada': c.verba_utilizada,
        'diasTrabalhados': c.dias_trabalhados,
        'diasPrevistos': c.dias_previstos,
        'legislatura': c.legislatura,
        'projetos': [{'id': p.id, 'titulo': p.titulo, 'descricao': p.descricao, 'categoria': p.categoria, 'status': p.status} for p in (c.projetos or [])],
        'faltas': [{'id': f.id, 'data': str(f.data), 'justificativa': f.justificativa, 'tipo': f.tipo, 'sessaoTema': f.sessao_tema} for f in (c.faltas or [])],
        'promessas': [{'id': p.id, 'titulo': p.titulo, 'descricao': p.descricao, 'categoria': p.categoria, 'cumprida': p.cumprida, 'dataPromessa': str(p.data_promessa) if p.data_promessa else None, 'dataCumprimento': str(p.data_cumprimento) if p.data_cumprimento else None, 'grauCumprimento': p.grau_cumprimento} for p in (c.promessas or [])],
        'despesas': [{'id': d.id, 'tipo': d.tipo, 'descricao': d.descricao, 'valor': d.valor, 'data': str(d.data) if d.data else None, 'fornecedor': d.fornecedor} for d in (c.despesas or [])],
        'ferias': [{'id': f.id, 'dataInicio': str(f.data_inicio), 'dataFim': str(f.data_fim), 'tipo': f.tipo, 'observacao': f.observacao, 'dias': f.dias} for f in (c.ferias or [])],
    }

@app.route('/api/presidentes')
def api_presidentes():
    candidatos = Candidato.query.filter_by(cargo_id=1).order_by(Candidato.nome).all()
    return jsonify([_candidato_dict(c) for c in candidatos])

@app.route('/api/governadores')
def api_governadores():
    candidatos = Candidato.query.filter_by(cargo_id=2).order_by(Candidato.estado, Candidato.nome).all()
    return jsonify([_candidato_dict(c) for c in candidatos])

@app.route('/api/candidatos')
def api_candidatos():
    cargo = request.args.get('cargo', type=int)
    estado = request.args.get('estado')
    q = Candidato.query
    if cargo:
        q = q.filter_by(cargo_id=cargo)
    if estado:
        q = q.filter_by(estado=estado.upper())
    candidatos = q.all()
    return jsonify([_candidato_dict(c) for c in candidatos])

@app.route('/api/deputados')
def api_deputados():
    estado = request.args.get('estado')
    partido = request.args.get('partido')
    nome = request.args.get('nome', '').strip()
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 50, type=int)

    q = Candidato.query.filter_by(cargo_id=3)
    if estado:
        q = q.filter_by(estado=estado.upper())
    if partido:
        q = q.filter_by(partido_id=int(partido))
    if nome:
        q = q.filter(Candidato.nome.ilike(f'%{nome}%'))

    total = q.count()
    per_page = min(max(per_page, 1), 200)
    candidatos = q.order_by(Candidato.estado, Candidato.nome).offset((page - 1) * per_page).limit(per_page).all()

    data = [{
        'id': c.id, 'nome': c.nome, 'partido': c.partido.sigla,
        'estado': c.estado, 'fotoUrl': c.foto_url,
        'verbaUtilizada': c.verba_utilizada,
        'diasTrabalhados': c.dias_trabalhados,
        'diasPrevistos': c.dias_previstos,
        'numProjetos': len(c.projetos or []),
        'numFaltas': len(c.faltas or []),
    } for c in candidatos]

    return jsonify({
        'data': data,
        'total': total,
        'page': page,
        'per_page': per_page,
        'total_pages': (total + per_page - 1) // per_page,
    })

@app.route('/api/deputado/<int:id>')
def api_deputado(id):
    c = Candidato.query.get_or_404(id)
    if c.cargo_id != 3:
        return jsonify({'error': 'Não é um deputado'}), 404
    return jsonify({
        'id': c.id, 'nome': c.nome,
        'partido': c.partido.sigla, 'estado': c.estado,
        'fotoUrl': c.foto_url, 'email': c.email,
        'salarioBruto': c.salario_bruto,
        'salarioLiquido': c.salario_liquido,
        'verbaUtilizada': c.verba_utilizada,
        'diasTrabalhados': c.dias_trabalhados,
        'diasPrevistos': c.dias_previstos,
        'projetos': [{'id': p.id, 'titulo': p.titulo, 'descricao': p.descricao, 'categoria': p.categoria, 'status': p.status} for p in (c.projetos or [])],
        'faltas': [{'id': f.id, 'data': str(f.data), 'tipo': f.tipo, 'justificativa': f.justificativa, 'sessaoTema': f.sessao_tema} for f in (c.faltas or [])],
        'despesas': [{'tipo': d.tipo, 'valor': d.valor, 'data': str(d.data), 'fornecedor': d.fornecedor} for d in (c.despesas or [])],
    })

@app.route('/api/candidato/<int:id>')
def api_candidato(id):
    c = Candidato.query.get_or_404(id)
    return jsonify(_candidato_dict(c))

@app.route('/api/estado/<sigla>')
def api_estado(sigla):
    sigla = sigla.upper()
    candidatos = Candidato.query.filter_by(estado=sigla, cargo_id=2).all()
    return jsonify([_candidato_dict(c) for c in candidatos])

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
