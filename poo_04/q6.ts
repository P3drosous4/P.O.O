class Triangulo{
    lado1:number
    lado2:number
    lado3:number




    constructor(lado1:number, lado2:number, lado3:number){
        this.lado1 = lado1
        this.lado2 = lado2
        this.lado3 = lado3
    }




    existenciaTri(){
        if(this.lado2-this.lado3<this.lado1 ||this.lado2+this.lado3>this.lado1){
            return true
        }


        return false
    }


    ehEquilatero(){
        if(this.existenciaTri()){
            if(this.lado1===this.lado2 && this.lado2===this.lado3){
                return true
            }
            else{
                return false
            }
        }


        else{
            return
        }
   
    }
    ehIsosceles(){
        if(this.existenciaTri()){
            if(this.lado1===this.lado2 || this.lado2===this.lado3||this.lado1===this.lado3){
                return true
            }
            else{
                return false
            }
        }


        else{
            return
        }
   
    }
    ehEscaleno(){
        if(this.existenciaTri()){
            if(this.lado1!==this.lado2 && this.lado2!==this.lado3){
                return true
            }
            else{
                return false
            }
        }
        else{
            return
        }
   
    }
}




let trianguloEscaleno: Triangulo = new Triangulo(4,5,7)
let trianguloIsosceles: Triangulo = new Triangulo(2,2,5)
let trianguloEquilatero: Triangulo = new Triangulo(4,4,4)
