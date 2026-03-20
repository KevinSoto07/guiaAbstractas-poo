abstract class Figura {
    abstract calcularArea(a:number,b:number): void;
    abstract calcularPerimetro(a:number,b:number): void;
}

class Cuadrado extends Figura {
    calcularArea(a:number) { 
        console.log(`Área Cuadrado: ${a * a}`); 
    }
    calcularPerimetro(a:number) { 
        console.log(`Perímetro Cuadrado: ${a * 4}`); 
    }
}

class Rectangulo extends Figura {
    calcularArea(a:number,b:number) { 
        console.log(`Área Rectángulo: ${a * b}`); 
    }
    calcularPerimetro(a:number,b:number) { 
        console.log(`Perímetro Rectángulo: ${2 * (a + b)}`); 
    }
}

class Circulo extends Figura {
    calcularArea(a:number) { 
        console.log(`Área Círculo: ${(Math.PI * a ** 2)}`); 
    }
    calcularPerimetro(a:number) { 
        console.log(`Perímetro Círculo: ${(2 * Math.PI * a)}`); 
    }
}

const cuad = new Cuadrado();
const rect = new Rectangulo();
const circ = new Circulo();
cuad.calcularArea(5);
rect.calcularArea(10,5);
circ.calcularArea(3);