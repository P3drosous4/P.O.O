export class Calculadora{
    private _operandoum: number
    private _operandodois: number


    constructor(valorum:number, valordois: number){
        this._operandoum = valorum
        this._operandodois = valordois
    }

    get operandoum():number{
        return this._operandoum
    }


    get operandodois():number{
        return this._operandodois
    }

    soma(){
         return this._operandodois+this._operandodois
    }
}


let teste= new Calculadora(4, 6)
console.log("soma: ", teste.soma())

