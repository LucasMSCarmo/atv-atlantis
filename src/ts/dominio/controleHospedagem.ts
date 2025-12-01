import Hospedagem from "../modelos/hospedagem";
import Cliente from "../modelos/cliente";
import Acomodacao from "../modelos/acomodacao";

export default class ControleHospedagem {
    private static instanciaUnica: ControleHospedagem = new ControleHospedagem();
    private hospedagensAtivas: Hospedagem[] = [];

    private constructor() { }

    public static get InstanciaUnica(): ControleHospedagem {
        return ControleHospedagem.instanciaUnica;
    }

    public get HospedagensAtivas(): Hospedagem[] {
        return this.hospedagensAtivas;
    }

    public registrarHospedagem(cliente: Cliente, acomodacao: Acomodacao): Hospedagem | null {
        const jaHospedado = this.hospedagensAtivas.some(h => h.Cliente === cliente);
        
        if (jaHospedado) {
            console.log(`ERRO: O cliente ${cliente.Nome} já possui uma hospedagem ativa.`);
            return null;
        }

        const novaHospedagem = new Hospedagem(cliente, acomodacao);
        this.hospedagensAtivas.push(novaHospedagem);
        return novaHospedagem;
    }
}