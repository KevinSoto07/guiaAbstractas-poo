"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
    mostrarInformacion() {
        console.log(`El producto ${this.nombre} tiene un precio de $${this.precio}`);
    }
}
class Electronicos extends Producto {
    calcularPrecioFinal() {
        const precioFinal = this.precio - (this.precio * 0.20);
        console.log(`El precio final de ${this.nombre} es $${precioFinal}`);
    }
}
class Ropa extends Producto {
    calcularPrecioFinal() {
        const precioFinal = this.precio - (this.precio * 0.15);
        console.log(`El precio final de ${this.nombre} es $${precioFinal}`);
    }
}
class Alimentos extends Producto {
    calcularPrecioFinal() {
        const precioFinal = this.precio - (this.precio * 0.10);
        console.log(`El precio final de ${this.nombre} es $${precioFinal}`);
    }
}
const producto1 = new Electronicos("Laptop", 1000);
const producto2 = new Ropa("Camisa", 50);
const producto3 = new Alimentos("Pan", 5);
producto1.mostrarInformacion();
producto1.calcularPrecioFinal();
producto2.mostrarInformacion();
producto2.calcularPrecioFinal();
producto3.mostrarInformacion();
producto3.calcularPrecioFinal();
//# sourceMappingURL=ejercicio8.js.map