import { AgregadoBebida } from "./AgregadoBebida";

export class AgregadoSirope extends AgregadoBebida {
    obtenerCosto(): number {
        return super.obtenerCosto() + 0.75;
    }

    obtenerDescripcion(): string {
        return super.obtenerDescripcion() + ", Sirope";
    }
}