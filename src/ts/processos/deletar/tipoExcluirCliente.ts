import Processo from "../../abstracoes/processo";
import Armazem from "../../dominio/armazem";
import Cliente from "../../modelos/cliente";
import ImpressoraCliente from "../../impressores/impressorCliente";
import Impressor from "../../interfaces/impressor";

export default class TipoExcluirCliente extends Processo {
    private clientes: Cliente[]
    private impressor!: Impressor
    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }
    processar(): void {
        console.log('Iniciando o processo de exclusão de um cliente...')
        if (this.clientes.length === 0) {
            console.log('Não há clientes cadastrados.')
            return
        }

        this.clientes.forEach((cliente, index) => {
            this.impressor = new ImpressoraCliente(cliente)
            console.log(`Índice: ${index + 1}\n${this.impressor.imprimir()}\n-------------------------`)
        })

        const id = this.entrada.receberNumero('Digite o índice do cliente que deseja excluir:') - 1
        if (isNaN(id) || id < 0 || id >= this.clientes.length) {
            console.log('Índice inválido.')
            return
        }

        const clienteSelecionado = this.clientes[id]

        if (this.titular(clienteSelecionado)) {
            if (clienteSelecionado.Dependentes.length > 0) {
                console.log('O cliente titular possui dependentes. Todos os dependentes serão excluídos junto com o titular.')
            }
            clienteSelecionado.Dependentes.forEach(dep => {
                const idxDepNoArmazem = this.clientes.indexOf(dep)
                if (idxDepNoArmazem > -1) this.clientes.splice(idxDepNoArmazem, 1)
            })
            clienteSelecionado.Dependentes.splice(0, clienteSelecionado.Dependentes.length)
        } else if (clienteSelecionado.Titular) {
            const titular = clienteSelecionado.Titular
            const idxDep = titular.Dependentes.indexOf(clienteSelecionado)
            if (idxDep > -1) titular.Dependentes.splice(idxDep, 1)
        }

        const indexCliente = this.clientes.indexOf(clienteSelecionado)
        if (indexCliente > -1) {
            this.clientes.splice(indexCliente, 1)
            console.log('Cliente excluído com sucesso.')
        } else {
            console.log('Não foi possível localizar o cliente para exclusão.')
        }
    }

    private titular(cliente: Cliente): boolean {
        return cliente.Titular == undefined
    }
}