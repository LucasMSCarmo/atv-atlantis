import Processo from "../../abstracoes/processo";
import ControleHospedagem from "../../dominio/controleHospedagem";
import Impressor from "../../interfaces/impressor";
import ImpressorHospedagem from "../../impressores/impressorHospedagem";

export default class ListarHospedagens extends Processo {
    private controleHospedagem: ControleHospedagem;

    constructor() {
        super();
        this.controleHospedagem = ControleHospedagem.InstanciaUnica;
    }

    processar(): void {
        const estadiasAtivas = this.controleHospedagem.HospedagensAtivas;

        if (estadiasAtivas.length === 0) {
            console.log('Nenhuma hospedagem ativa no momento.');
            return;
        }

        console.log('--- Listagem de Hospedagens Ativas ---');
        let contador = 1;

        estadiasAtivas.forEach(hospedagem => {
            const impressor: Impressor = new ImpressorHospedagem(hospedagem);
            console.log(`\n[ ${contador++} ]`);
            console.log(impressor.imprimir());
        });

        console.log('--- Fim da Listagem ---');
    }
}