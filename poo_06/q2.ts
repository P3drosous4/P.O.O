class Hora{
    private _hora:number
    private _minuto:number
    private _segundo: number

    constructor(hora:number, minuto:number, segundo:number){
        this._hora = hora
        this._minuto = minuto
        this._segundo = segundo
    }


    get hora():number{
        return this._hora
    }


    get minuto():number{
        return this._minuto
    }


    get segundo():number{
        return this._segundo
    }


    retornarFormato():string{
        return `${this._hora}:${this._minuto}:${this._segundo}`
    }
}


let horario: Hora = new Hora(12,45,54)
console.log("horário: ",horario.retornarFormato())