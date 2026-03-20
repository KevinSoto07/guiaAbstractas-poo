import { log } from "console";

abstract class Transporte{
    distancia:number;
    constructor(distancia:number){
        this.distancia=distancia;
    }
    abstract calcularCosto(a:number): void;
}

class Taxi extends Transporte{
    calcularCosto(costo:number): void {
        let pagoTaxi = costo * this.distancia;
        console.log(`El costo del viaje es $${pagoTaxi}`);
    }
}

class Autobus extends Transporte {
    calcularCosto(costo:number): void {
        let pagoAutobus = costo * this.distancia;
        console.log(`El costo del viaje es $${pagoAutobus}`);
    }
}

class Uber extends Transporte {
    calcularCosto(costo:number): void {
        let pagoUber = costo * this.distancia;
        console.log(`El costo del viaje es $${pagoUber}`);
    }
}

const taxi = new Taxi(10);
const autobus = new Autobus(20);
const uber = new Uber(15);
taxi.calcularCosto(5);
autobus.calcularCosto(3);
uber.calcularCosto(4);