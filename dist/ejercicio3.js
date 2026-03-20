"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Figura {
}
class Cuadrado extends Figura {
    calcularArea(a) {
        console.log(`Área Cuadrado: ${a * a}`);
    }
    calcularPerimetro(a) {
        console.log(`Perímetro Cuadrado: ${a * 4}`);
    }
}
class Rectangulo extends Figura {
    calcularArea(a, b) {
        console.log(`Área Rectángulo: ${a * b}`);
    }
    calcularPerimetro(a, b) {
        console.log(`Perímetro Rectángulo: ${2 * (a + b)}`);
    }
}
class Circulo extends Figura {
    calcularArea(a) {
        console.log(`Área Círculo: ${(Math.PI * a ** 2)}`);
    }
    calcularPerimetro(a) {
        console.log(`Perímetro Círculo: ${(2 * Math.PI * a)}`);
    }
}
const cuad = new Cuadrado();
const rect = new Rectangulo();
const circ = new Circulo();
cuad.calcularArea(5);
rect.calcularArea(10, 5);
circ.calcularArea(3);
//# sourceMappingURL=ejercicio3.js.map