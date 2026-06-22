import { Bebida } from "./Bebida";

export class CafeSolo implements Bebida {
    obtenerCosto(): number {
        return 2.00; //base
    }
    obtenerDescripcion(): string {
        return "Café Solo";
    }
}