// modelos/hospedagem.ts

import Cliente from "./cliente";
import Acomodacao from "./acomodacao";

export default class Hospedagem {
    private cliente: Cliente;
    private acomodacao: Acomodacao;
    private dataCheckIn: Date;
    private dataCheckOut: Date | null = null; 

    constructor(cliente: Cliente, acomodacao: Acomodacao) {
        this.cliente = cliente;
        this.acomodacao = acomodacao;
        this.dataCheckIn = new Date();
    }

    public get Cliente() { return this.cliente; }
    public get Acomodacao() { return this.acomodacao; }
    public get DataCheckIn() { return this.dataCheckIn; }
    public get DataCheckOut() { return this.dataCheckOut; }

    public realizarCheckOut(data?: Date) {
        this.dataCheckOut = data || new Date();
    }
}