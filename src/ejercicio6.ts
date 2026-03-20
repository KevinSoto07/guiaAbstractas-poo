abstract class notificacion{
    abstract enviar(a:string): void;
}

class email extends notificacion{
    enviar(correoDestino:string): void {
        if (correoDestino == "juanito@gmail.com"){
            console.log("Enviando por email");
        } else {
            console.log("El correo destino no fue encontrado");
            
        }
    } 
}

class sms extends notificacion{
    enviar(numeroDestino:string): void {
        if (numeroDestino == "21212828"){
            console.log("Enviando por SMS");
        } else {
            console.log("El número destino no fue encontrado");
        }
    }
}

class whatsapp extends notificacion{
    enviar(usuario:string): void {
        if (usuario == "el compa nocha"){
            console.log("Enviando notificación por WhatsApp");
        }
    }
}

const correo = new email();
const mensaje = new sms();
const whats = new whatsapp();
correo.enviar("juanito@gmail.com");
mensaje.enviar("21212828");
whats.enviar("el compa nocha");