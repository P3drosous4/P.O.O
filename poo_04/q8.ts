class Conta {
    id: number;
    numero: string;
    saldo: number;

    constructor(id: number, numero: string, saldo: number) {
        this.id = id;
        this.numero = numero;
        this.saldo = saldo;
    }

    depositar(valor: number): void {
        this.saldo = this.saldo + valor;
    }

    sacar(valor: number): boolean {
        this.saldo = this.saldo - valor;

        switch(true){
            case this.saldo<=0:
                this.saldo = this.saldo+valor
                return false
            default:
                this.saldo = this.saldo - valor
                return true
        }
    }

    transferir(contaDestino: Conta, valor: number): boolean {
       switch(this.sacar(valor)){

        case false:
            return false
        default:
            this.sacar(valor);
            contaDestino.depositar(valor);
            return true
       }
       
    }
}
