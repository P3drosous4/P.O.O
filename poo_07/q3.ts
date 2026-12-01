import prompt from "prompt-sync"

import { Calculadora } from "./q2.js";


class CalculadoraCientifica extends Calculadora{
    constructor(valum:number, valdois:number){
        super(valum, valdois)
    }

    
    exponenciar(){
        return this.operandoum**this.operandodois
    }
}


let expoente = new CalculadoraCientifica(4,6)

console.log("expoente: ", expoente.exponenciar())

