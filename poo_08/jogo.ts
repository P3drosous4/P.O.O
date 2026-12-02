class Jogador{
    private _id:number
    private _nome:string
    private _vida: number
    private _forcaAtaque:number


    constructor(id:number, nome:string, vida:number, forcaAtaque:number){
        if(forcaAtaque<0 || vida<0 || vida>100){
            throw new Error("força de ataque o vida inválidos !")
        }
        this._forcaAtaque = forcaAtaque
        this._vida = vida
        this._id = id
        this._nome = nome
    }


    get id():number{
        return this._id
    }


    get nome():string{
        return this._nome
    }


    get vida():number{
        return this._vida
    }


    get ForcaAtaque():number{
        return this._forcaAtaque
    }


    set nome(novonome:string){
        this._nome = novonome
    }


    receberDano(valor:number):void{
        if(this.estaVivo()){
             this._vida -=valor
        }
    }


    atacar(adversario:Jogador):void{
        adversario.receberDano(this._forcaAtaque)
    }

    
    estaVivo():boolean{
        if(this._vida<=0){
            return false
        }

        return true
    }


    recuperarVida(valor:number): void{
        if(this._vida>0 && this._vida<100 && this.vida+valor<100){
            this._vida+=valor
        }

        else{
            console.log("Is not Possible recovery your life !")
        }
    }
}


class Guerreiro extends Jogador{
    private _bonusAtaque:number

    constructor(id:number, nome:string, vida:number, forcaAtaque:number, bonusAtaque:number){
        if(bonusAtaque<0){
            throw new Error("The Atack bonus isn't lower tha or equal to zero !")
        }

        super(id,nome,vida,forcaAtaque)
        this._bonusAtaque = bonusAtaque
    }


    get bonusAtaque():number{
        return this._bonusAtaque
    }

    
    set bonusAtaque(valor:number){
        if(valor>0){
            this._bonusAtaque=valor
        }
    }


    override atacar(adversario:Jogador): void{
        super.atacar(adversario)
        adversario.receberDano(this._bonusAtaque)
    }  
}


class Mago extends Jogador{
    private _mana:number

    constructor(id:number, nome:string, vida:number, forcaAtaque:number, mana:number){

        if(mana<0 || mana>100){
            throw new Error("Mana deve estar entre o e 100 !")
        }
    
        super(id,nome,vida,forcaAtaque)
        this._mana = mana
    }

    get mana():number{
        return this._mana
    }


    override atacar(adversario:Jogador){
        switch(true){
            case this._mana>=10:
                super.atacar(adversario)
                adversario.receberDano(this.ForcaAtaque*2)
                this._mana-=10
            default:
                super.atacar(adversario)
        }
    }


    recuperarMana(valor:number):void{

        if(this._mana>0 && this._mana<100){
            let aumento = 100 - this._mana

            this._mana+=aumento
        }
    }
}


class Jogo{
    private _jogador:Jogador[] = []


    incluir(jogador:Jogador):boolean{
        let consulta = this.consultar(jogador.id)

        if(!consulta){
            this._jogador.push(jogador)
            return true
        }

        else{
            return false
        }
    }


    consultar(id:number): Jogador|null{
        let jgEncontrado:Jogador
        for(let jogador of this._jogador){

            if(jogador.id===id){
                jgEncontrado=jogador
                return  jgEncontrado
            }
        }

        return null
    }



    excluir(id:number):boolean{
        let jgEncontrado = this.consultar(id)

        if(jgEncontrado){
           this._jogador = this._jogador.filter(jogador=>jogador.id!==id)
            return true
        }
        return false
    }


    batalhar(idAtacante:number, idAdversario:number):void{
        let jogadorAtacante = this.consultar(idAtacante)

        let JogadorAdversario = this.consultar(idAdversario)
        if(jogadorAtacante && JogadorAdversario){
            jogadorAtacante?.atacar(JogadorAdversario)
        }
        else{
            console.log("Os jogadores não foram encontrados !")
        }
    }


    contarJogadoresVivos(): number{

        let vivos:number =0

        for(let j of this._jogador){
            if (j.estaVivo()){
                vivos++
            }
        }

        return vivos
    }


    listarJogadoresVivos(): Jogador[]{

        let jogVivos = this._jogador.filter(jogador=>jogador.estaVivo())

        return jogVivos
    }


    recuperarMana(id: number, valor: number): void{
        let jogador = this.consultar(id)

        if(jogador instanceof Mago){
            jogador.recuperarMana(valor)
        }
    }


    consultarMaisForte(): Jogador | null{
        let forte = this._jogador[0]
        if(this._jogador.length>0){
            for (let j of this._jogador){
                if(j.ForcaAtaque> forte.ForcaAtaque){
                    forte = j
                }
            }

            return forte
        }

        else{
            return null
        }
    }

}