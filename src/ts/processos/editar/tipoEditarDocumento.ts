import Processo from "../../abstracoes/processo";
import Cliente from "../../modelos/cliente";
import MenuTipoEditarItens from "../../menus/menuTipoEditarItens";
import CadastrarDocumentosCliente from "../cadastrar/cadastrarDocumentosCliente";

export default class TipoEditarDocumento extends Processo {
    private cliente!: Cliente
    protected menu: MenuTipoEditarItens


    constructor(cliente: Cliente) {
        super()
        this.cliente = cliente
        this.menu = new MenuTipoEditarItens()
    }
    processar(): void {
        this.menu.mostrar()
        this.opcao = this.entrada.receberNumero('Qual a opção desejada?')
        switch (this.opcao) {
            case 1:
                this.processo = new CadastrarDocumentosCliente(this.cliente)
                this.processo.processar()
                break
            case 2:
                if (this.cliente.Documentos.length === 0) {
                    console.log('O cliente selecionado não possui documentos.')
                    return
                }
                this.cliente.Documentos.forEach((documento, index) => {
                    console.log(`Índice: ${index+1}\nTipo: ${documento.Tipo}\nNúmero: ${documento.Numero}\n-------------------------`)
                })
                let id = this.entrada.receberNumero('Digite o índice do documento que deseja editar:') - 1
                if (isNaN(id) || id < 0 || id >= this.cliente.Documentos.length) {
                    console.log('Índice inválido.')
                    return
                }
                let documentoSelecionado = this.cliente.Documentos[id]
                this.cliente.Documentos = this.cliente.Documentos.filter(doc => doc !== documentoSelecionado)
                console.log('Documento removido com sucesso.')
                break
            case 0:
                break
            default:
                console.log('Opção inválida.')
        }
    }
}