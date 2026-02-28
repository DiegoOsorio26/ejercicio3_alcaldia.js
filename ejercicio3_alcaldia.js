let cantidadPersonas = parseInt(prompt("¿Cuántas personas va a registrar?"));
let salarioMinimo = 1300000;

let cont60_80 = 0;
let contMayor80 = 0;
let contNoAplica = 0;
let presupuestoTotal = 0;

for (let i = 1; i <= cantidadPersonas; i++) {

    let nombre = prompt("Nombre completo:");
    let edad = parseInt(prompt("Edad:"));

    let subsidio = 0;
    let porcentaje = 0;

    if (edad >= 60 && edad <= 80) {
        porcentaje = 0.12;
        subsidio = salarioMinimo * porcentaje;
        cont60_80++;
    } 
    else if (edad > 80) {
        porcentaje = 0.15;
        subsidio = salarioMinimo * porcentaje;
        contMayor80++;
    } 
    else {
        contNoAplica++;
    }

    presupuestoTotal += subsidio;

    let categoria = (edad > 80) ? "Adulto Mayor Senior" : "Adulto Mayor";

    console.log(`Nombre: ${nombre}`);
    console.log(`Edad: ${edad}`);
    console.log(`Subsidio: $${subsidio}`);
}

console.log("=== INFORME FINAL ===");
console.log(`60-80 años: ${cont60_80}`);
console.log(`Mayores 80: ${contMayor80}`);
console.log(`No aplican: ${contNoAplica}`);
console.log(`Presupuesto total: $${presupuestoTotal}`);