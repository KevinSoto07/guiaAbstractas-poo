abstract class Empleado{
    empleado:string;
    horas:number;
    salario:number;
    tipoEmpleado:string;

    constructor(empleado:string,horas:number,tipoEmpleado:string,salario:number){
        this.empleado = empleado;
        this.horas = horas;
        this.tipoEmpleado = tipoEmpleado
        this.salario = salario
    }

    abstract calcularSalario(): void;
}

class empleadoHora extends Empleado{
    calcularSalario(): void {
        if (this.tipoEmpleado = "hora") {
            const cantidadHora = (this.salario * this.horas)
            console.log(`El pago de ${this.empleado} es de $${cantidadHora} el día`);
        }
    }
}

class empleadoFijo extends Empleado{
    calcularSalario(): void {
        if (this.tipoEmpleado = "fijo"){
            const cantidadFijo = (this.salario * 410)
            console.log(`El salario de ${this.empleado} es de $${cantidadFijo}`);
        }
    }
}

class empleadoComision extends Empleado{
    cantidadVentas:number;
    constructor(empleado:string,horas:number,tipoEmpleado:string,salario:number,cantidadVentas:number){
        super(empleado,horas,tipoEmpleado,salario);
        this.cantidadVentas = cantidadVentas;
    }
    calcularSalario(): void {
        if (this.tipoEmpleado = "comision"){
            const cantidadComision = (this.salario * this.cantidadVentas)
            console.log(`El pago por ventas de ${this.empleado} es de $${cantidadComision}`);
        }
    }
}

const fijo = new empleadoFijo("Juan",6,"fijo",410);
const comision = new empleadoComision("Pepe",4,"comision",110,5);
const hora = new empleadoHora("Gustambo",7,"hora",120)
fijo.calcularSalario();
comision.calcularSalario();
hora.calcularSalario();