class Cronometro{
    segundos: number

    constructor(){
        this.segundos = 0
    }


    avancar(valor: number): void{
        if(valor>0){
            this.segundos=this.segundos + valor
        }
    }


    zerar():void{
        this.segundos = 0
    }


    emMinutos():number{
        return this.segundos / 60
    }
}


let tempo:Cronometro = new Cronometro()

console.log("tempo: ", tempo.segundos)

tempo.avancar(90)

console.log("tempo: ", tempo.segundos)

tempo.avancar(30)

console.log("tempo: ", tempo.segundos)

console.log("tempo: ", tempo.emMinutos(), "minutos")

tempo.avancar(-20)

console.log("tempo: ", tempo.segundos)

tempo.zerar()

console.log("tempo: ", tempo.segundos)



let tempo1:Cronometro = new Cronometro()

console.log("tempo1: ", tempo1.segundos)

tempo1.avancar(90)

console.log("tempo1: ", tempo1.segundos)

tempo1.avancar(30)

console.log("tempo1: ", tempo1.segundos)

console.log("tempo1: ", tempo1.emMinutos(), "minutos")

tempo1.avancar(-20)

console.log("tempo1: ", tempo1.segundos)

tempo1.zerar()

console.log("tempo1: ", tempo1.segundos)