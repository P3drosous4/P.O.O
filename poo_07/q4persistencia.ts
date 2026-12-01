import { Banco, Conta, Contapoupanca, ContaImposto } from "./q4.js";

import * as fs from 'fs'


export class Persistencia extends Banco{


    salvar(){
        let acul = ''

        for (let contas of this._contas ){
            switch (true){

                case contas instanceof Contapoupanca:
                    acul+=`CP; ${contas.numero}; ${contas.saldo}; ${contas.taxaJuros}, ${contas.id}, ${contas.cliente?.nome}\n`
                    break
                case contas instanceof ContaImposto:
                    acul+=`CI; ${contas.numero}; ${contas.saldo}; ${contas.taxaimposto}; ${contas.id}; ${contas.cliente?.nome}\n`
                    break
                case contas instanceof Conta:
                    acul += `C; ${contas.numero}; ${contas.saldo}; ${contas.id}; ${contas.cliente?.nome}\n`
                    break
               
            }
        }


        fs.writeFileSync("conta.txt", acul)
    }
}