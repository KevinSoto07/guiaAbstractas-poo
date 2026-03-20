"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Transporte {
    constructor(distancia) {
        this.distancia = distancia;
    }
}
class Taxi extends Transporte {
    calcularCosto(costo) {
        let pagoTaxi = costo * this.distancia;
        console.log(`El costo del viaje es $${pagoTaxi}`);
    }
}
class Autobus extends Transporte {
    calcularCosto(costo) {
        let pagoAutobus = costo * this.distancia;
        console.log(`El costo del viaje es $${pagoAutobus}`);
    }
}
class Uber extends Transporte {
    calcularCosto(costo) {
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
//# sourceMappingURL=ejercicio7.js.map