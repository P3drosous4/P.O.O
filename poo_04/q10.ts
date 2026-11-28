class Jogador{
    forca: number
    nivel: number
    pontos: number

    constructor(forca:number, nivel: number, pontos: number){
        this.forca = forca
        this.nivel = nivel
        this.pontos =  pontos
    }

    
    calcularAtaque(): number{
        let dano = this.forca * this.nivel
        return dano
    }


    Atacar(jogador: Jogador): void{
        if(this.estaVivo()){
            jogador.pontos = jogador.pontos - this.calcularAtaque()
        }
        else{
            console.log("o Jogador está morto! ")
        }
    }


    estaVivo(): boolean{
        switch(true){
            case this.pontos<0:
                return false
            default:
                return true
        }
    }
}


let jogador1: Jogador = new Jogador(100, 3, 50)
let jogador2: Jogador = new Jogador(100, 3, 50)


jogador1.Atacar(jogador2)

let resultJog2 = jogador2.estaVivo()


console.log(`o jogador2 está vivo? ${resultJog2}`)