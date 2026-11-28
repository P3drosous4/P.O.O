class Equipamento{
    ligado: boolean
    

    constructor(){
        this.ligado=false
    }

    ligar(){
        return this.ligado=true
    }

    desligado(){
        return this.ligado = false
    }

    inverter(){
        switch(this.ligado){
            case true:
                return this.desligado() 

            case false:
                return this.ligar()

        }
    }

    estaLigado(){
        console.log(`O equipamento está ligado>>> ${this.ligado}`)
    }
}


let teste: Equipamento = new Equipamento()

console.log(teste)
teste.ligar()
console.log(teste)
teste.desligado()
console.log(teste)
teste.inverter()
console.log(teste)
teste.estaLigado()
