import sys
from backend.scripts.db import init_db
from backend.models import Candidato

def main():
    app = init_db()
    from backend.seed_data import seed_database

    if Candidato.query.first():
        print('Banco já possui dados. Use --force para reseed.')
        if '--force' not in sys.argv:
            return

    print('Limpando dados existentes...')
    from backend.models import Ferias, Despesa, Falta, Promessa, Projeto, Partido, Cargo
    for model in [Ferias, Despesa, Falta, Promessa, Projeto, Candidato, Partido, Cargo]:
        model.query.delete()
    from backend.models import db
    db.session.commit()

    print('Populando banco de dados...')
    seed_database()
    print('Seed concluído.')

if __name__ == '__main__':
    main()
