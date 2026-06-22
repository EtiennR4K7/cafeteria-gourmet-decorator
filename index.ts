import { Bebida } from "./Bebida";
import { CafeSolo } from "./CafeSolo";
import { AgregadoLeche } from "./AgregadoLeche";
import { AgregadoSirope } from "./AgregadoSirope";

// 1. Café base
let miBebida: Bebida = new CafeSolo();

// 2. Agregamos leche
miBebida = new AgregadoLeche(miBebida);

// 3. Agregamos sirope
miBebida = new AgregadoSirope(miBebida);

// 4. Resultado
console.log("--- CAFETERÍA GOURMET ---");
console.log("Detalle: " + miBebida.obtenerDescripcion());
console.log("Costo Final: $" + miBebida.obtenerCosto().toFixed(2));