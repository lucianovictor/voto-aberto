from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Cargo(db.Model):
    __tablename__ = 'cargos'
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(50), nullable=False, unique=True)
    candidatos = db.relationship('Candidato', backref='cargo', lazy=True)

class Partido(db.Model):
    __tablename__ = 'partidos'
    id = db.Column(db.Integer, primary_key=True)
    sigla = db.Column(db.String(10), nullable=False, unique=True)
    nome = db.Column(db.String(100), nullable=False)
    numero = db.Column(db.Integer)
    candidatos = db.relationship('Candidato', backref='partido', lazy=True)

class Candidato(db.Model):
    __tablename__ = 'candidatos'
    id = db.Column(db.Integer, primary_key=True)
    nome = db.Column(db.String(100), nullable=False, index=True)
    nome_completo = db.Column(db.String(200))
    cargo_id = db.Column(db.Integer, db.ForeignKey('cargos.id'), nullable=False, index=True)
    partido_id = db.Column(db.Integer, db.ForeignKey('partidos.id'), nullable=False, index=True)
    estado = db.Column(db.String(2), index=True)
    municipio = db.Column(db.String(100))
    foto_url = db.Column(db.String(500))
    salario_bruto = db.Column(db.Float, default=0)
    salario_liquido = db.Column(db.Float, default=0)
    biografia = db.Column(db.Text)
    data_nascimento = db.Column(db.Date)
    email = db.Column(db.String(200))
    site = db.Column(db.String(500))
    votos_recebidos = db.Column(db.Integer, default=0)
    eleito = db.Column(db.Boolean, default=False)
    turno = db.Column(db.Integer)
    verba_utilizada = db.Column(db.Float, default=0)
    dias_trabalhados = db.Column(db.Integer, default=0)
    dias_previstos = db.Column(db.Integer, default=0)
    legislatura = db.Column(db.String(20))
    data_criacao = db.Column(db.DateTime, default=datetime.utcnow)

    projetos = db.relationship('Projeto', backref='candidato', lazy=True, cascade='all, delete-orphan')
    faltas = db.relationship('Falta', backref='candidato', lazy=True, cascade='all, delete-orphan')
    promessas = db.relationship('Promessa', backref='candidato', lazy=True, cascade='all, delete-orphan')
    despesas = db.relationship('Despesa', backref='candidato', lazy=True, cascade='all, delete-orphan')
    ferias = db.relationship('Ferias', backref='candidato', lazy=True, cascade='all, delete-orphan')

class Projeto(db.Model):
    __tablename__ = 'projetos'
    id = db.Column(db.Integer, primary_key=True)
    candidato_id = db.Column(db.Integer, db.ForeignKey('candidatos.id'), nullable=False, index=True)
    titulo = db.Column(db.String(300), nullable=False)
    descricao = db.Column(db.Text)
    categoria = db.Column(db.String(100))
    status = db.Column(db.String(50), default='proposto')
    orcamento_estimado = db.Column(db.Float)
    data_inicio = db.Column(db.Date)
    data_fim = db.Column(db.Date)
    link_referencia = db.Column(db.String(500))

class Falta(db.Model):
    __tablename__ = 'faltas'
    id = db.Column(db.Integer, primary_key=True)
    candidato_id = db.Column(db.Integer, db.ForeignKey('candidatos.id'), nullable=False, index=True)
    data = db.Column(db.Date, nullable=False)
    justificativa = db.Column(db.Text)
    tipo = db.Column(db.String(50))
    sessao_tema = db.Column(db.String(300))

class Promessa(db.Model):
    __tablename__ = 'promessas'
    id = db.Column(db.Integer, primary_key=True)
    candidato_id = db.Column(db.Integer, db.ForeignKey('candidatos.id'), nullable=False)
    titulo = db.Column(db.String(300), nullable=False)
    descricao = db.Column(db.Text)
    categoria = db.Column(db.String(100))
    cumprida = db.Column(db.Boolean, default=False)
    data_promessa = db.Column(db.Date)
    data_cumprimento = db.Column(db.Date)
    grau_cumprimento = db.Column(db.Integer, default=0)

class Despesa(db.Model):
    __tablename__ = 'despesas'
    id = db.Column(db.Integer, primary_key=True)
    candidato_id = db.Column(db.Integer, db.ForeignKey('candidatos.id'), nullable=False, index=True)
    tipo = db.Column(db.String(100))
    descricao = db.Column(db.Text)
    valor = db.Column(db.Float, default=0)
    data = db.Column(db.Date)
    fornecedor = db.Column(db.String(300))
    documento_url = db.Column(db.String(500))

class Ferias(db.Model):
    __tablename__ = 'ferias'
    id = db.Column(db.Integer, primary_key=True)
    candidato_id = db.Column(db.Integer, db.ForeignKey('candidatos.id'), nullable=False, index=True)
    data_inicio = db.Column(db.Date, nullable=False)
    data_fim = db.Column(db.Date, nullable=False)
    tipo = db.Column(db.String(50), default='ferias')
    observacao = db.Column(db.Text)
    dias = db.Column(db.Integer, default=0)
