import Processo from "../../abstracoes/processo";
import Armazem from "../../dominio/armazem";
import ImpressaorCliente from "../../impressores/impressorCliente";
import Impressor from "../../interfaces/impressor";
import Cliente from "../../modelos/cliente";

export default class ListagemTitularDoDependente extends Processo {
    private clientes: Cliente[]
    private impressor!: Impressor
    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }
    processar(): void {
        console.clear()
        if (this.clientes.length === 0) {
            console.log('Não há clientes cadastrados.')
            return
        }
        console.log('Iniciando a listagem dos dependentes...')
        let dependentes = this.clientes.filter(cliente => !this.titular(cliente))
        dependentes.forEach((dependente, index) => {
            this.impressor = new ImpressaorCliente(dependente)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        })
        let id = this.entrada.receberNumero('Digite o índice do dependente para ver seu titular: ') - 1
        if (id < 0 || id >= dependentes.length) {
            console.log('Índice inválido.')
            return
        }
        let dependenteSelecionado = dependentes[id]
        let titular = this.clientes.find(cliente => cliente === dependenteSelecionado.Titular)
        console.log(`Titular do dependente selecionado:\n`)
        this.impressor = new ImpressaorCliente(titular!)
        console.log(this.impressor.imprimir())
    }
    private titular(cliente: Cliente): boolean {
        let verificacao = false
        if (cliente.Titular == undefined) {
            verificacao = true
        }
        return verificacao
    }
}