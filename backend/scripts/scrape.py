import sys
from backend.scripts.db import init_db

def main():
    init_db()
    from backend.scraper import scrape_deputados

    anos = ['2023', '2024', '2025']
    if len(sys.argv) > 1:
        anos = [a for a in sys.argv[1:] if a.isdigit()]

    print(f'Iniciando scraping de deputados para anos: {", ".join(anos)}...')
    scrape_deputados(anos)

if __name__ == '__main__':
    main()
