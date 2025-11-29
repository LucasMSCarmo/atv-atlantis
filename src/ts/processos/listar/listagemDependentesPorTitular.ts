import Processo from "../../abstracoes/processo";
import Armazem from "../../dominio/armazem";
import ImpressaorCliente from "../../impressores/impressorCliente";
import Impressor from "../../interfaces/impressor";
import Cliente from "../../modelos/cliente";

export default class ListagemDependentesPorTitular extends Processo {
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
        console.log('Iniciando a listagem dos titulares...')
        let titulares = this.clientes.filter(cliente => this.titular(cliente))
        titulares.forEach((titular, index) => {
            this.impressor = new ImpressaorCliente(titular)
            console.log(`Índice: ${index+1}\n${this.impressor.imprimir()}\n-------------------------`)
        })
        let id = this.entrada.receberNumero('Digite o índice do titular para ver seus dependentes:') - 1
        if (isNaN(id) || id < 0 || id >= titulares.length) {
            console.log('Índice inválido.')
            return
        }
        let dependentes = titulares[id].Dependentes

        console.clear()
        console.log('Listando os dependentes do titular selecionado...')
        if (dependentes.length === 0) {
            console.log('O titular selecionado não possui dependentes cadastrados.')
            return
        }
        dependentes.forEach(dependente => {
            this.impressor = new ImpressaorCliente(dependente)
            console.log(this.impressor.imprimir())
        })
    }
    private titular(cliente: Cliente): boolean {
        let verificacao = false
        if (cliente.Titular == undefined) {
            verificacao = true
        }
        return verificacao
    }
}