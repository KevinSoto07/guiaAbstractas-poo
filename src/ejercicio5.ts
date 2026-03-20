abstract class Pago{
    total:string;
    constructor(total:string){
        this.total=total;
    }
    abstract procesarPago(a:string): void;
}

class pagoEfectivo extends Pago{
    procesarPago(efectivo:string): void {
        const cantidadEfectivo = parseFloat(efectivo)-parseFloat(this.total);
        console.log(`El usuario ha pagado $${cantidadEfectivo} en efectivo`);
    }
}

class pagoTarjeta extends Pago{
    procesarPago(saldo:string): void {
        if(saldo >= this.total){
            const cantidadTarjeta = parseFloat(saldo)-parseFloat(this.total);
            console.log(`El usuario ha pagado $${cantidadTarjeta} con tarjeta de crédito`);
        }
    }
}

class pagoTransferencia extends Pago{
    procesarPago(transferencia:string): void {
        const cantidadTransferencia = parseFloat(transferencia)-parseFloat(this.total);
        console.log(`El usuario ha pagado $${cantidadTransferencia} mediante transferencia bancaria`);
    }
}

const efectivo = new pagoEfectivo("100");
const tarjeta = new pagoTarjeta("150");
const transferencia = new pagoTransferencia("200");
efectivo.procesarPago("150");
tarjeta.procesarPago("200");
transferencia.procesarPago("250");