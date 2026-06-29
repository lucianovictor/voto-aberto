"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cargo_entity_1 = require("../candidatos/entities/cargo.entity");
const partido_entity_1 = require("../candidatos/entities/partido.entity");
const candidato_entity_1 = require("../candidatos/entities/candidato.entity");
const projeto_entity_1 = require("../candidatos/entities/projeto.entity");
const falta_entity_1 = require("../candidatos/entities/falta.entity");
const promessa_entity_1 = require("../candidatos/entities/promessa.entity");
let SeedService = SeedService_1 = class SeedService {
    cargoRepo;
    partidoRepo;
    candidatoRepo;
    projetoRepo;
    faltaRepo;
    promessaRepo;
    logger = new common_1.Logger(SeedService_1.name);
    constructor(cargoRepo, partidoRepo, candidatoRepo, projetoRepo, faltaRepo, promessaRepo) {
        this.cargoRepo = cargoRepo;
        this.partidoRepo = partidoRepo;
        this.candidatoRepo = candidatoRepo;
        this.projetoRepo = projetoRepo;
        this.faltaRepo = faltaRepo;
        this.promessaRepo = promessaRepo;
    }
    async seed() {
        const exists = await this.candidatoRepo.count();
        if (exists > 0) {
            this.logger.log('Banco já populado, pulando seed.');
            return;
        }
        await this.cargoRepo.save([
            { id: 1, nome: 'Presidente' },
            { id: 2, nome: 'Governador' },
            { id: 3, nome: 'Deputado Federal' },
        ]);
        await this.partidoRepo.save([
            { id: 1, sigla: 'PT', nome: 'Partido dos Trabalhadores', numero: 13 },
            { id: 2, sigla: 'PL', nome: 'Partido Liberal', numero: 22 },
            { id: 3, sigla: 'PDT', nome: 'Partido Democrático Trabalhista', numero: 12 },
            { id: 4, sigla: 'PSB', nome: 'Partido Socialista Brasileiro', numero: 40 },
            { id: 5, sigla: 'UNIÃO', nome: 'União Brasil', numero: 44 },
            { id: 6, sigla: 'PSDB', nome: 'Partido da Social Democracia Brasileira', numero: 45 },
            { id: 7, sigla: 'MDB', nome: 'Movimento Democrático Brasileiro', numero: 15 },
            { id: 8, sigla: 'PODE', nome: 'Podemos', numero: 19 },
            { id: 9, sigla: 'PSOL', nome: 'Partido Socialismo e Liberdade', numero: 50 },
            { id: 10, sigla: 'NOVO', nome: 'Partido Novo', numero: 30 },
            { id: 11, sigla: 'PP', nome: 'Progressistas', numero: 11 },
            { id: 12, sigla: 'REPUBLICANOS', nome: 'Republicanos', numero: 10 },
            { id: 13, sigla: 'CIDADANIA', nome: 'Cidadania', numero: 23 },
            { id: 14, sigla: 'PCdoB', nome: 'Partido Comunista do Brasil', numero: 65 },
            { id: 15, sigla: 'PSC', nome: 'Partido Social Cristão', numero: 20 },
            { id: 16, sigla: 'SD', nome: 'Solidariedade', numero: 77 },
            { id: 17, sigla: 'PV', nome: 'Partido Verde', numero: 43 },
            { id: 18, sigla: 'REDE', nome: 'Rede Sustentabilidade', numero: 18 },
            { id: 21, sigla: 'DC', nome: 'Democracia Cristã', numero: 27 },
            { id: 23, sigla: 'AVANTE', nome: 'Avante', numero: 70 },
            { id: 26, sigla: 'PTB', nome: 'Partido Trabalhista Brasileiro', numero: 14 },
            { id: 27, sigla: 'PSD', nome: 'Partido Social Democrático', numero: 55 },
            { id: 28, sigla: 'MISSÃO', nome: 'Missão', numero: 14 },
            { id: 29, sigla: 'UP', nome: 'Unidade Popular', numero: 80 },
            { id: 30, sigla: 'PCB', nome: 'Partido Comunista Brasileiro', numero: 21 },
            { id: 31, sigla: 'PSTU', nome: 'Partido Socialista dos Trabalhadores Unificado', numero: 16 },
            { id: 32, sigla: 'PCO', nome: 'Partido da Causa Operária', numero: 29 },
            { id: 33, sigla: 'MOBILIZA', nome: 'Mobilização Nacional', numero: 33 },
        ]);
        await this.candidatoRepo.save([
            { id: 1, nome: 'Luiz Inácio Lula da Silva', nomeCompleto: 'Luiz Inácio Lula da Silva', cargoId: 1, partidoId: 1, estado: 'SP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Lula_%282023%29_%28cropped%29.jpg/250px-Lula_%282023%29_%28cropped%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Ex-metalúrgico e ex-sindicalista. Presidente do Brasil (2003-2010, 2023-presente). Concorre à reeleição em 2026 pelo PT.', dataNascimento: '1945-10-27', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 2, nome: 'Flávio Bolsonaro', nomeCompleto: 'Flávio Nantes Bolsonaro', cargoId: 1, partidoId: 2, estado: 'RJ', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29.jpg/250px-Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Advogado e político. Senador pelo RJ, filho do ex-presidente Jair Bolsonaro. Candidato à Presidência em 2026 pelo PL.', dataNascimento: '1981-05-10', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 3, nome: 'Ronaldo Caiado', nomeCompleto: 'Ronaldo Ramos Caiado', cargoId: 1, partidoId: 27, estado: 'GO', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/2022_RONALDO_CAIADO_CANDIDATO_GOVERNADOR_GO_TSE_%2890001646326%29.jpg/250px-2022_RONALDO_CAIADO_CANDIDATO_GOVERNADOR_GO_TSE_%2890001646326%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Médico e político. Governador de GO desde 2019. Candidato à Presidência em 2026 pelo PSD.', dataNascimento: '1949-09-25', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 4, nome: 'Romeu Zema', nomeCompleto: 'Romeu Zema Neto', cargoId: 1, partidoId: 10, estado: 'MG', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Romeu_Zema%2C_December_2024_%28cropped%29.jpg/250px-Romeu_Zema%2C_December_2024_%28cropped%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Empresário e político. Governador de MG desde 2019. Candidato à Presidência em 2026 pelo NOVO.', dataNascimento: '1964-10-28', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 5, nome: 'Renan Santos', nomeCompleto: 'Renan Santos', cargoId: 1, partidoId: 28, estado: 'SP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Renan_Santos.jpg/250px-Renan_Santos.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Empresário e político. Candidato à Presidência em 2026 pelo Missão.', dataNascimento: '1980-01-01', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 6, nome: 'Joaquim Barbosa', nomeCompleto: 'Joaquim Benedito Barbosa Gomes', cargoId: 1, partidoId: 21, estado: 'DF', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Joaquim_Barbosa-21-11-2012-edit.jpg/250px-Joaquim_Barbosa-21-11-2012-edit.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Jurista e ex-ministro do STF. Relator do Mensalão. Candidato à Presidência em 2026 pelo DC.', dataNascimento: '1954-10-07', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 7, nome: 'Augusto Cury', nomeCompleto: 'Augusto Jorge Cury', cargoId: 1, partidoId: 23, estado: 'SP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Augusto_Cury.jpg/250px-Augusto_Cury.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Psiquiatra, professor e escritor best-seller. Candidato à Presidência em 2026 pelo Avante.', dataNascimento: '1958-10-02', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 8, nome: 'Cabo Daciolo', nomeCompleto: 'Marcos do Nascimento Daciolo', cargoId: 1, partidoId: 33, estado: 'RJ', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Cabo_Daciolo_em_2022.jpg/250px-Cabo_Daciolo_em_2022.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Ex-bombeiro militar e político. Candidato à Presidência em 2026 pelo Mobiliza.', dataNascimento: '1976-02-10', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 9, nome: 'Hertz Dias', nomeCompleto: 'Hertz Dias', cargoId: 1, partidoId: 31, estado: 'MA', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Hertz_Dias_PSTU_%28cropped%29.jpg/250px-Hertz_Dias_PSTU_%28cropped%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Político brasileiro. Candidato à Presidência em 2026 pelo PSTU.', dataNascimento: '1970-05-15', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 10, nome: 'Samara Martins', nomeCompleto: 'Samara Martins', cargoId: 1, partidoId: 29, estado: 'PE', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Samara_Martins_UP.jpg/250px-Samara_Martins_UP.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Política e ativista brasileira. Candidata à Presidência em 2026 pela UP.', dataNascimento: '1985-03-20', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 11, nome: 'Rui Costa Pimenta', nomeCompleto: 'Rui Costa Pimenta', cargoId: 1, partidoId: 32, estado: 'SP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Rui_Costa_Pimenta_PCO_ABr_%28cropped%29.jpg/250px-Rui_Costa_Pimenta_PCO_ABr_%28cropped%29.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Jornalista e político. Candidato à Presidência em 2026 pelo PCO.', dataNascimento: '1963-07-17', eleito: false, turno: 1, votosRecebidos: 0 },
            { id: 12, nome: 'Edmilson Costa', nomeCompleto: 'Edmilson Costa', cargoId: 1, partidoId: 30, estado: 'PA', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Edmilson_Costa_-_PCB.jpg/250px-Edmilson_Costa_-_PCB.jpg', salarioBruto: 41950, salarioLiquido: 30406, biografia: 'Político brasileiro. Candidato à Presidência em 2026 pelo PCB.', dataNascimento: '1975-11-08', eleito: false, turno: 1, votosRecebidos: 0 },
        ]);
        const govs = [
            { id: 100, nome: 'Mailza Assis', nomeCompleto: 'Mailza Assis', partidoId: 11, estado: 'AC', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Foto_oficial_da_senadora_Mailza_Gomes_%28v._AgSen%29.jpg/250px-Foto_oficial_da_senadora_Mailza_Gomes_%28v._AgSen%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogada e política. Governadora do AC eleita em 2026 pelo PP.', dataNascimento: '1983-08-20', eleito: true, turno: 1, votosRecebidos: 210000 },
            { id: 101, nome: 'Jorge Viana', nomeCompleto: 'Jorge Ney Viana Macedo Neves', partidoId: 1, estado: 'AC', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Senador_Jorge_Viana_-_Segunda_Foto_Oficial.jpg/250px-Senador_Jorge_Viana_-_Segunda_Foto_Oficial.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Engenheiro florestal e político. Ex-governador do AC e ex-senador pelo PT.', dataNascimento: '1959-09-07', eleito: false, turno: 1, votosRecebidos: 95000 },
            { id: 102, nome: 'Paulo Dantas', nomeCompleto: 'Paulo Dantas', partidoId: 7, estado: 'AL', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Paulo_dantas%2C_governador_de_Alagoas_%28cropped%29.jpg/250px-Paulo_dantas%2C_governador_de_Alagoas_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador de AL reeleito em 2026 pelo MDB.', dataNascimento: '1979-10-15', eleito: true, turno: 2, votosRecebidos: 1050000 },
            { id: 103, nome: 'Rodrigo Cunha', nomeCompleto: 'Rodrigo Cunha', partidoId: 5, estado: 'AL', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Foto_oficial_do_senador_Rodrigo_Cunha_%28cropped%29.jpg/250px-Foto_oficial_do_senador_Rodrigo_Cunha_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Senador por AL pelo União Brasil.', dataNascimento: '1983-11-28', eleito: false, turno: 2, votosRecebidos: 780000 },
            { id: 104, nome: 'Clécio Luís', nomeCompleto: 'Clécio Luís', partidoId: 5, estado: 'AP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Foto_oficial_do_governador_do_Estado_do_Amap%C3%A1%2C_Cl%C3%A9cio_Lu%C3%ADs.jpg/250px-Foto_oficial_do_governador_do_Estado_do_Amap%C3%A1%2C_Cl%C3%A9cio_Lu%C3%ADs.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Médico e político. Governador do AP reeleito em 2026 pelo União Brasil.', dataNascimento: '1975-08-30', eleito: true, turno: 2, votosRecebidos: 280000 },
            { id: 105, nome: 'Jaime Nunes', nomeCompleto: 'Jaime Nunes', partidoId: 9, estado: 'AP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Jaime_Nunes.jpg/250px-Jaime_Nunes.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Ex-prefeito de Santana pelo PSOL.', dataNascimento: '1964-03-12', eleito: false, turno: 2, votosRecebidos: 200000 },
            { id: 106, nome: 'Roberto Cidade', nomeCompleto: 'Roberto Cidade', partidoId: 5, estado: 'AM', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Roberto_Cidade_%28PV%29_%282%29_%2851500899510%29_%28cropped%29.jpg/250px-Roberto_Cidade_%28PV%29_%282%29_%2851500899510%29_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador do AM eleito em 2026 pelo União Brasil.', dataNascimento: '1980-08-10', eleito: true, turno: 2, votosRecebidos: 1100000 },
            { id: 107, nome: 'Eduardo Braga', nomeCompleto: 'Eduardo Braga', partidoId: 7, estado: 'AM', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Foto_oficial_de_Eduardo_Braga.jpg/250px-Foto_oficial_de_Eduardo_Braga.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Engenheiro e político. Ex-governador do AM e ex-senador pelo MDB.', dataNascimento: '1960-10-18', eleito: false, turno: 2, votosRecebidos: 900000 },
            { id: 108, nome: 'Jerônimo Rodrigues', nomeCompleto: 'Jerônimo Rodrigues', partidoId: 1, estado: 'BA', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Jer%C3%B4nimo_Rodrigues_%28cut%29.png/250px-Jer%C3%B4nimo_Rodrigues_%28cut%29.png', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Professor e político. Governador da BA reeleito em 2026 pelo PT.', dataNascimento: '1965-04-15', eleito: true, turno: 1, votosRecebidos: 4900000 },
            { id: 109, nome: 'ACM Neto', nomeCompleto: 'Antônio Carlos Magalhães Neto', partidoId: 5, estado: 'BA', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Jos%C3%A9_Maria_de_Magalh%C3%A3es_Neto.jpg/250px-Jos%C3%A9_Maria_de_Magalh%C3%A3es_Neto.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Ex-prefeito de Salvador, candidato ao governo da BA pelo União Brasil.', dataNascimento: '1979-04-26', eleito: false, turno: 1, votosRecebidos: 3800000 },
            { id: 110, nome: 'Elmano de Freitas', nomeCompleto: 'Elmano de Freitas', partidoId: 1, estado: 'CE', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Elmano_de_Freitas_2022.jpg/250px-Elmano_de_Freitas_2022.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Governador do CE reeleito em 2026 pelo PT.', dataNascimento: '1969-03-15', eleito: true, turno: 1, votosRecebidos: 3600000 },
            { id: 111, nome: 'Ciro Gomes', nomeCompleto: 'Ciro Ferreira Gomes', partidoId: 6, estado: 'CE', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Ciro-gomes-ebc_%28cropped%29.jpg/250px-Ciro-gomes-ebc_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Ex-governador do CE, ex-ministro, candidato ao governo pelo PSDB.', dataNascimento: '1957-10-31', eleito: false, turno: 1, votosRecebidos: 2200000 },
            { id: 112, nome: 'Celina Leão', nomeCompleto: 'Celina Leão', partidoId: 11, estado: 'DF', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Celina_Le%C3%A3o_recebe_viaturas_para_refor%C3%A7ar_o_combate_ao_feminic%C3%ADdio_%2852749286536%29.jpg/250px-Celina_Le%C3%A3o_recebe_viaturas_para_refor%C3%A7ar_o_combate_ao_feminic%C3%ADdio_%2852749286536%29.jpg', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Advogada e política. Governadora do DF eleita em 2026 pelo PP.', dataNascimento: '1977-06-20', eleito: true, turno: 2, votosRecebidos: 870000 },
            { id: 113, nome: 'Leandro Grass', nomeCompleto: 'Leandro Grass', partidoId: 17, estado: 'DF', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Leandro_Grass_em_dezembro_de_2018.png/250px-Leandro_Grass_em_dezembro_de_2018.png', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Historiador e político. Ex-presidente do IPHAN, candidato ao GDF pelo PV.', dataNascimento: '1986-10-16', eleito: false, turno: 2, votosRecebidos: 680000 },
            { id: 114, nome: 'Renato Casagrande', nomeCompleto: 'Renato Casagrande', partidoId: 4, estado: 'ES', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Renato_Casagrande_em_Julho_de_2022_%28cropped%29.jpg/250px-Renato_Casagrande_em_Julho_de_2022_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Engenheiro e político. Governador do ES reeleito em 2026 pelo PSB.', dataNascimento: '1960-10-24', eleito: true, turno: 1, votosRecebidos: 1250000 },
            { id: 115, nome: 'Magno Malta', nomeCompleto: 'Magno Pereira Malta', partidoId: 2, estado: 'ES', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Pastor e político. Ex-senador pelo ES, candidato ao governo pelo PL.', dataNascimento: '1958-10-29', eleito: false, turno: 1, votosRecebidos: 550000 },
            { id: 116, nome: 'Daniel Vilela', nomeCompleto: 'Daniel Vilela', partidoId: 7, estado: 'GO', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador de GO eleito em 2026 pelo MDB.', dataNascimento: '1982-01-16', eleito: true, turno: 2, votosRecebidos: 2100000 },
            { id: 117, nome: 'Marconi Perillo', nomeCompleto: 'Marconi Perillo', partidoId: 6, estado: 'GO', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Cientista político e político. Ex-governador de GO pelo PSDB.', dataNascimento: '1963-03-07', eleito: false, turno: 2, votosRecebidos: 1600000 },
            { id: 118, nome: 'Carlos Brandão', nomeCompleto: 'Carlos Brandão', partidoId: 6, estado: 'MA', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Retrato_Oficial_de_Carlos_Brand%C3%A3o_como_governador_do_Maranh%C3%A3o.jpg/250px-Retrato_Oficial_de_Carlos_Brand%C3%A3o_como_governador_do_Maranh%C3%A3o.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador do MA reeleito em 2026 pelo PSDB.', dataNascimento: '1964-07-10', eleito: true, turno: 2, votosRecebidos: 2600000 },
            { id: 119, nome: 'Lafayette Andrada', nomeCompleto: 'Lafayette de Andrada', partidoId: 12, estado: 'MA', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Deputado federal pelo Republicanos.', dataNascimento: '1964-01-20', eleito: false, turno: 2, votosRecebidos: 1900000 },
            { id: 120, nome: 'Mauro Mendes', nomeCompleto: 'Mauro Mendes', partidoId: 5, estado: 'MT', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mauro_Mendes_em_5_de_junho_de_2019.jpg/250px-Mauro_Mendes_em_5_de_junho_de_2019.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Engenheiro e político. Governador do MT reeleito em 2026 pelo União Brasil.', dataNascimento: '1967-04-12', eleito: true, turno: 1, votosRecebidos: 1300000 },
            { id: 121, nome: 'Lúdio Cabral', nomeCompleto: 'Lúdio Cabral', partidoId: 1, estado: 'MT', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Médico e político. Deputado estadual pelo PT no MT.', dataNascimento: '1972-03-28', eleito: false, turno: 1, votosRecebidos: 650000 },
            { id: 122, nome: 'Eduardo Riedel', nomeCompleto: 'Eduardo Riedel', partidoId: 6, estado: 'MS', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Eduardo_Riedel_2022.jpg/250px-Eduardo_Riedel_2022.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Administrador e político. Governador do MS reeleito em 2026 pelo PSDB.', dataNascimento: '1974-07-05', eleito: true, turno: 2, votosRecebidos: 850000 },
            { id: 123, nome: 'Gerson Claro', nomeCompleto: 'Gerson Claro', partidoId: 11, estado: 'MS', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Deputado estadual pelo PP no MS.', dataNascimento: '1972-11-22', eleito: false, turno: 2, votosRecebidos: 620000 },
            { id: 124, nome: 'Mateus Simões', nomeCompleto: 'Mateus Simões', partidoId: 27, estado: 'MG', fotoUrl: '', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Advogado e político. Governador de MG eleito em 2026 pelo PSD.', dataNascimento: '1984-11-22', eleito: true, turno: 2, votosRecebidos: 6100000 },
            { id: 125, nome: 'Cleitinho', nomeCompleto: 'Cleitinho Azevedo', partidoId: 12, estado: 'MG', fotoUrl: '', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Político. Senador por MG pelo Republicanos.', dataNascimento: '1978-02-15', eleito: false, turno: 2, votosRecebidos: 4900000 },
            { id: 126, nome: 'Hana Ghassan', nomeCompleto: 'Hana Ghassan', partidoId: 7, estado: 'PA', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Política. Governadora do PA eleita em 2026 pelo MDB.', dataNascimento: '1982-07-14', eleito: true, turno: 1, votosRecebidos: 3400000 },
            { id: 127, nome: 'Daniel Santos', nomeCompleto: 'Daniel Santos', partidoId: 9, estado: 'PA', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Deputado federal pelo PSOL no PA.', dataNascimento: '1975-06-22', eleito: false, turno: 1, votosRecebidos: 2300000 },
            { id: 128, nome: 'João Azevêdo', nomeCompleto: 'João Azevêdo', partidoId: 4, estado: 'PB', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Jo%C3%A3o_Azev%C3%AAdo%2C_May_2023_%28cropped%29.jpg/250px-Jo%C3%A3o_Azev%C3%AAdo%2C_May_2023_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Engenheiro e político. Governador da PB reeleito em 2026 pelo PSB.', dataNascimento: '1953-11-01', eleito: true, turno: 1, votosRecebidos: 1500000 },
            { id: 129, nome: 'Pedro Cunha Lima', nomeCompleto: 'Pedro Cunha Lima', partidoId: 6, estado: 'PB', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Deputado federal pela PB pelo PSDB.', dataNascimento: '1988-06-20', eleito: false, turno: 1, votosRecebidos: 950000 },
            { id: 130, nome: 'Ratinho Júnior', nomeCompleto: 'Carlos Alberto Massa Júnior', partidoId: 27, estado: 'PR', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Posse_do_Governador_Carlos_Massa_Ratinho_Junior_01.01.2019_05.jpg/250px-Posse_do_Governador_Carlos_Massa_Ratinho_Junior_01.01.2019_05.jpg', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Empresário e político. Governador do PR reeleito em 2026 pelo PSD.', dataNascimento: '1981-08-13', eleito: true, turno: 1, votosRecebidos: 5000000 },
            { id: 131, nome: 'Sergio Moro', nomeCompleto: 'Sergio Fernando Moro', partidoId: 2, estado: 'PR', fotoUrl: '', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Ex-juiz federal e político. Ex-ministro da Justiça, senador pelo PR. Candidato ao governo pelo PL.', dataNascimento: '1972-08-01', eleito: false, turno: 1, votosRecebidos: 2200000 },
            { id: 132, nome: 'Raquel Lyra', nomeCompleto: 'Raquel Teixeira Lyra Lucena', partidoId: 6, estado: 'PE', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Raquel_Lyra_2023.jpg/250px-Raquel_Lyra_2023.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogada e política. Governadora de PE reeleita em 2026 pelo PSDB.', dataNascimento: '1978-12-10', eleito: true, turno: 2, votosRecebidos: 3400000 },
            { id: 133, nome: 'Marília Arraes', nomeCompleto: 'Marília Arraes de Sá', partidoId: 1, estado: 'PE', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogada e política. Deputada federal por PE pelo PT.', dataNascimento: '1984-05-06', eleito: false, turno: 2, votosRecebidos: 3000000 },
            { id: 134, nome: 'Rafael Fonteles', nomeCompleto: 'Rafael Fonteles', partidoId: 1, estado: 'PI', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Rafael_Fonteles_%28Foto_Oficial%29.jpg/250px-Rafael_Fonteles_%28Foto_Oficial%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Economista e político. Governador do PI reeleito em 2026 pelo PT.', dataNascimento: '1985-05-03', eleito: true, turno: 1, votosRecebidos: 1300000 },
            { id: 135, nome: 'Silvio Mendes', nomeCompleto: 'Silvio Mendes', partidoId: 5, estado: 'PI', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Médico e político. Ex-prefeito de Teresina pelo União Brasil.', dataNascimento: '1949-12-26', eleito: false, turno: 1, votosRecebidos: 850000 },
            { id: 136, nome: 'Cláudio Castro', nomeCompleto: 'Cláudio Bonfim de Castro e Silva', partidoId: 2, estado: 'RJ', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Cl%C3%A1udio_Castro_em_2022.jpg/250px-Cl%C3%A1udio_Castro_em_2022.jpg', salarioBruto: 28732, salarioLiquido: 21000, biografia: 'Advogado e político. Governador do RJ não reeleito em 2026.', dataNascimento: '1979-11-22', eleito: false, turno: 2, votosRecebidos: 4500000 },
            { id: 137, nome: 'Marcelo Freixo', nomeCompleto: 'Marcelo Freixo do Nascimento', partidoId: 9, estado: 'RJ', fotoUrl: '', salarioBruto: 28732, salarioLiquido: 21000, biografia: 'Professor e político. Governador do RJ eleito em 2026 pelo PSOL.', dataNascimento: '1967-06-12', eleito: true, turno: 2, votosRecebidos: 4900000 },
            { id: 138, nome: 'Fátima Bezerra', nomeCompleto: 'Maria de Fátima Bezerra', partidoId: 1, estado: 'RN', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/F%C3%A1tima_Bezerra_2022_%28foto_para_TSE%29.jpg/250px-F%C3%A1tima_Bezerra_2022_%28foto_para_TSE%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Professora e política. Governadora do RN reeleita em 2026 pelo PT.', dataNascimento: '1955-05-09', eleito: true, turno: 2, votosRecebidos: 950000 },
            { id: 139, nome: 'Allyson Bezerra', nomeCompleto: 'Allyson Bezerra', partidoId: 5, estado: 'RN', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Prefeito de Mossoró candidato ao governo pelo União Brasil.', dataNascimento: '1985-06-10', eleito: false, turno: 2, votosRecebidos: 720000 },
            { id: 140, nome: 'Eduardo Leite', nomeCompleto: 'Eduardo Leite', partidoId: 6, estado: 'RS', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eduardo_Leite_no_Pal%C3%A1cio_Piratini_em_mar%C3%A7o_de_2019.jpg/250px-Eduardo_Leite_no_Pal%C3%A1cio_Piratini_em_mar%C3%A7o_de_2019.jpg', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Advogado e político. Governador do RS reeleito em 2026 pelo PSDB.', dataNascimento: '1985-05-10', eleito: true, turno: 2, votosRecebidos: 3700000 },
            { id: 141, nome: 'Onyx Lorenzoni', nomeCompleto: 'Onyx Lorenzoni', partidoId: 2, estado: 'RS', fotoUrl: '', salarioBruto: 26732, salarioLiquido: 19500, biografia: 'Médico veterinário e político. Ex-ministro do Trabalho, candidato ao governo pelo PL.', dataNascimento: '1954-09-11', eleito: false, turno: 2, votosRecebidos: 2800000 },
            { id: 142, nome: 'Marcos Rocha', nomeCompleto: 'Marcos Rocha dos Santos', partidoId: 27, estado: 'RO', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Governador_Marcos_Rocha_2022.jpg/250px-Governador_Marcos_Rocha_2022.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Coronel da PM e político. Governador de RO reeleito em 2026 pelo PSD.', dataNascimento: '1963-06-17', eleito: true, turno: 2, votosRecebidos: 520000 },
            { id: 143, nome: 'Léo Moraes', nomeCompleto: 'Léo Moraes', partidoId: 8, estado: 'RO', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Deputado estadual pelo Podemos em RO.', dataNascimento: '1983-11-20', eleito: false, turno: 2, votosRecebidos: 390000 },
            { id: 144, nome: 'Edilson Damião', nomeCompleto: 'Edilson Damião', partidoId: 12, estado: 'RR', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador de RR eleito em 2026 pelo Republicanos.', dataNascimento: '1970-03-18', eleito: true, turno: 1, votosRecebidos: 240000 },
            { id: 145, nome: 'Teresa Surita', nomeCompleto: 'Maria Teresa Surita', partidoId: 7, estado: 'RR', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Assistente social e política. Ex-prefeita de Boa Vista pelo MDB.', dataNascimento: '1954-12-02', eleito: false, turno: 1, votosRecebidos: 160000 },
            { id: 146, nome: 'Jorginho Mello', nomeCompleto: 'Jorginho dos Santos Mello', partidoId: 2, estado: 'SC', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Senador_Jorginho_Mello_%28cropped%29.jpg/250px-Senador_Jorginho_Mello_%28cropped%29.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador de SC reeleito em 2026 pelo PL.', dataNascimento: '1955-06-26', eleito: true, turno: 2, votosRecebidos: 2600000 },
            { id: 147, nome: 'Décio Lima', nomeCompleto: 'Décio Lima', partidoId: 1, estado: 'SC', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Advogado e político. Ex-deputado federal pelo PT de SC.', dataNascimento: '1955-04-28', eleito: false, turno: 2, votosRecebidos: 1900000 },
            { id: 148, nome: 'Tarcísio de Freitas', nomeCompleto: 'Tarcísio Gomes de Freitas', partidoId: 12, estado: 'SP', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Governador_do_Estado_de_S%C3%A3o_Paulo%2C_Tarc%C3%ADsio_de_Freitas_-_Foto_Oficial.jpg/250px-Governador_do_Estado_de_S%C3%A3o_Paulo%2C_Tarc%C3%ADsio_de_Freitas_-_Foto_Oficial.jpg', salarioBruto: 28732, salarioLiquido: 21000, biografia: 'Engenheiro e político. Ex-ministro da Infraestrutura. Governador de SP reeleito em 2026 pelo Republicanos.', dataNascimento: '1974-03-04', eleito: true, turno: 2, votosRecebidos: 14000000 },
            { id: 149, nome: 'Fernando Haddad', nomeCompleto: 'Fernando Haddad', partidoId: 1, estado: 'SP', fotoUrl: '', salarioBruto: 28732, salarioLiquido: 21000, biografia: 'Advogado e político. Ex-prefeito de SP e ex-ministro da Educação. Candidato ao governo pelo PT.', dataNascimento: '1963-01-25', eleito: false, turno: 2, votosRecebidos: 10800000 },
            { id: 150, nome: 'Fábio Mitidieri', nomeCompleto: 'Fábio Mitidieri', partidoId: 27, estado: 'SE', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Foto_oficial_do_governador_F%C3%A1bio_Mitidieri.jpg/250px-Foto_oficial_do_governador_F%C3%A1bio_Mitidieri.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador de SE reeleito em 2026 pelo PSD.', dataNascimento: '1985-05-21', eleito: true, turno: 2, votosRecebidos: 630000 },
            { id: 151, nome: 'Rogério Carvalho', nomeCompleto: 'Rogério Carvalho', partidoId: 1, estado: 'SE', fotoUrl: '', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Médico e político. Senador por SE pelo PT.', dataNascimento: '1963-05-08', eleito: false, turno: 2, votosRecebidos: 470000 },
            { id: 152, nome: 'Wanderlei Barbosa', nomeCompleto: 'Wanderlei Barbosa', partidoId: 12, estado: 'TO', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Wanderlei_Barbosa.jpg/250px-Wanderlei_Barbosa.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Governador do TO reeleito em 2026 pelo Republicanos.', dataNascimento: '1963-11-25', eleito: true, turno: 2, votosRecebidos: 470000 },
            { id: 153, nome: 'Ronaldo Dimas', nomeCompleto: 'Ronaldo Dimas', partidoId: 5, estado: 'TO', fotoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Ronaldo_Dimas.jpg/250px-Ronaldo_Dimas.jpg', salarioBruto: 25732, salarioLiquido: 18600, biografia: 'Político. Ex-prefeito de Araguaína pelo União Brasil.', dataNascimento: '1960-08-05', eleito: false, turno: 2, votosRecebidos: 360000 },
        ];
        for (const g of govs) {
            await this.candidatoRepo.save({ ...g, cargoId: 2, nomeCompleto: g.nomeCompleto || g.nome });
        }
        await this.projetoRepo.save([
            { candidatoId: 1, titulo: 'Novo PAC 3', descricao: 'Programa de Aceleração do Crescimento com investimentos em infraestrutura, transição energética e inovação tecnológica.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 450000000000 },
            { candidatoId: 1, titulo: 'Bolsa Família Ampliado', descricao: 'Ampliação do programa de transferência de renda com bônus para manutenção de jovens na escola.', categoria: 'Social', status: 'em_andamento', orcamentoEstimado: 200000000000 },
            { candidatoId: 1, titulo: 'Reforma Tributária', descricao: 'Aprovação e regulamentação da reforma tributária com unificação de impostos sobre consumo.', categoria: 'Economia', status: 'concluido' },
            { candidatoId: 1, titulo: 'Pé-de-Meia Universitário', descricao: 'Extensão do programa Pé-de-Meia para estudantes universitários de baixa renda.', categoria: 'Educação', status: 'proposto', orcamentoEstimado: 15000000000 },
            { candidatoId: 1, titulo: 'Plano de Clima', descricao: 'Ações de combate às mudanças climáticas e preservação da Amazônia.', categoria: 'Meio Ambiente', status: 'em_andamento', orcamentoEstimado: 50000000000 },
            { candidatoId: 1, titulo: 'Mais Médicos 2.0', descricao: 'Ampliação do programa com foco em regiões remotas e especialidades médicas.', categoria: 'Saúde', status: 'em_andamento', orcamentoEstimado: 8000000000 },
            { candidatoId: 1, titulo: 'Isenção IR até R$ 5 mil', descricao: 'Ampliação da faixa de isenção do Imposto de Renda para quem ganha até R$ 5 mil.', categoria: 'Economia', status: 'nao_realizado' },
            { candidatoId: 2, titulo: 'Brasil Seguro', descricao: 'Programa nacional de segurança pública com endurecimento penal e redução da maioridade.', categoria: 'Segurança', status: 'proposto', orcamentoEstimado: 30000000000 },
            { candidatoId: 2, titulo: 'Reforma Administrativa', descricao: 'Redução do número de ministérios e cargos comissionados da administração pública.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 2, titulo: 'Escola Sem Partidarismo', descricao: 'Programa de neutralidade ideológica nas escolas públicas.', categoria: 'Educação', status: 'proposto' },
            { candidatoId: 2, titulo: 'Voucher Saúde', descricao: 'Subsídio para consultas e exames na rede particular de saúde.', categoria: 'Saúde', status: 'proposto', orcamentoEstimado: 20000000000 },
            { candidatoId: 2, titulo: 'Fim das Saidinhas', descricao: 'Projeto de lei para acabar com as saídas temporárias de presos.', categoria: 'Segurança', status: 'concluido' },
            { candidatoId: 3, titulo: 'Segurança no Campo', descricao: 'Programa nacional de segurança pública para áreas rurais.', categoria: 'Segurança', status: 'proposto', orcamentoEstimado: 5000000000 },
            { candidatoId: 3, titulo: 'Modernização Agrícola', descricao: 'Incentivos à agricultura de precisão e tecnologia no campo.', categoria: 'Economia', status: 'proposto', orcamentoEstimado: 10000000000 },
            { candidatoId: 3, titulo: 'Estatuto do Produtor Rural', descricao: 'Marco legal para proteção e incentivo ao produtor rural brasileiro.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 4, titulo: 'Choque de Gestão Nacional', descricao: 'Austeridade fiscal e equilíbrio das contas públicas federais.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 4, titulo: 'Desburocratização Total', descricao: 'Redução da burocracia para abrir e operar empresas no Brasil.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 4, titulo: 'Privatização de Estatais', descricao: 'Programa de desestatização de empresas públicas federais.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 5, titulo: 'Governo Digital', descricao: 'Digitalização completa dos serviços públicos federais.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 5, titulo: 'Reforma Ética', descricao: 'Pacote de medidas de transparência e combate à corrupção.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 6, titulo: 'Reforma do Judiciário', descricao: 'Modernização do poder judiciário com combate à impunidade.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 6, titulo: 'Pacote Anticrime 2.0', descricao: 'Ampliação das medidas de combate ao crime organizado e lavagem de dinheiro.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 6, titulo: 'Fim do Foro Privilegiado', descricao: 'Extinção do foro privilegiado para todas as autoridades.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 7, titulo: 'Programa de Saúde Mental', descricao: 'Ampliação do acesso a tratamento psicológico e psiquiátrico na rede pública.', categoria: 'Saúde', status: 'proposto' },
            { candidatoId: 7, titulo: 'Educação Emocional nas Escolas', descricao: 'Inclusão da inteligência emocional no currículo escolar.', categoria: 'Educação', status: 'proposto' },
            { candidatoId: 8, titulo: 'Intervenção na Segurança', descricao: 'Intervenção federal na segurança pública com endurecimento penal.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 8, titulo: 'Pátria Voluntária', descricao: 'Programa nacional de voluntariado e serviço cívico obrigatório.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 9, titulo: 'Reforma Agrária Popular', descricao: 'Distribuição de terras e reforma agrária com apoio à agricultura familiar.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 9, titulo: 'Estatização de Estatais', descricao: 'Reestatização de empresas privatizadas estratégicas.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 10, titulo: 'Renda Básica Universal', descricao: 'Implementação gradual de renda básica para todos os brasileiros.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 10, titulo: 'Transição Energética', descricao: 'Programa de energia limpa e popular com geração distribuída.', categoria: 'Meio Ambiente', status: 'proposto' },
            { candidatoId: 11, titulo: 'Reforma Trabalhista Popular', descricao: 'Revogação da reforma trabalhista e fortalecimento dos sindicatos.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 11, titulo: 'Soberania Nacional', descricao: 'Proteção da indústria nacional e recursos estratégicos.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 12, titulo: 'Revolução Socialista', descricao: 'Programa de transição para uma economia socialista no Brasil.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 12, titulo: 'Controle Popular', descricao: 'Conselhos populares de controle da gestão pública.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 148, titulo: 'Programa Pró-Trilhos', descricao: 'Expansão do transporte ferroviário no estado de SP.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 15000000000 },
            { candidatoId: 148, titulo: 'Trem Intercidades', descricao: 'Ligação ferroviária de alta velocidade SP-Campinas.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 20000000000 },
            { candidatoId: 148, titulo: 'SP Contra as Drogas', descricao: 'Programa de combate ao crack e ao crime organizado em SP.', categoria: 'Segurança', status: 'em_andamento', orcamentoEstimado: 5000000000 },
            { candidatoId: 148, titulo: 'Escola Cívico-Militar', descricao: 'Ampliação do modelo cívico-militar nas escolas estaduais.', categoria: 'Educação', status: 'em_andamento' },
            { candidatoId: 130, titulo: 'Paraná Competitivo', descricao: 'Atração de investimentos e geração de empregos no PR.', categoria: 'Economia', status: 'concluido' },
            { candidatoId: 130, titulo: 'Estradas da Integração', descricao: 'Melhoria e pavimentação de estradas rurais no PR.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 4000000000 },
            { candidatoId: 130, titulo: 'Paraná Mais Cidades', descricao: 'Programa de repasses para investimentos nos municípios do PR.', categoria: 'Social', status: 'em_andamento', orcamentoEstimado: 3000000000 },
            { candidatoId: 140, titulo: 'RS Seguro', descricao: 'Programa de segurança pública integrada no RS.', categoria: 'Segurança', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 140, titulo: 'Reconstrução do RS', descricao: 'Recuperação de áreas atingidas por enchentes históricas no RS.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 10000000000 },
            { candidatoId: 140, titulo: 'Piratini Sustentável', descricao: 'Programa de eficiência energética e sustentabilidade no governo do RS.', categoria: 'Meio Ambiente', status: 'concluido' },
            { candidatoId: 108, titulo: 'Bahia Mais Renda', descricao: 'Programa de transferência de renda e geração de emprego na BA.', categoria: 'Social', status: 'em_andamento', orcamentoEstimado: 1500000000 },
            { candidatoId: 108, titulo: 'Ferrovia Oeste-Leste', descricao: 'Continuação das obras de integração ferroviária da Bahia.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 8000000000 },
            { candidatoId: 132, titulo: 'Morar Bem PE', descricao: 'Programa habitacional do estado de Pernambuco.', categoria: 'Habitação', status: 'em_andamento', orcamentoEstimado: 4000000000 },
            { candidatoId: 132, titulo: 'Educação Integral PE', descricao: 'Expansão das escolas em tempo integral em Pernambuco.', categoria: 'Educação', status: 'em_andamento', orcamentoEstimado: 1500000000 },
            { candidatoId: 124, titulo: 'Repactuação da Dívida de MG', descricao: 'Negociação da dívida de MG com a União Federal.', categoria: 'Economia', status: 'em_andamento', orcamentoEstimado: 150000000000 },
            { candidatoId: 124, titulo: 'Choque de Gestão', descricao: 'Programa de austeridade fiscal e eficiência no estado.', categoria: 'Economia', status: 'concluido' },
            { candidatoId: 124, titulo: 'Concessão de Rodovias', descricao: 'Concessão de rodovias estaduais à iniciativa privada.', categoria: 'Infraestrutura', status: 'concluido' },
            { candidatoId: 110, titulo: 'Ceará da Paz', descricao: 'Programa de redução da violência no estado do CE.', categoria: 'Segurança', status: 'concluido', orcamentoEstimado: 3000000000 },
            { candidatoId: 110, titulo: 'Ceará Educativo', descricao: 'Ampliação do ensino técnico e profissionalizante no CE.', categoria: 'Educação', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 116, titulo: 'Goiás Social', descricao: 'Programa de combate à pobreza e inclusão social em GO.', categoria: 'Social', status: 'em_andamento', orcamentoEstimado: 3000000000 },
            { candidatoId: 116, titulo: 'Vapt Vupt Digital', descricao: 'Digitalização dos serviços públicos estaduais de GO.', categoria: 'Governo', status: 'concluido' },
            { candidatoId: 126, titulo: 'Asfalto na Cidade', descricao: 'Programa de pavimentação urbana nos municípios do PA.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 126, titulo: 'Aeroporto de Belém', descricao: 'Nova concessão e ampliação do aeroporto internacional de Belém.', categoria: 'Infraestrutura', status: 'concluido' },
            { candidatoId: 136, titulo: 'Segurança Presente', descricao: 'Policiamento ostensivo e comunitário no RJ.', categoria: 'Segurança', status: 'em_andamento', orcamentoEstimado: 1000000000 },
            { candidatoId: 136, titulo: 'Barcas e Mobilidade', descricao: 'Melhoria do transporte aquaviário na Baía de Guanabara.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 1500000000 },
            { candidatoId: 137, titulo: 'RJ Transparente', descricao: 'Programa de transparência pública e combate à corrupção no RJ.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 137, titulo: 'RJ Sem Milícias', descricao: 'Programa de desarticulação de milícias e grupos criminosos.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 138, titulo: 'RN Sustentável', descricao: 'Programa de desenvolvimento sustentável e energias renováveis no RN.', categoria: 'Meio Ambiente', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 138, titulo: 'RN Livre da Pobreza', descricao: 'Programa de combate à pobreza e inclusão produtiva no RN.', categoria: 'Social', status: 'em_andamento', orcamentoEstimado: 1500000000 },
            { candidatoId: 120, titulo: 'MT Logístico', descricao: 'Expansão da infraestrutura logística e de transporte no MT.', categoria: 'Infraestrutura', status: 'em_andamento', orcamentoEstimado: 5000000000 },
            { candidatoId: 120, titulo: 'MT Produtivo', descricao: 'Incentivos à industrialização do agronegócio no MT.', categoria: 'Economia', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 122, titulo: 'MS Sustentável', descricao: 'Desenvolvimento econômico com preservação ambiental no MS.', categoria: 'Meio Ambiente', status: 'em_andamento', orcamentoEstimado: 2000000000 },
            { candidatoId: 122, titulo: 'MS Digital', descricao: 'Transformação digital dos serviços públicos em MS.', categoria: 'Governo', status: 'em_andamento' },
            { candidatoId: 111, titulo: 'Reindustrialização do CE', descricao: 'Programa de atração de indústrias e geração de empregos no CE.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 111, titulo: 'Hidrogênio Verde', descricao: ' Polo de produção de hidrogênio verde no Porto do Pecém.', categoria: 'Meio Ambiente', status: 'proposto' },
            { candidatoId: 131, titulo: 'PR Contra o Crime', descricao: 'Programa de combate ao crime organizado e lavagem de dinheiro no PR.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 131, titulo: 'Gestão Pública Eficiente', descricao: 'Modernização da gestão pública com foco em resultados.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 149, titulo: 'SP Educação Integral', descricao: 'Ampliação das escolas de tempo integral no estado de SP.', categoria: 'Educação', status: 'proposto' },
            { candidatoId: 149, titulo: 'Parcerias Municipais', descricao: 'Programa de cooperação técnica e financeira com municípios paulistas.', categoria: 'Governo', status: 'proposto' },
            { candidatoId: 137, titulo: 'UPP 2.0', descricao: 'Retomada e modernização das Unidades de Polícia Pacificadora no RJ.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 101, titulo: 'AC Sustentável', descricao: 'Programa de desenvolvimento sustentável com preservação da floresta.', categoria: 'Meio Ambiente', status: 'proposto' },
            { candidatoId: 103, titulo: 'AL Mais Seguro', descricao: 'Programa de redução da criminalidade em Alagoas.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 105, titulo: 'AP Conectado', descricao: 'Programa de inclusão digital e conectividade no Amapá.', categoria: 'Educação', status: 'proposto' },
            { candidatoId: 106, titulo: 'Amazonas Logístico', descricao: 'Programa de infraestrutura logística para a Zona Franca de Manaus.', categoria: 'Infraestrutura', status: 'proposto' },
            { candidatoId: 107, titulo: 'AM Sustentável', descricao: 'Programa de bioeconomia e desenvolvimento sustentável no Amazonas.', categoria: 'Meio Ambiente', status: 'proposto' },
            { candidatoId: 109, titulo: 'BA do Futuro', descricao: 'Programa de inovação tecnológica e atração de investimentos na BA.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 112, titulo: 'Brasília Inteligente', descricao: 'Programa de smart city e mobilidade urbana no DF.', categoria: 'Infraestrutura', status: 'proposto' },
            { candidatoId: 113, titulo: 'DF Cultural', descricao: 'Programa de incentivo à cultura e ao turismo no DF.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 115, titulo: 'ES Seguro', descricao: 'Programa de segurança pública e combate ao crime no ES.', categoria: 'Segurança', status: 'proposto' },
            { candidatoId: 117, titulo: 'Goiás Inovador', descricao: 'Programa de incentivo à inovação e empreendedorismo em GO.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 119, titulo: 'MA Industrial', descricao: 'Programa de industrialização e geração de empregos no MA.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 123, titulo: 'MS Agro Sustentável', descricao: 'Programa de agricultura sustentável e preservação no MS.', categoria: 'Meio Ambiente', status: 'proposto' },
            { candidatoId: 125, titulo: 'MG sem Dívida', descricao: 'Programa de renegociação da dívida e ajuste fiscal em MG.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 129, titulo: 'PB Jovem', descricao: 'Programa de capacitação profissional e emprego para jovens na PB.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 133, titulo: 'PE Mulher', descricao: 'Programa de proteção e empoderamento feminino em Pernambuco.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 135, titulo: 'PI no Desenvolvimento', descricao: 'Programa de atração de investimentos para o Piauí.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 139, titulo: 'RN Saúde', descricao: 'Programa de melhoria da saúde pública no Rio Grande do Norte.', categoria: 'Saúde', status: 'proposto' },
            { candidatoId: 141, titulo: 'RS Empreendedor', descricao: 'Programa de incentivo ao empreendedorismo e pequenas empresas no RS.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 143, titulo: 'RO Agro', descricao: 'Programa de desenvolvimento do agronegócio em Rondônia.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 144, titulo: 'RR Desenvolvimento', descricao: 'Programa de infraestrutura e desenvolvimento em Roraima.', categoria: 'Infraestrutura', status: 'proposto' },
            { candidatoId: 145, titulo: 'RR Social', descricao: 'Programa de assistência social e combate à pobreza em Roraima.', categoria: 'Social', status: 'proposto' },
            { candidatoId: 147, titulo: 'SC Tecnológico', descricao: 'Programa de incentivo à tecnologia e inovação em SC.', categoria: 'Economia', status: 'proposto' },
            { candidatoId: 151, titulo: 'SE Saúde', descricao: 'Programa de melhoria da saúde pública em Sergipe.', categoria: 'Saúde', status: 'proposto' },
            { candidatoId: 153, titulo: 'TO Logístico', descricao: 'Programa de infraestrutura logística no Tocantins.', categoria: 'Infraestrutura', status: 'proposto' },
        ]);
        await this.faltaRepo.save([
            { candidatoId: 1, data: '2025-05-15', justificativa: 'Cúpula do G20 na África do Sul', tipo: 'justificada', sessaoTema: 'Relações Internacionais' },
            { candidatoId: 1, data: '2025-09-20', justificativa: 'Assembleia Geral da ONU em Nova York', tipo: 'justificada', sessaoTema: 'Sessão Ordinária' },
            { candidatoId: 1, data: '2026-01-08', justificativa: 'Agenda de campanha no Nordeste', tipo: 'justificada', sessaoTema: 'Votação de MP' },
            { candidatoId: 2, data: '2025-07-06', justificativa: 'Viagem de campanha pelo Brasil', tipo: 'injustificada', sessaoTema: 'Sessão do Senado' },
            { candidatoId: 2, data: '2026-02-15', justificativa: 'Compromissos partidários em Brasília', tipo: 'injustificada', sessaoTema: 'Votação de Projeto' },
            { candidatoId: 3, data: '2025-08-14', justificativa: 'Agenda de governo em Goiânia', tipo: 'justificada', sessaoTema: 'Conselho da República' },
            { candidatoId: 4, data: '2025-03-20', justificativa: 'Missão internacional de captação de investimentos', tipo: 'justificada', sessaoTema: 'Sessão Plenária' },
            { candidatoId: 148, data: '2025-04-03', justificativa: 'Agenda com ministros em Brasília', tipo: 'justificada', sessaoTema: 'Conselho de Governo' },
            { candidatoId: 148, data: '2026-02-20', justificativa: 'Compromissos de campanha no interior', tipo: 'injustificada', sessaoTema: 'Reunião Orçamentária' },
            { candidatoId: 130, data: '2025-03-20', justificativa: 'Missão internacional de investimentos', tipo: 'justificada', sessaoTema: 'Sessão Plenária' },
            { candidatoId: 140, data: '2025-11-10', justificativa: 'Agenda da reconstrução no Vale do Taquari', tipo: 'justificada', sessaoTema: 'Conselho de Desenvolvimento' },
            { candidatoId: 108, data: '2025-06-05', justificativa: 'Agenda de governo em Salvador', tipo: 'justificada', sessaoTema: 'Reunião de Governadores' },
            { candidatoId: 132, data: '2025-07-22', justificativa: 'Compromisso pessoal de saúde', tipo: 'injustificada', sessaoTema: 'Votação do Orçamento' },
            { candidatoId: 110, data: '2026-01-15', justificativa: 'Agenda de segurança no interior do CE', tipo: 'justificada', sessaoTema: 'Conselho de Segurança' },
            { candidatoId: 124, data: '2025-09-08', justificativa: 'Negociação da dívida em Brasília', tipo: 'justificada', sessaoTema: 'Reunião com Ministério da Fazenda' },
        ]);
        await this.promessaRepo.save([
            { candidatoId: 1, titulo: 'Isenção de IR para quem ganha até R$ 5 mil', descricao: 'Ampliar a faixa de isenção do Imposto de Renda para até 5 salários mínimos', categoria: 'Economia', cumprida: false, dataPromessa: '2026-03-15', grauCumprimento: 40 },
            { candidatoId: 1, titulo: 'Ampliar o Pé-de-Meia para universitários', descricao: 'Estender o programa Pé-de-Meia para estudantes de universidades públicas', categoria: 'Educação', cumprida: false, dataPromessa: '2026-04-01', grauCumprimento: 10 },
            { candidatoId: 1, titulo: 'Zero desmatamento na Amazônia até 2030', descricao: 'Reduzir completamente o desmatamento ilegal na Amazônia Legal', categoria: 'Meio Ambiente', cumprida: false, dataPromessa: '2022-10-10', grauCumprimento: 45 },
            { candidatoId: 1, titulo: 'Criação de 10 milhões de empregos formais', descricao: 'Gerar 10 milhões de novos postos de trabalho com carteira assinada', categoria: 'Economia', cumprida: false, dataPromessa: '2026-03-20', grauCumprimento: 15 },
            { candidatoId: 1, titulo: 'Manter salário mínimo acima da inflação', descricao: 'Valorização real do salário mínimo com aumentos acima da inflação', categoria: 'Economia', cumprida: true, dataPromessa: '2022-08-20', grauCumprimento: 100 },
            { candidatoId: 1, titulo: 'Reforma Tributária', descricao: 'Aprovar a reforma tributária simplificando impostos sobre consumo', categoria: 'Economia', cumprida: true, dataPromessa: '2022-08-15', dataCumprimento: '2023-12-20', grauCumprimento: 100 },
            { candidatoId: 1, titulo: 'Retomar Bolsa Família', descricao: 'Retomar e ampliar o programa Bolsa Família', categoria: 'Social', cumprida: true, dataPromessa: '2022-10-01', dataCumprimento: '2023-03-01', grauCumprimento: 100 },
            { candidatoId: 2, titulo: 'Reduzir ministérios para 15', descricao: 'Enxugar a máquina pública federativa para apenas 15 ministérios', categoria: 'Economia', cumprida: false, dataPromessa: '2026-04-10', grauCumprimento: 0 },
            { candidatoId: 2, titulo: 'Fim das saidinhas de presos', descricao: 'Acabar com as saídas temporárias de presídios em feriados', categoria: 'Segurança', cumprida: false, dataPromessa: '2026-03-05', grauCumprimento: 0 },
            { candidatoId: 2, titulo: 'Porte de armas para cidadãos', descricao: 'Ampliar o direito ao porte de armas para cidadãos sem antecedentes', categoria: 'Segurança', cumprida: false, dataPromessa: '2026-02-20', grauCumprimento: 0 },
            { candidatoId: 3, titulo: 'Segurança jurídica no campo', descricao: 'Garantir o direito de propriedade rural e segurança no campo', categoria: 'Segurança', cumprida: false, dataPromessa: '2026-03-10', grauCumprimento: 0 },
            { candidatoId: 3, titulo: 'Modernização da agricultura', descricao: 'Incentivos fiscais para agricultura de precisão e tecnologia rural', categoria: 'Economia', cumprida: false, dataPromessa: '2026-04-01', grauCumprimento: 0 },
            { candidatoId: 4, titulo: 'Equilíbrio fiscal já', descricao: 'Equilibrar as contas públicas no primeiro ano de governo', categoria: 'Economia', cumprida: false, dataPromessa: '2026-03-01', grauCumprimento: 0 },
            { candidatoId: 4, titulo: 'Simplificar sistema tributário', descricao: 'Reduzir a complexidade do sistema de impostos brasileiro', categoria: 'Economia', cumprida: false, dataPromessa: '2026-04-05', grauCumprimento: 0 },
            { candidatoId: 6, titulo: 'Reforma do Judiciário', descricao: 'Modernizar e dar transparência ao poder judiciário', categoria: 'Governo', cumprida: false, dataPromessa: '2026-02-01', grauCumprimento: 0 },
            { candidatoId: 148, titulo: 'Não aumentar impostos em SP', descricao: 'Manter a carga tributária estadual sem aumento de alíquotas', categoria: 'Economia', cumprida: false, dataPromessa: '2022-09-01', grauCumprimento: 50 },
            { candidatoId: 148, titulo: 'Governo com mão de ferro', descricao: 'Linha dura no combate à criminalidade em SP', categoria: 'Segurança', cumprida: true, dataPromessa: '2022-10-01', grauCumprimento: 90 },
            { candidatoId: 148, titulo: 'Construção de presídios', descricao: 'Ampliar o sistema penitenciário com novas unidades prisionais', categoria: 'Segurança', cumprida: false, dataPromessa: '2022-10-15', grauCumprimento: 25 },
            { candidatoId: 130, titulo: 'PR maior centro logístico', descricao: 'Transformar o Paraná no maior centro logístico da América Latina', categoria: 'Infraestrutura', cumprida: true, dataPromessa: '2022-09-01', grauCumprimento: 80 },
            { candidatoId: 130, titulo: 'Geração de 500 mil empregos', descricao: 'Criar 500 mil novos postos de trabalho no Paraná', categoria: 'Economia', cumprida: false, dataPromessa: '2026-01-15', grauCumprimento: 0 },
            { candidatoId: 140, titulo: 'Governo transparente', descricao: 'Transparência total e combate à corrupção no governo do RS', categoria: 'Governo', cumprida: true, dataPromessa: '2022-08-01', grauCumprimento: 100 },
            { candidatoId: 140, titulo: 'Reconstrução pós-enchentes', descricao: 'Recuperar integralmente cidades atingidas por enchentes no RS', categoria: 'Infraestrutura', cumprida: false, dataPromessa: '2025-06-01', grauCumprimento: 40 },
            { candidatoId: 108, titulo: 'Escolas em tempo integral na BA', descricao: 'Ampliar a educação integral nas escolas públicas da Bahia', categoria: 'Educação', cumprida: true, dataPromessa: '2022-09-15', grauCumprimento: 100 },
            { candidatoId: 108, titulo: 'Redução da pobreza na BA', descricao: 'Tirar 1 milhão de baianos da situação de pobreza', categoria: 'Social', cumprida: false, dataPromessa: '2026-01-10', grauCumprimento: 20 },
            { candidatoId: 132, titulo: 'Governo com mais mulheres', descricao: 'Paridade de gênero no secretariado estadual', categoria: 'Governo', cumprida: true, dataPromessa: '2022-10-01', dataCumprimento: '2023-01-01', grauCumprimento: 100 },
            { candidatoId: 110, titulo: 'Ceará da paz', descricao: 'Redução dos indicadores de violência no estado do Ceará', categoria: 'Segurança', cumprida: true, dataPromessa: '2022-08-20', grauCumprimento: 100 },
            { candidatoId: 124, titulo: 'Não aumentar impostos', descricao: 'Não aumentar a carga tributária em Minas Gerais', categoria: 'Economia', cumprida: false, dataPromessa: '2022-08-01', grauCumprimento: 30 },
            { candidatoId: 124, titulo: 'Pagar salários em dia', descricao: 'Regularizar a folha de pagamento do funcionalismo de MG', categoria: 'Economia', cumprida: true, dataPromessa: '2022-09-01', dataCumprimento: '2023-01-01', grauCumprimento: 100 },
            { candidatoId: 116, titulo: 'Goiás sem pobreza', descricao: 'Erradicar a pobreza extrema no estado de Goiás', categoria: 'Social', cumprida: false, dataPromessa: '2026-01-10', grauCumprimento: 0 },
            { candidatoId: 138, titulo: 'RN livre da pobreza', descricao: 'Combate à pobreza e inclusão produtiva no RN', categoria: 'Social', cumprida: false, dataPromessa: '2026-02-01', grauCumprimento: 0 },
        ]);
        this.logger.log('Banco de dados populado com sucesso!');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cargo_entity_1.Cargo)),
    __param(1, (0, typeorm_1.InjectRepository)(partido_entity_1.Partido)),
    __param(2, (0, typeorm_1.InjectRepository)(candidato_entity_1.Candidato)),
    __param(3, (0, typeorm_1.InjectRepository)(projeto_entity_1.Projeto)),
    __param(4, (0, typeorm_1.InjectRepository)(falta_entity_1.Falta)),
    __param(5, (0, typeorm_1.InjectRepository)(promessa_entity_1.Promessa)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map