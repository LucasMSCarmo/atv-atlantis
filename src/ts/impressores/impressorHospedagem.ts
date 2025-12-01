import Impressor from "../interfaces/impressor";
import Hospedagem from "../modelos/hospedagem";

export default class ImpressorHospedagem implements Impressor {
    private hospedagem: Hospedagem;

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem;
    }

    imprimir(): string {
        const cliente = this.hospedagem.Cliente;
        const acomodacao = this.hospedagem.Acomodacao;
        
        let impressao = `\n🏨 Detalhes da Hospedagem\n`;
        impressao += `----------------------------------------\n`;
        impressao += `| Hóspede: ${cliente.Nome} (${cliente.NomeSocial})\n`;
        
        if (cliente.Documentos.length > 0) {
            const doc = cliente.Documentos[0];
            impressao += `| Documento Principal: ${doc.Tipo} - ${doc.Numero}\n`;
        }
        
        impressao += `| Data Check-in: ${this.hospedagem.DataCheckIn.toLocaleDateString()} ${this.hospedagem.DataCheckIn.toLocaleTimeString()}\n`;
        impressao += `----------------------------------------\n`;
        impressao += `| Acomodação: ${acomodacao.NomeAcomodacao}\n`;
        impressao += `| Camas Solteiro: ${acomodacao.CamaSolteiro} | Camas Casal: ${acomodacao.CamaCasal}\n`;
        impressao += `| Suítes: ${acomodacao.Suite} | Garagem: ${acomodacao.Garagem}\n`;
        impressao += `| Climatização: ${acomodacao.Climatizacao ? 'Sim' : 'Não'}\n`;
        impressao += `----------------------------------------`;

        return impressao;
    }
}