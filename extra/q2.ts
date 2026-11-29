class Estacionamento{
    placa:string
    hora:number


    constructor(placa:string){
        this.placa = placa
        this.hora = 0
    }


    registrarPermanencia(horas: number): void{
        if(horas>=0){
            this.hora = horas
        }
    }


    calcularHorasCobradas():number{
        if (this.hora<=0){
            return 0
        }

        else{
            return Math.ceil(this.hora)
        }
    }


    calcularValor(): number{

        let valor:number

        switch(true){
            case this.calcularHorasCobradas()===0: valor = 0 ;break

            case this.calcularHorasCobradas()===1: valor = 8; break

            case this.calcularHorasCobradas()>1: 
                valor = 8 + ((this.calcularHorasCobradas()-1)*5)
                break
        }

        return valor!
    }


    emitirTicket(): string{

        let informacoes =`Placa:  ${this.placa}
        Horas cobradas: ${this.calcularHorasCobradas()}
        Valor: ${this.calcularValor()}`


        return informacoes
    }
}


let carro1: Estacionamento = new Estacionamento("ODZ-1132")

carro1.registrarPermanencia(0)

console.log("valores: ", carro1.calcularValor())

carro1.registrarPermanencia(1)

console.log("valores: ", carro1.calcularValor())

carro1.registrarPermanencia(1.2)

console.log("valores: ", carro1.calcularValor())

carro1.registrarPermanencia(3.5)

console.log("valores: ", carro1.calcularValor())

carro1.registrarPermanencia(-2)

console.log("valores: ", carro1.calcularValor())