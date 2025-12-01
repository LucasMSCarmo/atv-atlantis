import Processo from "../../abstracoes/processo";
import Cliente from "../../modelos/cliente";
import MenuTipoEditarDocumento from "../../menus/menuTipoEditarItens";
import CadastrarDocumentosCliente from "../cadastrar/cadastrarDocumentosCliente";
import Telefone from "../../modelos/telefone";

export default class TipoEditarDocumento extends Processo {
    private cliente!: Cliente
    protected menu: MenuTipoEditarDocumento

    constructor(cliente: Cliente) {
        super()
        this.cliente = cliente
        this.menu = new MenuTipoEditarDocumento()
    }
    processar(): void {
        this.menu.mostrar()
        this.opcao = this.entrada.receberNumero('Qual a opção desejada?')
        switch (this.opcao) {
            case 1:
                let ddd = this.entrada.receberTexto('Digite o DDD do telefone:')
                let numero = this.entrada.receberTexto('Digite o número do telefone:')
                let telefone = new Telefone(ddd, numero)
                this.cliente.Telefones.push(telefone)
                break
            case 2:
                if (this.cliente.Telefones.length === 0) {
                    console.log('O cliente selecionado não possui telefones.')
                    return
                }
                this.cliente.Telefones.forEach((telefone, index) => {
                    console.log(`Índice: ${index+1}\nDDD: ${telefone.Ddd}\nNúmero: ${telefone.Numero}\n-------------------------`)
                })
                let id = this.entrada.receberNumero('Digite o índice do telefone que deseja editar:') - 1
                if (isNaN(id) || id < 0 || id >= this.cliente.Telefones.length) {
                    console.log('Índice inválido.')
                    return
                }
                let telefoneSelecionado = this.cliente.Telefones[id]
                this.cliente.Telefones = this.cliente.Telefones.filter(doc => doc !== telefoneSelecionado)
                console.log('Telefone removido com sucesso.')
                break
            case 0:
                break
            default:
                console.log('Opção inválida.')
        }
    }
}