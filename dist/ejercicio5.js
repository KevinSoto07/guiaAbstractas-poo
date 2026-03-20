"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Pago {
    constructor(total) {
        this.total = total;
    }
}
class pagoEfectivo extends Pago {
    procesarPago(efectivo) {
        const cantidadEfectivo = parseFloat(efectivo) - parseFloat(this.total);
        console.log(`El usuario ha pagado $${cantidadEfectivo} en efectivo`);
    }
}
class pagoTarjeta extends Pago {
    procesarPago(saldo) {
        if (saldo >= this.total) {
            const cantidadTarjeta = parseFloat(saldo) - parseFloat(this.total);
            console.log(`El usuario ha pagado $${cantidadTarjeta} con tarjeta de crédito`);
        }
    }
}
class pagoTransferencia extends Pago {
    procesarPago(transferencia) {
        const cantidadTransferencia = parseFloat(transferencia) - parseFloat(this.total);
        console.log(`El usuario ha pagado $${cantidadTransferencia} mediante transferencia bancaria`);
    }
}
const efectivo = new pagoEfectivo("100");
const tarjeta = new pagoTarjeta("150");
const transferencia = new pagoTransferencia("200");
efectivo.procesarPago("150");
tarjeta.procesarPago("200");
transferencia.procesarPago("250");
//# sourceMappingURL=ejercicio5.js.map