class ColecaoNumeros{
    numeros : number[]


    constructor(){
        this.numeros = []
    }


    adicionar(numero:number):void{
        this.numeros.push(numero)
    }


    limpar():void{
        this.numeros = []
    }


    quantidade():number{
        return this.numeros.length
    }


    somar():number{
        let soma = 0

        for(let num of this.numeros){
            soma+=num
        }

        return soma
    }


    calcularMedia():number{
        if(this.numeros.length>0){
            return this.somar()/this.quantidade()
        } 
        else{
            return 0
        }
    }


    maior():number|undefined{
        let maior = this.numeros[0]


        switch(this.numeros.length){
            case 0 : return undefined

            default:
                for (let [i, c] of this.numeros.entries()){
            if (i===0){
                maior = c
            }
            else{
                if(c>maior){
                    maior = c
                }
            }
        }

        return maior
        }
        
    }


    menor():number|undefined{
        let menor = this.numeros[0]


        switch(this.numeros){
            case []: return undefined

            default:
                for (let [c,i] of this.numeros.entries()){
            if (i===0){
                menor = c
            }
            else{
                if(c<menor){
                    menor = c
                }
            }
        }

        return menor
        }
        
    }
}


let numeros: ColecaoNumeros = new ColecaoNumeros()

numeros.adicionar(10)
numeros.adicionar(20)
numeros.adicionar(30)

console.log(`Quantidade: ${numeros.quantidade()}
Soma: ${numeros.somar()}
Média: ${numeros.calcularMedia().toFixed(2)}
Maior: ${numeros.maior()}
Menor: ${numeros.menor()}`
)


console.log()

numeros.limpar()

numeros.adicionar(-8)
numeros.adicionar(-3)
numeros.adicionar(-12)


console.log(`Quantidade: ${numeros.quantidade()}
Soma: ${numeros.somar()}
Média: ${numeros.calcularMedia().toFixed(2)}
Maior: ${numeros.maior()}
Menor: ${numeros.menor()}`
)

console.log()

numeros.limpar()

console.log(`Quantidade: ${numeros.quantidade()}
Soma: ${numeros.somar()}
Média: ${numeros.calcularMedia().toFixed(2)}
Maior: ${numeros.maior()}
Menor: ${numeros.menor()}`
)
