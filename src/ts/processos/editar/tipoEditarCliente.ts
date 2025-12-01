import Processo from "../../abstracoes/processo";
import MenuTipoEditarCliente from "../../menus/menuTipoEditarCliente";
import TipoEditarTitular from "./tipoEditarTitular";
import TipoEditarDependente from "./tipoEditarDependente";

export default class TipoEditarCliente extends Processo {
    protected menu: MenuTipoEditarCliente

    constructor() {
        super()
        this.menu = new MenuTipoEditarCliente()
    }
    processar(): void {
        this.menu.mostrar()
        this.opcao = this.entrada.receberNumero('Qual o tipo do cliente para edição?')
        switch (this.opcao) {
            case 1:
                this.processo = new TipoEditarTitular()
                this.processo.processar()
                break
            case 2:
                this.processo = new TipoEditarDependente()
                this.processo.processar()
                break
            default:
                console.log('Opção inválida.')
                break
        }
    }
}