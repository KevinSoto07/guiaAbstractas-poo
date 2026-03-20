abstract class Animal{
    nombre:string;

    constructor(nombre:string){
        this.nombre=nombre;
    }

    comer() {
        console.log(this.nombre + "está comiendo");
    }

    abstract hacerSonido(): void;
}

class Perro extends Animal {
    hacerSonido(): void{
        console.log("guau");
    }
}

class Gato extends Animal {
    hacerSonido(): void {
        console.log("miau");
    }
}

const perro = new Perro("Firulais");
perro.comer();
perro.hacerSonido();