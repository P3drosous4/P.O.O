class Veiculo{
    placa: string
    ano: number

    constructor(placa:string, ano:number){
        this.placa = placa
        this.ano = ano
    }
}


class Carro extends Veiculo{
    modelo:string

    constructor(ano:number, placa:string, modelo:string){
        super(placa, ano)
        this.modelo = modelo
    }
}


class CarroEletrico extends Carro{
    autonomiaBateria: number


    constructor(ano:number, placa:string, modelo:string, autonomia: number){
        super(ano, placa, modelo)
        this.autonomiaBateria = autonomia
    }
}
