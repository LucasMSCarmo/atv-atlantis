import Impressor from "../interfaces/impressor";
import Telefone from "../modelos/telefone";

export default class ImpressorTelefones implements Impressor {
    private telefones: Telefone[]
    constructor(telefones: Telefone[]) {
        this.telefones = telefones
    }
    imprimir(): string {
        let impressao = ''
        this.telefones.forEach(telefone => {
            impressao += `| Telefone:\n`
            impressao += `| DDD: ${telefone.Ddd}\n`
            impressao += `| Número: ${telefone.Numero}`
        })
        return impressao
    }
}