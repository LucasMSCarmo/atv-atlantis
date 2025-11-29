import Processo from "../../abstracoes/processo";
import Armazem from "../../dominio/armazem";
import ImpressaorCliente from "../../impressores/impressorCliente";
import Cliente from "../../modelos/cliente";
import Endereco from "../../modelos/endereco";
import Telefone from "../../modelos/telefone";
import CadastrarDocumentosCliente from "./cadastrarDocumentosCliente";

export default class CadastroClienteDependente extends Processo {
    private clientes: Cliente[]
    private impressor!: ImpressaorCliente

    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }

    processar(): void {
        console.log('Iniciando o cadastro de um novo dependente...')
        if (this.clientes.length === 0) {
            console.log('Não há clientes titulares cadastrados. Por favor, cadastre um cliente titular antes de adicionar dependentes.')
            return
        }

        let titulares = this.clientes.filter(cliente => this.titular(cliente));

        titulares.forEach((titular, index) => {
            this.impressor = new ImpressaorCliente(titular)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        });
        let id = this.entrada.receberNumero('Digite o índice do cliente titular para o qual deseja cadastrar um dependente: ') - 1;
        if (isNaN(id) || id < 0 || id >= titulares.length) {
            console.log('Índice inválido.');
            return;
        }
        let titular = titulares[id];

        let nome = this.entrada.receberTexto('Qual o nome do novo dependente?')
        let nomeSocial = this.entrada.receberTexto('Qual o nome social do novo dependente?')
        let dataNascimento = this.entrada.receberData('Qual a data de nascimento?')

        let dependente = new Cliente(nome, nomeSocial, dataNascimento)

        this.processo = new CadastrarDocumentosCliente(dependente)
        this.processo.processar()

        // Compartilhar para sincronizar automaticamente:
        dependente.Endereco = titular.Endereco
        dependente.Telefones = titular.Telefones
        dependente.Titular = titular

        titular.Dependentes.push(dependente)
        this.clientes.push(dependente)

        console.log('Finalizando o cadastro do dependente...')
    }

    private titular(cliente: Cliente): boolean {
        let verificacao = false
        if (cliente.Titular == undefined) {
            verificacao = true
        }
        return verificacao
    }
}