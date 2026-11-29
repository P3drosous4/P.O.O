class RegistroTemperaturas{
    temperatura: number []
    limiteAlerta: number


    constructor(){
        this.temperatura=[]
        this.limiteAlerta=30
    }


    adicionar(temperatura:number):void{
        this.temperatura.push(temperatura)
    }


    alterarLimite(limite:number){
        this.limiteAlerta = limite
    }


    listar():string{
        let acumulador = ""
        this.temperatura.forEach((temp, index)=> {
            if(this.temperatura.length===index+1){
                 acumulador += `Dia ${index+1}: ${temp} °C`
            }
            acumulador += `Dia ${index+1}: ${temp} °C\n`
        })


        return acumulador
    }


    acimaDoLimite():number[]{
        let limiteSuperior = this.temperatura.filter((num) => num>this.limiteAlerta)

        return limiteSuperior
    }


    converterParaFahrenheit(): number[]{
        let fahrenheit = this.temperatura.map((celcius)=>{
            return celcius * 1.8 + 32
        })

        return fahrenheit
    }


    calcularMedia(): number{
        let soma = this.temperatura.reduce((acumulador, atual)=>{
            return acumulador + atual
        },0) 


        switch(soma){
            case 0 :
                return 0

            default:
                return soma/this.temperatura.length
        }
    }
}



let registro: RegistroTemperaturas = new RegistroTemperaturas()

registro.adicionar(28)
registro.adicionar(31)
registro.adicionar(29)
registro.adicionar(35)
registro.adicionar(32)
registro.adicionar(27)
registro.adicionar(30)


console.log(`média prox: ${registro.calcularMedia().toFixed(2)}
alertas: ${registro.acimaDoLimite()}
conversao de °C = ${registro.converterParaFahrenheit()} F`)


registro.alterarLimite(32)


console.log(`média prox: ${registro.calcularMedia().toFixed(2)}
alertas: ${registro.acimaDoLimite()}
conversao de °C = ${registro.converterParaFahrenheit()} F`)


console.log(registro.listar())



let registrotwo: RegistroTemperaturas = new RegistroTemperaturas()


console.log(registrotwo.listar())


