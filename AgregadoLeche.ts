import { AgregadoBebida } from "./AgregadoBebida";

export class AgregadoLeche extends AgregadoBebida {
    obtenerCosto(): number {
        // Usamos la 'bebida' que heredamos de la clase padre
        return super.obtenerCosto() + 0.50;
    }
    obtenerDescripcion(): string {
        return super.obtenerDescripcion() + ", Leche";
    }
}