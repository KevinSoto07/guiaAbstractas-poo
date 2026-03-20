"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehiculo {
    constructor(tipoVehiculo) {
        this.tipoVehiculo = tipoVehiculo;
    }
    tipo() {
        console.log(this.tipoVehiculo + " está avanzando");
    }
}
class Carro extends Vehiculo {
    mover() {
        console.log("El carro avanza 50 metros a 120km/h");
    }
}
class Bicicleta extends Vehiculo {
    mover() {
        console.log("La bicicleta recorre el parque a 15 kmh/h");
    }
}
class Motocicleta extends Vehiculo {
    mover() {
        console.log("La moto corre por la carretera a 100 kmh/h");
    }
}
const tipo1 = new Carro("Toyota");
const tipo2 = new Bicicleta("bmx");
const tipo3 = new Motocicleta("Ninja");
tipo1.mover();
tipo1.tipo();
tipo2.mover();
tipo2.tipo();
tipo3.mover();
tipo3.tipo();
//# sourceMappingURL=ejercicio2.js.map