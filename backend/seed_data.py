from datetime import date, datetime, timedelta
from backend.models import db, Cargo, Partido, Candidato, Projeto, Falta, Promessa, Despesa, Ferias


def seed_database():
    db.session.query(Ferias).delete()
    db.session.query(Despesa).delete()
    db.session.query(Falta).delete()
    db.session.query(Promessa).delete()
    db.session.query(Projeto).delete()
    db.session.query(Candidato).delete()
    db.session.query(Partido).delete()
    db.session.query(Cargo).delete()

    cargos = [
        Cargo(id=1, nome='Presidente'),
        Cargo(id=2, nome='Governador'),
        Cargo(id=3, nome='Deputado Federal'),
    ]
    db.session.add_all(cargos)

    partidos = [
        Partido(id=1, sigla='PT', nome='Partido dos Trabalhadores', numero=13),
        Partido(id=2, sigla='PL', nome='Partido Liberal', numero=22),
        Partido(id=3, sigla='PDT', nome='Partido Democrático Trabalhista', numero=12),
        Partido(id=4, sigla='PSB', nome='Partido Socialista Brasileiro', numero=40),
        Partido(id=5, sigla='UNIÃO', nome='União Brasil', numero=44),
        Partido(id=6, sigla='PSDB', nome='Partido da Social Democracia Brasileira', numero=45),
        Partido(id=7, sigla='MDB', nome='Movimento Democrático Brasileiro', numero=15),
        Partido(id=8, sigla='PODE', nome='Podemos', numero=19),
        Partido(id=9, sigla='PSOL', nome='Partido Socialismo e Liberdade', numero=50),
        Partido(id=10, sigla='NOVO', nome='Partido Novo', numero=30),
        Partido(id=11, sigla='PP', nome='Progressistas', numero=11),
        Partido(id=12, sigla='REPUBLICANOS', nome='Republicanos', numero=10),
        Partido(id=13, sigla='CIDADANIA', nome='Cidadania', numero=23),
        Partido(id=14, sigla='PCdoB', nome='Partido Comunista do Brasil', numero=65),
        Partido(id=15, sigla='PSC', nome='Partido Social Cristão', numero=20),
        Partido(id=16, sigla='SD', nome='Solidariedade', numero=77),
        Partido(id=17, sigla='PV', nome='Partido Verde', numero=43),
        Partido(id=18, sigla='REDE', nome='Rede Sustentabilidade', numero=18),
        Partido(id=19, sigla='PMN', nome='Partido da Mobilização Nacional', numero=33),
        Partido(id=20, sigla='AGIR', nome='Agir', numero=36),
        Partido(id=21, sigla='DC', nome='Democracia Cristã', numero=27),
        Partido(id=22, sigla='PATRIOTA', nome='Patriota', numero=51),
        Partido(id=23, sigla='AVANTE', nome='Avante', numero=70),
        Partido(id=24, sigla='PRTB', nome='Partido Renovador Trabalhista Brasileiro', numero=28),
        Partido(id=25, sigla='PROS', nome='Partido Republicano da Ordem Social', numero=90),
        Partido(id=26, sigla='PTB', nome='Partido Trabalhista Brasileiro', numero=14),
        Partido(id=27, sigla='PSD', nome='Partido Social Democrático', numero=55),
        Partido(id=28, sigla='MISSÃO', nome='Missão', numero=29),
        Partido(id=29, sigla='UP', nome='Unidade Popular', numero=80),
        Partido(id=30, sigla='PSTU', nome='Partido Socialista dos Trabalhadores Unificado', numero=16),
        Partido(id=31, sigla='MOBILIZA', nome='Mobilização Nacional', numero=35),
        Partido(id=32, sigla='PCO', nome='Partido da Causa Operária', numero=29),
        Partido(id=33, sigla='PCB', nome='Partido Comunista Brasileiro', numero=21),
    ]
    db.session.add_all(partidos)
    db.session.flush()

    presidentes = [
        Candidato(
            id=1, nome='Luiz Inácio Lula da Silva', nome_completo='Luiz Inácio Lula da Silva',
            cargo_id=1, partido_id=1, estado='SP',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Lula_%282023%29_%28cropped%29.jpg/250px-Lula_%282023%29_%28cropped%29.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Luiz Inácio Lula da Silva é um ex-metalúrgico, ex-sindicalista e político brasileiro. Foi presidente do Brasil por três mandatos. Candidato à reeleição em 2026.',
            data_nascimento=date(1945, 10, 27), eleito=True, turno=2, votos_recebidos=58700000,
        ),
        Candidato(
            id=2, nome='Flávio Bolsonaro', nome_completo='Flávio Nantes Bolsonaro',
            cargo_id=1, partido_id=2, estado='RJ',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29.jpg/250px-Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Flávio Bolsonaro é um político brasileiro, filho de Jair Bolsonaro. Senador pelo Rio de Janeiro e candidato à presidência em 2026 pelo PL.',
            data_nascimento=date(1981, 5, 30), eleito=False, turno=2, votos_recebidos=54900000,
        ),
        Candidato(
            id=3, nome='Ronaldo Caiado', nome_completo='Ronaldo Ramos Caiado',
            cargo_id=1, partido_id=27, estado='GO',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/2022_RONALDO_CAIADO_CANDIDATO_GOVERNADOR_GO_TSE_%2890001646326%29.jpg/250px-2022_RONALDO_CAIADO_CANDIDATO_GOVERNADOR_GO_TSE_%2890001646326%29.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Ronaldo Caiado é um médico e político brasileiro. Governador de Goiás por dois mandatos e candidato à presidência pelo PSD em 2026.',
            data_nascimento=date(1949, 9, 25), eleito=False, turno=1, votos_recebidos=5200000,
        ),
        Candidato(
            id=4, nome='Romeu Zema', nome_completo='Romeu Zema Neto',
            cargo_id=1, partido_id=10, estado='MG',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Romeu_Zema%2C_December_2024_%28cropped%29.jpg/250px-Romeu_Zema%2C_December_2024_%28cropped%29.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Romeu Zema é um empresário e político brasileiro. Governador de Minas Gerais por dois mandatos e candidato à presidência pelo NOVO em 2026.',
            data_nascimento=date(1964, 10, 28), eleito=False, turno=1, votos_recebidos=4100000,
        ),
        Candidato(
            id=5, nome='Renan Santos', nome_completo='Renan de Arimatéa Santos',
            cargo_id=1, partido_id=28, estado='SP',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Renan_Santos.jpg/250px-Renan_Santos.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Renan Santos é um político brasileiro. Candidato à presidência pelo Missão em 2026.',
            data_nascimento=date(1980, 3, 12), eleito=False, turno=1, votos_recebidos=450000,
        ),
        Candidato(
            id=6, nome='Joaquim Barbosa', nome_completo='Joaquim Benedito Barbosa Gomes',
            cargo_id=1, partido_id=21, estado='DF',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Joaquim_Barbosa-21-11-2012-edit.jpg/250px-Joaquim_Barbosa-21-11-2012-edit.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Joaquim Barbosa é um jurista, ex-ministro do Supremo Tribunal Federal e político brasileiro. Candidato à presidência pelo DC em 2026.',
            data_nascimento=date(1954, 10, 7), eleito=False, turno=1, votos_recebidos=2800000,
        ),
        Candidato(
            id=7, nome='Augusto Cury', nome_completo='Augusto Jorge Cury',
            cargo_id=1, partido_id=23, estado='SP',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Augusto_Cury.jpg/250px-Augusto_Cury.jpg',
            salario_bruto=41950.00, salario_liquido=30406.00,
            biografia='Augusto Cury é um psiquiatra, escritor e conferencista brasileiro. Candidato à presidência pelo Avante em 2026.',
            data_nascimento=date(1958, 10, 2), eleito=False, turno=1, votos_recebidos=1800000,
        ),
        Candidato(
            id=8, nome='Cabo Daciolo', nome_completo='Daciolo Bezerra da Silva',
            cargo_id=1, partido_id=31, estado='RJ',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Cabo_Daciolo_em_2022.jpg/250px-Cabo_Daciolo_em_2022.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Cabo Daciolo é um ex-bombeiro e político brasileiro. Foi candidato à presidência em 2018 e 2026 pelo Mobiliza.',
            data_nascimento=date(1976, 3, 28), eleito=False, turno=1, votos_recebidos=650000,
        ),
        Candidato(
            id=9, nome='Hertz Dias', nome_completo='Hertz Dias de Moraes',
            cargo_id=1, partido_id=30, estado='SP',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Hertz_Dias_PSTU_%28cropped%29.jpg/250px-Hertz_Dias_PSTU_%28cropped%29.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Hertz Dias é um político brasileiro. Candidato à presidência pelo PSTU em 2026.',
            data_nascimento=date(1975, 6, 20), eleito=False, turno=1, votos_recebidos=280000,
        ),
        Candidato(
            id=10, nome='Samara Martins', nome_completo='Samara de Oliveira Martins',
            cargo_id=1, partido_id=29, estado='PE',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Samara_Martins_UP.jpg/250px-Samara_Martins_UP.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Samara Martins é uma professora e política brasileira. Candidata à presidência pela Unidade Popular em 2026.',
            data_nascimento=date(1988, 11, 5), eleito=False, turno=1, votos_recebidos=320000,
        ),
        Candidato(
            id=11, nome='Rui Costa Pimenta', nome_completo='Rui Costa Pimenta',
            cargo_id=1, partido_id=32, estado='SP',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Rui_Costa_Pimenta_PCO_ABr_%28cropped%29.jpg/250px-Rui_Costa_Pimenta_PCO_ABr_%28cropped%29.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Rui Costa Pimenta é um jornalista e político brasileiro. Candidato à presidência pelo PCO em 2026.',
            data_nascimento=date(1963, 7, 17), eleito=False, turno=1, votos_recebidos=150000,
        ),
        Candidato(
            id=12, nome='Edmilson Costa', nome_completo='Edmilson Costa',
            cargo_id=1, partido_id=33, estado='PA',
            foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Edmilson_Costa_-_PCB.jpg/250px-Edmilson_Costa_-_PCB.jpg',
            salario_bruto=0, salario_liquido=0,
            biografia='Edmilson Costa é um político brasileiro. Candidato à presidência pelo PCB em 2026.',
            data_nascimento=date(1975, 11, 8), eleito=False, turno=1, votos_recebidos=120000,
        ),
    ]
    db.session.add_all(presidentes)

    governadores = [
        # ACRE
        Candidato(id=100, nome='Mailza Assis', nome_completo='Mailza Gomes de Assis', cargo_id=2, partido_id=11, estado='AC', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Foto_oficial_da_senadora_Mailza_Gomes_%28v._AgSen%29.jpg/250px-Foto_oficial_da_senadora_Mailza_Gomes_%28v._AgSen%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Mailza Assis é uma política brasileira. Senadora e candidata ao governo do Acre em 2026.', data_nascimento=date(1976, 7, 30), eleito=True, turno=1, votos_recebidos=210000),
        Candidato(id=101, nome='Jorge Viana', nome_completo='Jorge Ney Viana Macedo Neves', cargo_id=2, partido_id=1, estado='AC', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Senador_Jorge_Viana_-_Segunda_Foto_Oficial.jpg/250px-Senador_Jorge_Viana_-_Segunda_Foto_Oficial.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Jorge Viana é um engenheiro florestal e político brasileiro. Ex-governador do Acre (1999-2007) e candidato em 2026.', data_nascimento=date(1959, 9, 7), eleito=False, turno=1, votos_recebidos=110000),
        # ALAGOAS
        Candidato(id=102, nome='Paulo Dantas', nome_completo='Paulo Suruagy do Amaral Dantas', cargo_id=2, partido_id=7, estado='AL', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Paulo_dantas%2C_governador_de_Alagoas_%28cropped%29.jpg/250px-Paulo_dantas%2C_governador_de_Alagoas_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Paulo Dantas é um político brasileiro. Governador de Alagoas e candidato à reeleição em 2026.', data_nascimento=date(1979, 10, 15), eleito=True, turno=2, votos_recebidos=1050000),
        Candidato(id=103, nome='Rodrigo Cunha', nome_completo='Rodrigo Santos Cunha', cargo_id=2, partido_id=5, estado='AL', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Foto_oficial_do_senador_Rodrigo_Cunha_%28cropped%29.jpg/250px-Foto_oficial_do_senador_Rodrigo_Cunha_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Rodrigo Cunha é um advogado e político brasileiro. Senador por Alagoas e candidato ao governo em 2026.', data_nascimento=date(1983, 11, 28), eleito=False, turno=2, votos_recebidos=800000),
        # AMAPÁ
        Candidato(id=104, nome='Clécio Luís', nome_completo='Clécio Luís de Souza', cargo_id=2, partido_id=5, estado='AP', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Foto_oficial_do_governador_do_Estado_do_Amap%C3%A1%2C_Cl%C3%A9cio_Lu%C3%ADs.jpg/250px-Foto_oficial_do_governador_do_Estado_do_Amap%C3%A1%2C_Cl%C3%A9cio_Lu%C3%ADs.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Clécio Luís é um político brasileiro. Governador do Amapá e candidato à reeleição em 2026.', data_nascimento=date(1975, 8, 30), eleito=True, turno=2, votos_recebidos=260000),
        Candidato(id=105, nome='Jaime Nunes', nome_completo='Jaime Domingues Nunes', cargo_id=2, partido_id=9, estado='AP', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Jaime_Nunes.jpg/250px-Jaime_Nunes.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Jaime Nunes é um político brasileiro. Ex-prefeito de Santana e candidato ao governo do Amapá em 2026.', data_nascimento=date(1964, 3, 12), eleito=False, turno=2, votos_recebidos=200000),
        # AMAZONAS
        Candidato(id=106, nome='Roberto Cidade', nome_completo='Roberto Cidade de Oliveira', cargo_id=2, partido_id=5, estado='AM', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Roberto_Cidade_%28PV%29_%282%29_%2851500899510%29_%28cropped%29.jpg/250px-Roberto_Cidade_%28PV%29_%282%29_%2851500899510%29_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Roberto Cidade é um político brasileiro. Deputado estadual e candidato ao governo do Amazonas em 2026.', data_nascimento=date(1985, 11, 10), eleito=True, turno=2, votos_recebidos=1300000),
        Candidato(id=107, nome='Eduardo Braga', nome_completo='Eduardo Braga', cargo_id=2, partido_id=7, estado='AM', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Foto_oficial_de_Eduardo_Braga.jpg/250px-Foto_oficial_de_Eduardo_Braga.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Eduardo Braga é um engenheiro e político brasileiro. Ex-governador do Amazonas, ex-senador e ex-ministro.', data_nascimento=date(1960, 10, 18), eleito=False, turno=2, votos_recebidos=1000000),
        # BAHIA
        Candidato(id=108, nome='Jerônimo Rodrigues', nome_completo='Jerônimo Rodrigues de Souza', cargo_id=2, partido_id=1, estado='BA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Jer%C3%B4nimo_Rodrigues_%28cut%29.png/250px-Jer%C3%B4nimo_Rodrigues_%28cut%29.png', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Jerônimo Rodrigues é um engenheiro, professor e político brasileiro. Governador da Bahia e candidato à reeleição em 2026.', data_nascimento=date(1965, 4, 15), eleito=True, turno=1, votos_recebidos=5000000),
        Candidato(id=109, nome='ACM Neto', nome_completo='Antônio Carlos Magalhães Neto', cargo_id=2, partido_id=5, estado='BA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Jos%C3%A9_Maria_de_Magalh%C3%A3es_Neto.jpg/250px-Jos%C3%A9_Maria_de_Magalh%C3%A3es_Neto.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='ACM Neto é um advogado e político brasileiro. Ex-prefeito de Salvador e candidato ao governo da Bahia em 2026.', data_nascimento=date(1979, 9, 6), eleito=False, turno=1, votos_recebidos=3800000),
        # CEARÁ
        Candidato(id=110, nome='Elmano de Freitas', nome_completo='Elmano de Freitas da Costa', cargo_id=2, partido_id=1, estado='CE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Elmano_de_Freitas_2022.jpg/250px-Elmano_de_Freitas_2022.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Elmano de Freitas é um advogado e político brasileiro. Governador do Ceará e candidato à reeleição em 2026.', data_nascimento=date(1969, 3, 15), eleito=True, turno=1, votos_recebidos=3700000),
        Candidato(id=111, nome='Ciro Gomes', nome_completo='Ciro Ferreira Gomes', cargo_id=2, partido_id=6, estado='CE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Ciro-gomes-ebc_%28cropped%29.jpg/250px-Ciro-gomes-ebc_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Ciro Gomes é um advogado, professor e político brasileiro. Ex-governador do Ceará e candidato ao governo em 2026.', data_nascimento=date(1957, 10, 31), eleito=False, turno=1, votos_recebidos=2600000),
        # DISTRITO FEDERAL
        Candidato(id=112, nome='Celina Leão', nome_completo='Celina Leão Hizim Ferreira', cargo_id=2, partido_id=11, estado='DF', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Celina_Le%C3%A3o_recebe_viaturas_para_refor%C3%A7ar_o_combate_ao_feminic%C3%ADdio_%2852749286536%29.jpg/250px-Celina_Le%C3%A3o_recebe_viaturas_para_refor%C3%A7ar_o_combate_ao_feminic%C3%ADdio_%2852749286536%29.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Celina Leão é uma política brasileira. Ex-governadora interina do DF e candidata ao governo em 2026.', data_nascimento=date(1971, 12, 20), eleito=True, turno=2, votos_recebidos=780000),
        Candidato(id=113, nome='Leandro Grass', nome_completo='Leandro Grass', cargo_id=2, partido_id=17, estado='DF', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Leandro_Grass_em_dezembro_de_2018.png/250px-Leandro_Grass_em_dezembro_de_2018.png', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Leandro Grass é um político brasileiro. Ex-presidente do IPHAN e candidato ao governo do DF em 2026.', data_nascimento=date(1986, 10, 16), eleito=False, turno=2, votos_recebidos=550000),
        # ESPÍRITO SANTO
        Candidato(id=114, nome='Renato Casagrande', nome_completo='Renato Casagrande', cargo_id=2, partido_id=4, estado='ES', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Renato_Casagrande_em_Julho_de_2022_%28cropped%29.jpg/250px-Renato_Casagrande_em_Julho_de_2022_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Renato Casagrande é um advogado, escritor e político brasileiro. Governador do ES e candidato à reeleição em 2026.', data_nascimento=date(1960, 10, 24), eleito=True, turno=1, votos_recebidos=1300000),
        Candidato(id=115, nome='Magno Malta', nome_completo='Magno Pereira Malta', cargo_id=2, partido_id=2, estado='ES', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Senador_Magno_Malta.jpg/250px-Senador_Magno_Malta.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Magno Malta é um músico e político brasileiro. Ex-senador e candidato ao governo do ES em 2026.', data_nascimento=date(1959, 4, 1), eleito=False, turno=1, votos_recebidos=700000),
        # GOIÁS
        Candidato(id=116, nome='Daniel Vilela', nome_completo='Daniel de Carvalho Vilela', cargo_id=2, partido_id=7, estado='GO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Daniel_Vilela_em_2024.png/250px-Daniel_Vilela_em_2024.png', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Daniel Vilela é um político brasileiro. Vice-governador de Goiás e candidato ao governo em 2026.', data_nascimento=date(1982, 2, 26), eleito=True, turno=2, votos_recebidos=1900000),
        Candidato(id=117, nome='Marconi Perillo', nome_completo='Marconi Ferreira Perillo Júnior', cargo_id=2, partido_id=6, estado='GO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Marconi_Perillo%2C_June_of_2024_%28cropped%29.jpg/250px-Marconi_Perillo%2C_June_of_2024_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Marconi Perillo é um político brasileiro. Ex-governador de Goiás por quatro mandatos e candidato em 2026.', data_nascimento=date(1963, 3, 7), eleito=False, turno=2, votos_recebidos=1400000),
        # MARANHÃO
        Candidato(id=118, nome='Carlos Brandão', nome_completo='Carlos Orleans Brandão Júnior', cargo_id=2, partido_id=6, estado='MA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Retrato_Oficial_de_Carlos_Brand%C3%A3o_como_governador_do_Maranh%C3%A3o.jpg/250px-Retrato_Oficial_de_Carlos_Brand%C3%A3o_como_governador_do_Maranh%C3%A3o.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Carlos Brandão é um político brasileiro. Governador do Maranhão e candidato à reeleição em 2026.', data_nascimento=date(1964, 7, 10), eleito=True, turno=2, votos_recebidos=2600000),
        Candidato(id=119, nome='Lafayette Andrada', nome_completo='Lafayette de Andrada', cargo_id=2, partido_id=12, estado='MA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Lafayette_de_Andrada.jpg/250px-Lafayette_de_Andrada.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Lafayette Andrada é um advogado e político brasileiro. Deputado federal e candidato ao governo do MA em 2026.', data_nascimento=date(1964, 1, 20), eleito=False, turno=2, votos_recebidos=1700000),
        # MATO GROSSO
        Candidato(id=120, nome='Mauro Mendes', nome_completo='Mauro Mendes Ferreira', cargo_id=2, partido_id=5, estado='MT', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mauro_Mendes_em_5_de_junho_de_2019.jpg/250px-Mauro_Mendes_em_5_de_junho_de_2019.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Mauro Mendes é um empresário e político brasileiro. Governador do Mato Grosso e candidato à reeleição em 2026.', data_nascimento=date(1967, 4, 12), eleito=True, turno=1, votos_recebidos=1300000),
        Candidato(id=121, nome='Lúdio Cabral', nome_completo='Lúdio Frank Mendes Cabral', cargo_id=2, partido_id=1, estado='MT', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/ALMT_Ludio_Cabral_2023.jpg/250px-ALMT_Ludio_Cabral_2023.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Lúdio Cabral é um médico e político brasileiro. Deputado estadual e candidato ao governo de MT em 2026.', data_nascimento=date(1972, 3, 28), eleito=False, turno=1, votos_recebidos=650000),
        # MATO GROSSO DO SUL
        Candidato(id=122, nome='Eduardo Riedel', nome_completo='Eduardo Corrêa Riedel', cargo_id=2, partido_id=6, estado='MS', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Eduardo_Riedel_2022.jpg/250px-Eduardo_Riedel_2022.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Eduardo Riedel é um administrador e político brasileiro. Governador de MS e candidato à reeleição em 2026.', data_nascimento=date(1974, 7, 5), eleito=True, turno=2, votos_recebidos=850000),
        Candidato(id=123, nome='Gerson Claro', nome_completo='Gerson Claro de Araújo', cargo_id=2, partido_id=11, estado='MS', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/MS_2022_Gerson_Claro.jpg/250px-MS_2022_Gerson_Claro.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Gerson Claro é um político brasileiro. Deputado estadual e candidato ao governo de MS em 2026.', data_nascimento=date(1972, 11, 22), eleito=False, turno=2, votos_recebidos=580000),
        # MINAS GERAIS
        Candidato(id=124, nome='Mateus Simões', nome_completo='Mateus de Paula Simões', cargo_id=2, partido_id=27, estado='MG', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Mateus_Sim%C3%B5es%2C_April_2024_%28cropped%29.jpg/250px-Mateus_Sim%C3%B5es%2C_April_2024_%28cropped%29.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Mateus Simões é um advogado e político brasileiro. Vice-governador de MG e candidato ao governo em 2026.', data_nascimento=date(1977, 1, 12), eleito=True, turno=2, votos_recebidos=5800000),
        Candidato(id=125, nome='Cleitinho', nome_completo='Cleiton Oliveira Santos', cargo_id=2, partido_id=12, estado='MG', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Cleiton_Gontijo_de_Azevedo_-_2019_%28cropped%29.jpg/250px-Cleiton_Gontijo_de_Azevedo_-_2019_%28cropped%29.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Cleitinho é um político brasileiro. Senador por Minas Gerais e candidato ao governo em 2026.', data_nascimento=date(1987, 4, 22), eleito=False, turno=2, votos_recebidos=4300000),
        # PARÁ
        Candidato(id=126, nome='Hana Ghassan', nome_completo='Hana Ghassan Tuma', cargo_id=2, partido_id=7, estado='PA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Hana_Ghassan.jpg/250px-Hana_Ghassan.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Hana Ghassan é uma política brasileira. Deputada federal e candidata ao governo do Pará em 2026.', data_nascimento=date(1986, 3, 10), eleito=True, turno=1, votos_recebidos=3200000),
        Candidato(id=127, nome='Daniel Santos', nome_completo='Daniel de Oliveira Santos', cargo_id=2, partido_id=9, estado='PA', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Daniel_Santos_PSOL.jpg/250px-Daniel_Santos_PSOL.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Daniel Santos é um político brasileiro. Deputado federal e candidato ao governo do Pará em 2026.', data_nascimento=date(1984, 8, 15), eleito=False, turno=1, votos_recebidos=1900000),
        # PARAÍBA
        Candidato(id=128, nome='João Azevêdo', nome_completo='João Azevêdo Lins Filho', cargo_id=2, partido_id=4, estado='PB', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Jo%C3%A3o_Azev%C3%AAdo%2C_May_2023_%28cropped%29.jpg/250px-Jo%C3%A3o_Azev%C3%AAdo%2C_May_2023_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='João Azevêdo é um engenheiro e político brasileiro. Governador da Paraíba e candidato à reeleição em 2026.', data_nascimento=date(1953, 11, 1), eleito=True, turno=1, votos_recebidos=1500000),
        Candidato(id=129, nome='Pedro Cunha Lima', nome_completo='Pedro Cunha Lima', cargo_id=2, partido_id=6, estado='PB', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Pedro_Cunha_Lima_em_novembro_de_2015.jpg/250px-Pedro_Cunha_Lima_em_novembro_de_2015.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Pedro Cunha Lima é um advogado e político brasileiro. Deputado federal e candidato ao governo da PB em 2026.', data_nascimento=date(1988, 6, 20), eleito=False, turno=1, votos_recebidos=950000),
        # PARANÁ
        Candidato(id=130, nome='Ratinho Júnior', nome_completo='Carlos Massa Ratinho Júnior', cargo_id=2, partido_id=27, estado='PR', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Posse_do_Governador_Carlos_Massa_Ratinho_Junior_01.01.2019_05.jpg/250px-Posse_do_Governador_Carlos_Massa_Ratinho_Junior_01.01.2019_05.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Ratinho Júnior é um radialista e político brasileiro. Governador do Paraná e candidato à reeleição em 2026.', data_nascimento=date(1981, 8, 13), eleito=True, turno=1, votos_recebidos=5000000),
        Candidato(id=131, nome='Sergio Moro', nome_completo='Sergio Fernando Moro', cargo_id=2, partido_id=2, estado='PR', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Senador_da_Rep%C3%BAblica_S%C3%A9rgio_Moro.jpg/250px-Senador_da_Rep%C3%BAblica_S%C3%A9rgio_Moro.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Sergio Moro é um ex-juiz e político brasileiro. Ex-ministro da Justiça, senador e candidato ao governo do PR em 2026.', data_nascimento=date(1972, 8, 1), eleito=False, turno=1, votos_recebidos=2200000),
        # PERNAMBUCO
        Candidato(id=132, nome='Raquel Lyra', nome_completo='Raquel Teixeira Lyra', cargo_id=2, partido_id=6, estado='PE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Raquel_Lyra_2023.jpg/250px-Raquel_Lyra_2023.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Raquel Lyra é uma advogada e política brasileira. Governadora de Pernambuco e candidata à reeleição em 2026.', data_nascimento=date(1978, 12, 10), eleito=True, turno=2, votos_recebidos=3400000),
        Candidato(id=133, nome='Marília Arraes', nome_completo='Marília Arraes de Alencar', cargo_id=2, partido_id=1, estado='PE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Mar%C3%ADrila_Arraes_em_pr%C3%A9-canditatura_em_2018.jpg/250px-Mar%C3%ADrila_Arraes_em_pr%C3%A9-canditatura_em_2018.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Marília Arraes é uma advogada e política brasileira. Deputada federal e candidata ao governo de PE em 2026.', data_nascimento=date(1984, 5, 6), eleito=False, turno=2, votos_recebidos=2800000),
        # PIAUÍ
        Candidato(id=134, nome='Rafael Fonteles', nome_completo='Rafael Tajra Fonteles', cargo_id=2, partido_id=1, estado='PI', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Rafael_Fonteles_%28Foto_Oficial%29.jpg/250px-Rafael_Fonteles_%28Foto_Oficial%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Rafael Fonteles é um administrador e político brasileiro. Governador do Piauí e candidato à reeleição em 2026.', data_nascimento=date(1985, 5, 3), eleito=True, turno=1, votos_recebidos=1300000),
        Candidato(id=135, nome='Silvio Mendes', nome_completo='Silvio Mendes de Oliveira Filho', cargo_id=2, partido_id=5, estado='PI', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/2024_SILVIO_MENDES_CANDIDATO_PREFEITO_PI_TERESINA_TSE_%28180001882991%29.jpg/250px-2024_SILVIO_MENDES_CANDIDATO_PREFEITO_PI_TERESINA_TSE_%28180001882991%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Silvio Mendes é um médico e político brasileiro. Ex-prefeito de Teresina e candidato ao governo do PI em 2026.', data_nascimento=date(1949, 12, 26), eleito=False, turno=1, votos_recebidos=750000),
        # RIO DE JANEIRO
        Candidato(id=136, nome='Cláudio Castro', nome_completo='Cláudio Bomfim de Castro', cargo_id=2, partido_id=2, estado='RJ', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Cl%C3%A1udio_Castro_em_2022.jpg/250px-Cl%C3%A1udio_Castro_em_2022.jpg', salario_bruto=28732.00, salario_liquido=21000.00, biografia='Cláudio Castro é um advogado e político brasileiro. Governador do Rio de Janeiro e candidato à reeleição em 2026.', data_nascimento=date(1979, 11, 22), eleito=True, turno=1, votos_recebidos=4600000),
        Candidato(id=137, nome='Marcelo Freixo', nome_completo='Marcelo Barroso Freixo', cargo_id=2, partido_id=9, estado='RJ', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Dep_Marcelo_Freixo_%28PSOL-RJ%29_%28cropped%29.jpg/250px-Dep_Marcelo_Freixo_%28PSOL-RJ%29_%28cropped%29.jpg', salario_bruto=28732.00, salario_liquido=21000.00, biografia='Marcelo Freixo é um historiador e político brasileiro. Deputado federal e candidato ao governo do RJ em 2026.', data_nascimento=date(1967, 6, 12), eleito=False, turno=1, votos_recebidos=2600000),
        # RIO GRANDE DO NORTE
        Candidato(id=138, nome='Fátima Bezerra', nome_completo='Maria de Fátima Bezerra', cargo_id=2, partido_id=1, estado='RN', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/F%C3%A1tima_Bezerra_2022_%28foto_para_TSE%29.jpg/250px-F%C3%A1tima_Bezerra_2022_%28foto_para_TSE%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Fátima Bezerra é uma pedagoga e política brasileira. Governadora do RN e candidata à reeleição em 2026.', data_nascimento=date(1955, 5, 9), eleito=True, turno=2, votos_recebidos=950000),
        Candidato(id=139, nome='Allyson Bezerra', nome_completo='Allyson Bezerra Silva', cargo_id=2, partido_id=5, estado='RN', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Allyson_Bezerra.jpg/250px-Allyson_Bezerra.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Allyson Bezerra é um político brasileiro. Prefeito de Mossoró e candidato ao governo do RN em 2026.', data_nascimento=date(1982, 7, 4), eleito=False, turno=2, votos_recebidos=720000),
        # RIO GRANDE DO SUL
        Candidato(id=140, nome='Eduardo Leite', nome_completo='Eduardo Figueiredo Cavalheiro Leite', cargo_id=2, partido_id=6, estado='RS', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eduardo_Leite_no_Pal%C3%A1cio_Piratini_em_mar%C3%A7o_de_2019.jpg/250px-Eduardo_Leite_no_Pal%C3%A1cio_Piratini_em_mar%C3%A7o_de_2019.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Eduardo Leite é um administrador e político brasileiro. Governador do RS e candidato à reeleição em 2026.', data_nascimento=date(1985, 5, 10), eleito=True, turno=2, votos_recebidos=3600000),
        Candidato(id=141, nome='Onyx Lorenzoni', nome_completo='Onyx Dornelles Lorenzoni', cargo_id=2, partido_id=2, estado='RS', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Onyx_Lorenzoni_em_2019.jpg/250px-Onyx_Lorenzoni_em_2019.jpg', salario_bruto=26732.00, salario_liquido=19500.00, biografia='Onyx Lorenzoni é um médico veterinário e político brasileiro. Ex-ministro e candidato ao governo do RS em 2026.', data_nascimento=date(1954, 9, 11), eleito=False, turno=2, votos_recebidos=2600000),
        # RONDÔNIA
        Candidato(id=142, nome='Marcos Rocha', nome_completo='Marcos José Rocha dos Santos', cargo_id=2, partido_id=27, estado='RO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Governador_Marcos_Rocha_2022.jpg/250px-Governador_Marcos_Rocha_2022.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Marcos Rocha é um coronel da PM e político brasileiro. Governador de Rondônia e candidato à reeleição em 2026.', data_nascimento=date(1963, 6, 17), eleito=True, turno=2, votos_recebidos=520000),
        Candidato(id=143, nome='Léo Moraes', nome_completo='Leonardo Bandeira de Moraes', cargo_id=2, partido_id=8, estado='RO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Leo_Moraes_-_PTB.jpg/250px-Leo_Moraes_-_PTB.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Léo Moraes é um político brasileiro. Deputado estadual e candidato ao governo de RO em 2026.', data_nascimento=date(1983, 11, 20), eleito=False, turno=2, votos_recebidos=400000),
        # RORAIMA
        Candidato(id=144, nome='Edilson Damião', nome_completo='Edilson Damião da Silva', cargo_id=2, partido_id=12, estado='RR', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/FRR230001604254_div.jpg/250px-FRR230001604254_div.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Edilson Damião é um político brasileiro. Deputado federal e candidato ao governo de Roraima em 2026.', data_nascimento=date(1978, 6, 15), eleito=True, turno=1, votos_recebidos=230000),
        Candidato(id=145, nome='Teresa Surita', nome_completo='Maria Teresa Saenz Surita', cargo_id=2, partido_id=7, estado='RR', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Teresa_Surita_07092010_Campanha_Deputada_Federal_2010.jpg/250px-Teresa_Surita_07092010_Campanha_Deputada_Federal_2010.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Teresa Surita é uma política brasileira. Ex-prefeita de Boa Vista e candidata ao governo de RR em 2026.', data_nascimento=date(1954, 12, 2), eleito=False, turno=1, votos_recebidos=160000),
        # SANTA CATARINA
        Candidato(id=146, nome='Jorginho Mello', nome_completo='Jorge Luiz de Mello', cargo_id=2, partido_id=2, estado='SC', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Senador_Jorginho_Mello_%28cropped%29.jpg/250px-Senador_Jorginho_Mello_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Jorginho Mello é um advogado e político brasileiro. Governador de SC e candidato à reeleição em 2026.', data_nascimento=date(1955, 6, 26), eleito=True, turno=2, votos_recebidos=2600000),
        Candidato(id=147, nome='Décio Lima', nome_completo='Décio Nery de Lima', cargo_id=2, partido_id=1, estado='SC', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/D%C3%A9cio_Nery_de_Lima_1997_%E2%80%93_2000_%28cropped%29.jpg/250px-D%C3%A9cio_Nery_de_Lima_1997_%E2%80%93_2000_%28cropped%29.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Décio Lima é um advogado e político brasileiro. Ex-deputado federal e candidato ao governo de SC em 2026.', data_nascimento=date(1955, 4, 28), eleito=False, turno=2, votos_recebidos=1900000),
        # SÃO PAULO
        Candidato(id=148, nome='Tarcísio de Freitas', nome_completo='Tarcísio Gomes de Freitas', cargo_id=2, partido_id=12, estado='SP', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Governador_do_Estado_de_S%C3%A3o_Paulo%2C_Tarc%C3%ADsio_de_Freitas_-_Foto_Oficial.jpg/250px-Governador_do_Estado_de_S%C3%A3o_Paulo%2C_Tarc%C3%ADsio_de_Freitas_-_Foto_Oficial.jpg', salario_bruto=28732.00, salario_liquido=21000.00, biografia='Tarcísio de Freitas é um engenheiro e político brasileiro. Governador de SP e candidato à reeleição em 2026.', data_nascimento=date(1974, 3, 4), eleito=True, turno=2, votos_recebidos=14000000),
        Candidato(id=149, nome='Fernando Haddad', nome_completo='Fernando Haddad', cargo_id=2, partido_id=1, estado='SP', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Fernando_Haddad_em_2022.jpg/250px-Fernando_Haddad_em_2022.jpg', salario_bruto=28732.00, salario_liquido=21000.00, biografia='Fernando Haddad é um advogado, professor e político brasileiro. Ex-prefeito de SP, ex-ministro e candidato ao governo em 2026.', data_nascimento=date(1963, 1, 25), eleito=False, turno=2, votos_recebidos=9800000),
        # SERGIPE
        Candidato(id=150, nome='Fábio Mitidieri', nome_completo='Fábio Henrique Santana Mitidieri', cargo_id=2, partido_id=27, estado='SE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Foto_oficial_do_governador_F%C3%A1bio_Mitidieri.jpg/250px-Foto_oficial_do_governador_F%C3%A1bio_Mitidieri.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Fábio Mitidieri é um político brasileiro. Governador de Sergipe e candidato à reeleição em 2026.', data_nascimento=date(1985, 5, 21), eleito=True, turno=2, votos_recebidos=620000),
        Candidato(id=151, nome='Rogério Carvalho', nome_completo='Rogério Carvalho Santos', cargo_id=2, partido_id=1, estado='SE', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Rog%C3%A9rio_Carvalho_crop.jpg/250px-Rog%C3%A9rio_Carvalho_crop.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Rogério Carvalho é um médico e político brasileiro. Senador por Sergipe e candidato ao governo em 2026.', data_nascimento=date(1963, 5, 8), eleito=False, turno=2, votos_recebidos=480000),
        # TOCANTINS
        Candidato(id=152, nome='Wanderlei Barbosa', nome_completo='Wanderlei Barbosa de Castro', cargo_id=2, partido_id=12, estado='TO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Wanderlei_Barbosa.jpg/250px-Wanderlei_Barbosa.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Wanderlei Barbosa é um empresário e político brasileiro. Governador do Tocantins e candidato à reeleição em 2026.', data_nascimento=date(1963, 11, 25), eleito=True, turno=2, votos_recebidos=480000),
        Candidato(id=153, nome='Ronaldo Dimas', nome_completo='Ronaldo Dimas Pereira', cargo_id=2, partido_id=5, estado='TO', foto_url='https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Ronaldo_Dimas.jpg/250px-Ronaldo_Dimas.jpg', salario_bruto=25732.00, salario_liquido=18600.00, biografia='Ronaldo Dimas é um administrador e político brasileiro. Ex-prefeito de Araguaína e candidato ao governo do TO em 2026.', data_nascimento=date(1960, 8, 5), eleito=False, turno=2, votos_recebidos=370000),
    ]
    db.session.add_all(governadores)
    db.session.flush()

    projetos_presidentes = [
        Projeto(candidato_id=1, titulo='Novo PAC', descricao='Programa de Aceleração do Crescimento com investimentos em infraestrutura, logística, energia e desenvolvimento social.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=347000000000.00),
        Projeto(candidato_id=1, titulo='Bolsa Família', descricao='Programa de transferência de renda para famílias em situação de pobreza e extrema pobreza.', categoria='Social', status='concluido', orcamento_estimado=175000000000.00),
        Projeto(candidato_id=1, titulo='Desenrola Brasil', descricao='Programa de renegociação de dívidas para pessoas físicas.', categoria='Economia', status='concluido', orcamento_estimado=50000000000.00),
        Projeto(candidato_id=1, titulo='Mais Médicos', descricao='Programa de provimento de médicos para regiões carentes do país.', categoria='Saúde', status='em_andamento', orcamento_estimado=5000000000.00),
        Projeto(candidato_id=1, titulo='Reforma Tributária', descricao='Proposta de reforma do sistema tributário brasileiro.', categoria='Economia', status='concluido', orcamento_estimado=0),
        Projeto(candidato_id=1, titulo='Pé-de-Meia', descricao='Programa de incentivo financeiro para estudantes do ensino médio público.', categoria='Educação', status='concluido', orcamento_estimado=10000000000.00),

        Projeto(candidato_id=2, titulo='PEC dos Precatórios', descricao='Emenda constitucional que alterou o pagamento de precatórios para abrir espaço fiscal.', categoria='Economia', status='concluido', orcamento_estimado=0),
        Projeto(candidato_id=2, titulo='Auxílio Brasil', descricao='Programa de transferência de renda que substituiu o Bolsa Família.', categoria='Social', status='concluido', orcamento_estimado=150000000000.00),
        Projeto(candidato_id=2, titulo='Privatização da Eletrobras', descricao='Desestatização da Eletrobras através de oferta pública de ações.', categoria='Economia', status='concluido', orcamento_estimado=0),
        Projeto(candidato_id=2, titulo='Reforma da Previdência', descricao='Reforma do sistema previdenciário, aprovada em 2019.', categoria='Economia', status='concluido', orcamento_estimado=0),
        Projeto(candidato_id=2, titulo='Programa Casa Verde e Amarela', descricao='Programa habitacional que substituiu o Minha Casa, Minha Vida.', categoria='Habitação', status='concluido', orcamento_estimado=30000000000.00),
        Projeto(candidato_id=2, titulo='Vacinação COVID-19', descricao='Aquisição e distribuição de vacinas contra a COVID-19.', categoria='Saúde', status='concluido', orcamento_estimado=20000000000.00),

        Projeto(candidato_id=3, titulo='Goiás sem Miséria', descricao='Programa de combate à pobreza e desenvolvimento social em Goiás.', categoria='Social', status='concluido', orcamento_estimado=3000000000.00),
        Projeto(candidato_id=3, titulo='Programa de Segurança no Campo', descricao='Reforço da segurança pública nas áreas rurais de Goiás.', categoria='Segurança', status='concluido', orcamento_estimado=500000000.00),

        Projeto(candidato_id=4, titulo='Choque de Gestão em MG', descricao='Programa de eficiência fiscal e austeridade no estado de MG.', categoria='Economia', status='concluido', orcamento_estimado=0),
        Projeto(candidato_id=4, titulo='Acordo de Repactuação da Dívida', descricao='Negociação da dívida de Minas Gerais com a União.', categoria='Economia', status='em_andamento', orcamento_estimado=150000000000.00),

        Projeto(candidato_id=6, titulo='Reforma do Judiciário', descricao='Proposta de modernização e combate à corrupção no sistema judiciário.', categoria='Governo', status='proposto'),
        Projeto(candidato_id=6, titulo='Pacote Anticrime 2.0', descricao='Ampliação das medidas de combate ao crime organizado.', categoria='Segurança', status='proposto'),

        Projeto(candidato_id=7, titulo='Programa de Saúde Mental', descricao='Ampliação do acesso a tratamento psicológico e psiquiátrico na rede pública.', categoria='Saúde', status='proposto'),
        Projeto(candidato_id=7, titulo='Educação Emocional nas Escolas', descricao='Inclusão da inteligência emocional no currículo escolar.', categoria='Educação', status='proposto'),
    ]
    db.session.add_all(projetos_presidentes)

    faltas_presidentes = [
        Falta(candidato_id=1, data=date(2025, 5, 15), justificativa='Compromisso internacional na Argentina', tipo='justificada', sessao_tema='Votação do Arcabouço Fiscal'),
        Falta(candidato_id=1, data=date(2025, 9, 20), justificativa='Participação na Assembleia Geral da ONU', tipo='justificada', sessao_tema='Sessão Ordinária'),
        Falta(candidato_id=1, data=date(2026, 1, 8), justificativa='Agenda no Rio Grande do Sul', tipo='justificada', sessao_tema='Votação de MP'),
        Falta(candidato_id=2, data=date(2023, 7, 6), justificativa='Viagem oficial', tipo='justificada', sessao_tema='CPI da COVID'),
        Falta(candidato_id=2, data=date(2024, 2, 15), justificativa='Campanha eleitoral', tipo='injustificada', sessao_tema='Votação de projeto'),
        Falta(candidato_id=2, data=date(2023, 10, 12), justificativa='Feriado nacional', tipo='justificada', sessao_tema='Sessão Extraordinária'),
    ]
    db.session.add_all(faltas_presidentes)

    promessas_presidentes = [
        Promessa(candidato_id=1, titulo='Unificar impostos com reforma tributária', descricao='Promessa de simplificar o sistema tributário brasileiro', categoria='Economia', cumprida=True, data_promessa=date(2022, 8, 15), data_cumprimento=date(2023, 12, 20), grau_cumprimento=100),
        Promessa(candidato_id=1, titulo='Valorizar o salário mínimo acima da inflação', descricao='Aumento real do salário mínimo todos os anos', categoria='Economia', cumprida=True, data_promessa=date(2022, 8, 20), grau_cumprimento=100),
        Promessa(candidato_id=1, titulo='Retomar o Bolsa Família', descricao='Retomar e ampliar o programa Bolsa Família', categoria='Social', cumprida=True, data_promessa=date(2022, 10, 1), data_cumprimento=date(2023, 3, 1), grau_cumprimento=100),
        Promessa(candidato_id=1, titulo='Revogar o teto de gastos', descricao='Substituir o teto de gastos por um novo arcabouço fiscal', categoria='Economia', cumprida=True, data_promessa=date(2022, 9, 1), data_cumprimento=date(2023, 8, 30), grau_cumprimento=100),
        Promessa(candidato_id=1, titulo='Zero desmatamento na Amazônia', descricao='Promessa de reduzir a zero o desmatamento ilegal na Amazônia', categoria='Meio Ambiente', cumprida=False, data_promessa=date(2022, 8, 10), grau_cumprimento=40),
        Promessa(candidato_id=1, titulo='Isenção de IR para quem ganha até R$ 5 mil', descricao='Aumentar a faixa de isenção do Imposto de Renda', categoria='Economia', cumprida=False, data_promessa=date(2022, 9, 5), grau_cumprimento=60),
        Promessa(candidato_id=1, titulo='Escolas em tempo integral', descricao='Ampliar o programa de escolas em tempo integral', categoria='Educação', cumprida=True, data_promessa=date(2022, 10, 5), grau_cumprimento=100),

        Promessa(candidato_id=2, titulo='Aumentar o Auxílio Brasil para R$ 600', descricao='Aumento do programa social para R$ 600 mensais', categoria='Social', cumprida=True, data_promessa=date(2022, 7, 10), data_cumprimento=date(2022, 8, 1), grau_cumprimento=100),
        Promessa(candidato_id=2, titulo='Nomear ministro do STF conservador', descricao='Indicar ministro alinhado ao conservadorismo', categoria='Judiciário', cumprida=False, data_promessa=date(2022, 6, 1), grau_cumprimento=0),
        Promessa(candidato_id=2, titulo='Reajuste salarial para policiais', descricao='Valorizar profissionais da segurança pública', categoria='Segurança', cumprida=False, data_promessa=date(2022, 7, 15), grau_cumprimento=20),
        Promessa(candidato_id=2, titulo='Privatizar os Correios', descricao='Venda da estatal dos Correios', categoria='Economia', cumprida=False, data_promessa=date(2018, 10, 1), grau_cumprimento=0),
        Promessa(candidato_id=2, titulo='Piso salarial para enfermeiros', descricao='Criação do piso salarial nacional para enfermeiros', categoria='Saúde', cumprida=True, data_promessa=date(2022, 7, 20), grau_cumprimento=100),
        Promessa(candidato_id=2, titulo='Reduzir número de ministérios', descricao='Diminuir a quantidade de ministérios no governo', categoria='Economia', cumprida=False, data_promessa=date(2018, 10, 1), grau_cumprimento=10),

        Promessa(candidato_id=3, titulo='Equilíbrio fiscal com desenvolvimento social', descricao='Conciliar ajuste fiscal com programas sociais', categoria='Economia', cumprida=False, data_promessa=date(2026, 3, 1), grau_cumprimento=0),
        Promessa(candidato_id=4, titulo='Gestão eficiente com redução de impostos', descricao='Reduzir a carga tributária com gestão eficiente', categoria='Economia', cumprida=False, data_promessa=date(2026, 3, 1), grau_cumprimento=0),
    ]
    db.session.add_all(promessas_presidentes)

    projetos_governadores = [
        Projeto(candidato_id=124, titulo='Acordo de Repactuação da Dívida de MG', descricao='Negociação da dívida bilionária de Minas Gerais com a União.', categoria='Economia', status='em_andamento', orcamento_estimado=150000000000.00),
        Projeto(candidato_id=124, titulo='Programa de Concessão de Rodovias', descricao='Concessão de rodovias estaduais à iniciativa privada para melhoria da infraestrutura.', categoria='Infraestrutura', status='concluido'),
        Projeto(candidato_id=124, titulo='Choque de Gestão', descricao='Programa de eficiência e austeridade fiscal no estado.', categoria='Economia', status='concluido'),

        Projeto(candidato_id=148, titulo='Programa Pró-Trilhos', descricao='Expansão do transporte ferroviário e metropolitano no estado de SP.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=15000000000.00),
        Projeto(candidato_id=148, titulo='TIC (Trem Intercidades)', descricao='Ligação ferroviária entre São Paulo, Campinas e outras cidades.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=20000000000.00),
        Projeto(candidato_id=148, titulo='CPI das ONGs', descricao='Investigação de organizações não governamentais.', categoria='Governo', status='concluido'),
        Projeto(candidato_id=148, titulo='Aumento do IPVA', descricao='Aumento da alíquota do IPVA no estado.', categoria='Economia', status='concluido'),

        Projeto(candidato_id=116, titulo='Programa Goiás Social', descricao='Programa de combate à pobreza no estado de Goiás.', categoria='Social', status='em_andamento', orcamento_estimado=3000000000.00),
        Projeto(candidato_id=116, titulo='Vapt Vupt Digital', descricao='Digitalização dos serviços públicos estaduais.', categoria='Governo', status='concluido'),

        Projeto(candidato_id=140, titulo='Piratini Sustentável', descricao='Programa de eficiência energética no governo do RS.', categoria='Meio Ambiente', status='concluido'),
        Projeto(candidato_id=140, titulo='RS Seguro', descricao='Programa estadual de segurança pública integrada.', categoria='Segurança', status='em_andamento', orcamento_estimado=2000000000.00),
        Projeto(candidato_id=140, titulo='Recuperação de Estradas', descricao='Programa de recuperação da malha rodoviária estadual.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=5000000000.00),

        Projeto(candidato_id=130, titulo='Paraná Competitivo', descricao='Programa de atração de investimentos e geração de empregos.', categoria='Economia', status='concluido'),
        Projeto(candidato_id=130, titulo='Estradas da Integração', descricao='Asfaltamento e melhoria de estradas rurais no Paraná.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=4000000000.00),
        Projeto(candidato_id=130, titulo='Paraná Mais Cidades', descricao='Programa de repasses de recursos para investimentos nos municípios.', categoria='Social', status='em_andamento', orcamento_estimado=3000000000.00),

        Projeto(candidato_id=126, titulo='Aeroporto Internacional de Belém', descricao='Nova concessão e ampliação do aeroporto internacional de Belém.', categoria='Infraestrutura', status='concluido'),
        Projeto(candidato_id=126, titulo='Programa Asfalto na Cidade', descricao='Pavimentação asfáltica em áreas urbanas do Pará.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=2000000000.00),

        Projeto(candidato_id=108, titulo='Bahia Mais Renda', descricao='Programa de transferência de renda complementar do estado da Bahia.', categoria='Social', status='em_andamento', orcamento_estimado=1500000000.00),
        Projeto(candidato_id=108, titulo='Ferrovia Oeste-Leste', descricao='Continuação das obras de integração ferroviária da Bahia.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=8000000000.00),

        Projeto(candidato_id=132, titulo='Morar Bem Pernambuco', descricao='Programa habitacional do estado de Pernambuco.', categoria='Habitação', status='em_andamento', orcamento_estimado=4000000000.00),
        Projeto(candidato_id=132, titulo='Educação em Tempo Integral', descricao='Expansão das escolas de tempo integral no estado.', categoria='Educação', status='em_andamento', orcamento_estimado=1500000000.00),

        Projeto(candidato_id=136, titulo='Programa Segurança Presente', descricao='Policiamento ostensivo em áreas estratégicas do RJ.', categoria='Segurança', status='em_andamento', orcamento_estimado=1000000000.00),
        Projeto(candidato_id=136, titulo='Parcerias Público-Privadas', descricao='Programa de concessão de serviços públicos no RJ.', categoria='Economia', status='em_andamento'),
        Projeto(candidato_id=136, titulo='Barcas e Mobilidade', descricao='Melhoria do transporte aquaviário na Baía de Guanabara.', categoria='Infraestrutura', status='em_andamento', orcamento_estimado=1500000000.00),
    ]
    db.session.add_all(projetos_governadores)

    faltas_governadores = [
        Falta(candidato_id=124, data=date(2025, 6, 12), justificativa='Viagem internacional para reunião de negócios', tipo='justificada', sessao_tema='Reunião do Conselho de Desenvolvimento'),
        Falta(candidato_id=148, data=date(2025, 4, 3), justificativa='Agenda em Brasília com ministros', tipo='justificada', sessao_tema='Sessão do Conselho de Governo'),
        Falta(candidato_id=148, data=date(2026, 2, 20), justificativa='Compromissos partidários', tipo='injustificada', sessao_tema='Reunião Orçamentária'),
        Falta(candidato_id=136, data=date(2025, 11, 5), justificativa='Acompanhamento de obras na Região Metropolitana', tipo='justificada', sessao_tema='Audiência Pública'),
        Falta(candidato_id=116, data=date(2025, 8, 14), justificativa='Agenda de campanha', tipo='injustificada', sessao_tema='Votação do Orçamento'),
        Falta(candidato_id=130, data=date(2025, 3, 20), justificativa='Missão internacional de investimentos', tipo='justificada', sessao_tema='Sessão Plenária'),
        Falta(candidato_id=126, data=date(2025, 9, 5), justificativa='Inauguração de obra no interior', tipo='justificada', sessao_tema='Reunião de Secretariado'),
    ]
    db.session.add_all(faltas_governadores)

    promessas_governadores = [
        Promessa(candidato_id=124, titulo='Não aumentar impostos', descricao='Promessa de não aumentar a carga tributária em MG', categoria='Economia', cumprida=False, data_promessa=date(2026, 3, 1), grau_cumprimento=30),
        Promessa(candidato_id=124, titulo='Pagar salários em dia', descricao='Regularizar o pagamento do funcionalismo público', categoria='Economia', cumprida=True, data_promessa=date(2026, 3, 1), grau_cumprimento=100),
        Promessa(candidato_id=124, titulo='Acabar com a criminalidade', descricao='Reduzir drasticamente os índices criminais', categoria='Segurança', cumprida=False, data_promessa=date(2026, 3, 1), grau_cumprimento=15),

        Promessa(candidato_id=148, titulo='Não aumentar impostos', descricao='Manter a carga tributária em SP', categoria='Economia', cumprida=False, data_promessa=date(2022, 9, 1), grau_cumprimento=0),
        Promessa(candidato_id=148, titulo='Governo com mão de ferro', descricao='Linha dura na segurança pública', categoria='Segurança', cumprida=True, data_promessa=date(2022, 10, 1), grau_cumprimento=90),
        Promessa(candidato_id=148, titulo='Construção de presídios', descricao='Ampliar o sistema penitenciário do estado', categoria='Segurança', cumprida=False, data_promessa=date(2022, 10, 15), grau_cumprimento=25),

        Promessa(candidato_id=116, titulo='Goiás sem pobreza', descricao='Erradicar a pobreza extrema em Goiás', categoria='Social', cumprida=False, data_promessa=date(2026, 3, 10), grau_cumprimento=60),
        Promessa(candidato_id=116, titulo='Melhor IDH do Brasil', descricao='Fazer Goiás atingir o melhor IDH do país', categoria='Social', cumprida=False, data_promessa=date(2026, 3, 5), grau_cumprimento=10),

        Promessa(candidato_id=140, titulo='Governo sem corrupção', descricao='Promessa de transparência e combate à corrupção', categoria='Governo', cumprida=True, data_promessa=date(2022, 8, 1), grau_cumprimento=100),
        Promessa(candidato_id=140, titulo='Reeleição sem alianças fisiológicas', descricao='Discurso de não fazer acordos políticos tradicionais', categoria='Governo', cumprida=False, data_promessa=date(2022, 7, 1), grau_cumprimento=20),

        Promessa(candidato_id=130, titulo='Transformar o PR no maior centro logístico', descricao='Investir em infraestrutura para tornar o PR referência logística', categoria='Infraestrutura', cumprida=True, data_promessa=date(2022, 9, 1), grau_cumprimento=80),
        Promessa(candidato_id=130, titulo='Programa de despoluição de rios', descricao='Recuperar os rios do estado do Paraná', categoria='Meio Ambiente', cumprida=False, data_promessa=date(2022, 10, 1), grau_cumprimento=30),

        Promessa(candidato_id=126, titulo='Belém sustentável para COP30', descricao='Preparar Belém para sediar a COP30', categoria='Meio Ambiente', cumprida=False, data_promessa=date(2025, 5, 10), grau_cumprimento=50),

        Promessa(candidato_id=108, titulo='Escolas em tempo integral na BA', descricao='Ampliar a educação integral na Bahia', categoria='Educação', cumprida=True, data_promessa=date(2022, 9, 15), grau_cumprimento=100),
        Promessa(candidato_id=108, titulo='Redução da violência na BA', descricao='Programa de combate à violência no estado', categoria='Segurança', cumprida=False, data_promessa=date(2022, 10, 1), grau_cumprimento=35),

        Promessa(candidato_id=132, titulo='Pernambuco mais seguro', descricao='Reduzir os índices de criminalidade em PE', categoria='Segurança', cumprida=False, data_promessa=date(2022, 9, 1), grau_cumprimento=25),
        Promessa(candidato_id=132, titulo='Governo com mais mulheres', descricao='Proporção igualitária de gênero no secretariado', categoria='Governo', cumprida=True, data_promessa=date(2022, 10, 1), data_cumprimento=date(2023, 1, 1), grau_cumprimento=100),

        Promessa(candidato_id=136, titulo='Combate aos milicianos', descricao='Desarticular grupos milicianos no RJ', categoria='Segurança', cumprida=False, data_promessa=date(2022, 8, 15), grau_cumprimento=30),
        Promessa(candidato_id=136, titulo='Melhorar a educação', descricao='Elevar a qualidade do ensino no RJ', categoria='Educação', cumprida=False, data_promessa=date(2022, 9, 10), grau_cumprimento=10),

        Promessa(candidato_id=110, titulo='Ceará da paz', descricao='Programa de redução da violência no Ceará', categoria='Segurança', cumprida=True, data_promessa=date(2022, 8, 20), grau_cumprimento=100),
        Promessa(candidato_id=112, titulo='Brasília mais sustentável', descricao='Transformar Brasília em referência de sustentabilidade', categoria='Meio Ambiente', cumprida=False, data_promessa=date(2026, 3, 1), grau_cumprimento=10),
    ]
    db.session.add_all(promessas_governadores)

    ferias_presidentes = [
        Ferias(candidato_id=1, data_inicio=date(2025, 1, 2), data_fim=date(2025, 1, 20), tipo='ferias', observacao='Férias de início de ano', dias=18),
        Ferias(candidato_id=1, data_inicio=date(2025, 7, 15), data_fim=date(2025, 7, 30), tipo='ferias', observacao='Férias de meio de ano', dias=15),
        Ferias(candidato_id=2, data_inicio=date(2025, 1, 3), data_fim=date(2025, 1, 25), tipo='ferias', observacao='Férias parlamentares', dias=22),
        Ferias(candidato_id=2, data_inicio=date(2025, 7, 10), data_fim=date(2025, 7, 28), tipo='ferias', observacao='Recesso', dias=18),
        Ferias(candidato_id=3, data_inicio=date(2025, 1, 5), data_fim=date(2025, 1, 19), tipo='ferias', observacao='Férias', dias=14),
        Ferias(candidato_id=4, data_inicio=date(2025, 1, 1), data_fim=date(2025, 1, 15), tipo='ferias', observacao='Férias', dias=15),
    ]
    db.session.add_all(ferias_presidentes)

    ferias_governadores = [
        Ferias(candidato_id=124, data_inicio=date(2025, 1, 10), data_fim=date(2025, 1, 25), tipo='ferias', observacao='Férias', dias=15),
        Ferias(candidato_id=148, data_inicio=date(2025, 1, 5), data_fim=date(2025, 1, 20), tipo='ferias', observacao='Férias', dias=15),
        Ferias(candidato_id=148, data_inicio=date(2025, 7, 1), data_fim=date(2025, 7, 15), tipo='ferias', observacao='Recesso', dias=14),
        Ferias(candidato_id=136, data_inicio=date(2025, 2, 1), data_fim=date(2025, 2, 14), tipo='ferias', observacao='Férias', dias=13),
        Ferias(candidato_id=130, data_inicio=date(2025, 1, 15), data_fim=date(2025, 1, 28), tipo='ferias', observacao='Férias', dias=13),
        Ferias(candidato_id=140, data_inicio=date(2025, 1, 8), data_fim=date(2025, 1, 22), tipo='ferias', observacao='Férias', dias=14),
    ]
    db.session.add_all(ferias_governadores)

    db.session.commit()
    print('Banco de dados populado com sucesso!')
