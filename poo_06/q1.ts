class Calculadora{
    private _operando1:number
    private _operando2:number

    constructor(operando1:number, operando2:number){
        this._operando1 = operando1
        this._operando2 = operando2
    }


    public soma():number{
        return this._operando1+this._operando2
    }


    public subtr():number{
        return this._operando1 - this._operando2
    }
}


let operacao: Calculadora = new Calculadora(10, 5)

console.log(operacao.soma())
console.log(operacao.subtr())
