import Processo from "../../abstracoes/processo";
import Armazem from "../../dominio/armazem";
import Cliente from "../../modelos/cliente";
import ImpressoraCliente from "../../impressores/impressorCliente";
import Impressor from "../../interfaces/impressor";
import MenuTipoEditarDependente from "../../menus/menuTipoEditarDependente";
import TipoEditarDocumento from "./tipoEditarDocumento";

export default class TipoEditarDependente extends Processo {
    private cliente: Cliente[]
    private impressor!: Impressor
    protected menu: MenuTipoEditarDependente

    constructor() {
        super()
        this.cliente = Armazem.InstanciaUnica.Clientes
        this.menu = new MenuTipoEditarDependente()
    }
    processar(): void {
        if (this.cliente.length === 0) {
            console.log('Não há clientes cadastrados.')
            return
        }
        console.log('Iniciando o processo de edição de um cliente...')
        let titulares = this.cliente.filter(c => this.titular(c))
        titulares.forEach((cliente, index) => {
            this.impressor = new ImpressoraCliente(cliente)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        })
        let id = this.entrada.receberNumero('Digite o índice do cliente que deseja editar:') - 1
        let titularSelecionado = titulares[id]
        if (titularSelecionado.Dependentes.length === 0) {
            console.log('O cliente selecionado não possui dependentes.')
            return
        }
        console.clear()
        console.log('Dependentes do titular selecionado:')
        titularSelecionado.Dependentes.forEach((dependente, index) => {
            this.impressor = new ImpressoraCliente(dependente)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        })
        let idDependente = this.entrada.receberNumero('Digite o índice do dependente que deseja editar:') - 1
        let dependenteSelecionado = titularSelecionado.Dependentes[idDependente]
        if (isNaN(idDependente) || idDependente < 0 || idDependente >= titularSelecionado.Dependentes.length) {
            console.log('Índice inválido.')
            return
        }
        let clienteSelecionado = this.cliente.find(c => c === dependenteSelecionado)!

        while (true) {
            this.menu.mostrar()
            this.opcao = this.entrada.receberNumero('Qual a opção desejada?')
            switch (this.opcao) {
                case 1:
                    clienteSelecionado.Nome = this.entrada.receberTexto('Qual o novo nome?')
                    break
                case 2:
                    clienteSelecionado.NomeSocial = this.entrada.receberTexto('Qual o novo nome social?')
                    break
                case 3:
                    clienteSelecionado.DataNascimento = this.entrada.receberData('Qual a nova data de nascimento?')
                    break
                case 4:
                    this.processo = new TipoEditarDocumento(clienteSelecionado)
                    this.processo.processar()
                    break
                case 0:
                    break
                default:
                    console.log('Opção inválida.')
            }
            if (this.opcao === 0) break
        }
        console.log('Finalizando o processo de edição do cliente...')

    }

    private titular(cliente: Cliente): boolean {
        let verificacao = false
        if (cliente.Titular == undefined) {
            verificacao = true
        }
        return verificacao
    }
}