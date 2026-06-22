import { Bebida } from "./Bebida";

export abstract class AgregadoBebida implements Bebida {
    bebida: Bebida; //agregaciom

    constructor(bebidaAEnvolver: Bebida) {
        this.bebida = bebidaAEnvolver;
    }
 obtenerCosto(): number {
        return this.bebida.obtenerCosto();
    }
    obtenerDescripcion(): string {
        return this.bebida.obtenerDescripcion();
    }
}