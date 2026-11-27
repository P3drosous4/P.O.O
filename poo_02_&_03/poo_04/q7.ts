class Equipamento{
    ligado:boolean

    constructor(){
        this.ligado=false
    }

    ligar(): boolean{
         return this.ligado=true
    }

    desligar(): boolean{
        return this.ligado=false
    }

    inverter(): boolean{
        switch (this.ligado){
            case true:
                return false
            case false:
                return true
        }
    }

}


let teste: Equipamento = new Equipamento()

console.log(teste)
teste.ligar
console.log(teste)
teste.desligar
console.log(teste)
teste.inverter
console.log(teste)
