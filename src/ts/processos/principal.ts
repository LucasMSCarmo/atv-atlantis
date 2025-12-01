// Principal.ts (Adaptado)

import Processo from "../abstracoes/processo"
import MenuPrincipal from "../menus/menuPricipal"
import TipoCadastroCliente from "./cadastrar/tipoCadastroCliente"
import TipoListagemClientes from "./listar/tipoListagemClientes"
import TipoEditarCliente from "./editar/tipoEditarCliente"
import TipoExcluirCliente from "./deletar/tipoExcluirCliente"
import CadastrarHospedagem from "./cadastrar/cadastratHospedagem"
import ListarHospedagensAtivas from "./listar/listagemHospedagens"

export default class Principal extends Processo {
    constructor() {
        super()
        this.execucao = true
        this.menu = new MenuPrincipal()
    }
    processar(): void {
        this.menu.mostrar()
        this.opcao = this.entrada.receberNumero('Qual opção desejada?')
        switch (this.opcao) {
            case 1:
                this.processo = new TipoCadastroCliente()
                this.processo.processar()
                break
            case 2:
                this.processo = new TipoEditarCliente()
                this.processo.processar()
                break
            case 3:
                this.processo = new TipoListagemClientes()
                this.processo.processar()
                break
            case 4:
                this.processo = new TipoExcluirCliente()
                this.processo.processar()
                break
            case 5:
                this.processo = new CadastrarHospedagem()
                this.processo.processar()
                break
            case 6:
                this.processo = new ListarHospedagensAtivas()
                this.processo.processar()
                break
            case 0:
                this.execucao = false
                console.log('Até logo!')
                console.clear()
                break
            default:
                console.log('Opção não entendida :(')
        }
    }
}