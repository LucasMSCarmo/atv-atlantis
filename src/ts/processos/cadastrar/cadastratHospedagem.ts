// processos/hospedagem/registrarHospedagem.ts

import Processo from "../../abstracoes/processo";
import Entrada from "../../io/entrada";
import Armazem from "../../dominio/armazem"; // Para buscar clientes
import Cliente from "../../modelos/cliente";
import Acomodacao from "../../modelos/acomodacao";
import Diretor from "../../abstracoes/diretor";

// Importar todos os diretores...
import DiretorCasalSimples from "../../diretores/diretorCasalSimples";
import DiretorFamiliaSimples from "../../diretores/diretorFamiliaSimples";
import DiretorFamiliaMais from "../../diretores/diretorFamiliaMais";
import DiretorFamiliaSuper from "../../diretores/diretorFamiliaSuper";
import DiretorSolteiroSimples from "../../diretores/diretorSolteiroSimples";
import DiretorSolteiroMais from "../../diretores/diretorSolteiroMais";
import ControleHospedagem from "../../dominio/controleHospedagem";
import { NomeAcomodacao } from "../../enumeracoes/NomeAcomodacao";
import Impressor from "../../interfaces/impressor";
import ImpressaorCliente from "../../impressores/impressorCliente";

export default class CadastrarHospedagem extends Processo {
    private clientes: Cliente[];
    private impressor!: Impressor;
    private controleHospedagem: ControleHospedagem;
    
    private diretores = {
        1: DiretorCasalSimples,
        2: DiretorFamiliaSimples,
        3: DiretorFamiliaMais,
        4: DiretorFamiliaSuper,
        5: DiretorSolteiroSimples,
        6: DiretorSolteiroMais,
    };
    
    constructor() {
        super();
        this.clientes = Armazem.InstanciaUnica.Clientes;
        this.controleHospedagem = ControleHospedagem.InstanciaUnica;
    }

    processar(): void {
        console.log('--- Iniciando Check-in de Hóspede ---');
        
        if (this.clientes.length === 0) {
            console.log('Não há clientes cadastrados para realizar um Check-in.');
            return;
        }

        console.log('\nClientes disponíveis (Índice):');
        let titulares = this.clientes.filter(cliente => this.titular(cliente));

        titulares.forEach((titular, index) => {
            this.impressor = new ImpressaorCliente(titular)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        });

        const indiceCliente = this.entrada.receberNumero('Selecione o índice do cliente para Check-in:') - 1;

        if (indiceCliente < 0 || indiceCliente >= titulares.length) {
            console.log('Índice de cliente inválido. Check-in cancelado.');
            return;
        }

        const clienteSelecionado = titulares[indiceCliente];

        console.log('\nOpções de Acomodação:');

        const nomesAcomodacao = Object.keys(NomeAcomodacao).filter(k => isNaN(Number(k)));
        nomesAcomodacao.forEach((key, index) => {
            const nome = (NomeAcomodacao as any)[key];
            console.log(`[ ${index + 1} ] ${nome}`);
        });

        this.opcao = this.entrada.receberNumero('Selecione o índice do tipo de acomodação desejado:');

        if (!this.diretores[this.opcao as keyof typeof this.diretores]) {
            console.log('Opção de acomodação inválida. Check-in cancelado.');
            return;
        }

        const DiretorClasse = this.diretores[this.opcao as keyof typeof this.diretores];
        const diretor: Diretor<Acomodacao> = new DiretorClasse();
        const acomodacao: Acomodacao = diretor.construir();

        const hospedagem = this.controleHospedagem.registrarHospedagem(clienteSelecionado, acomodacao);
        
        if (hospedagem) {
            console.log(`\n✅ Check-in de ${clienteSelecionado.Nome} na acomodação ${acomodacao.NomeAcomodacao} realizado com sucesso!`);
        }

        console.log('--- Fim do Check-in ---');
    }

    private titular(cliente: Cliente): boolean {
        return cliente.Titular === undefined;
    }
}