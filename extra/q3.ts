class Impressora{
    paginas:number
    colorida:boolean
    totalPaginasImpressas:number
    valorTotalImpresso:number


    constructor(){
        this.colorida = false
        this.paginas = 0
        this.totalPaginasImpressas = 0
        this.valorTotalImpresso = 0
    }


    inicializarPedido(paginas: number, colorida: boolean): void{
        if(paginas>=0 && Number.isInteger(paginas)){
            this.paginas = paginas
            this.colorida = colorida
        }
        else{
            console.log("erro nos argumentos")
        }
    }


    calcularvalor():number{
        switch(this.colorida){
            case true: 
                return this.paginas*0.8
            case false:
                return this.paginas*0.25
        }
    }



    imprimir():void {
        this.totalPaginasImpressas +=this.paginas
        this.valorTotalImpresso+=this.calcularvalor()
    }
}


let apostilha: Impressora = new Impressora()


apostilha.inicializarPedido(10, false)

apostilha.imprimir()

apostilha.inicializarPedido(10, true)

apostilha.imprimir()




console.log(`Páginas: ${apostilha.totalPaginasImpressas}
Valor total: ${apostilha.valorTotalImpresso}`)


console.log(`total: ${apostilha.calcularvalor()}`)


let apostilha_pt2: Impressora = new Impressora()

console.log(`totalizadores      |   total paginas: ${apostilha_pt2.totalPaginasImpressas}       total valor: ${apostilha_pt2.valorTotalImpresso}`)



