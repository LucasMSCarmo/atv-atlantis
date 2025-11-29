import Menu from "../interfaces/menu";

export default class MenuTipoEditarItens implements Menu {
    mostrar(): void {
        console.clear()
        console.log(`****************************`)
        console.log(`| Qual ação deseja realizar? `)
        console.log(`----------------------`)
        console.log(`| 1 - Adicionar`)
        console.log(`| 2 - Remover`)
        console.log(`| 0 - Finalizar edição`)
        console.log(`----------------------`)
    }
}