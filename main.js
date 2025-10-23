/*1. Crear un objeto Persona
Enunciado:
Crea un objeto persona que tenga las propiedades: 
nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.*/
let persona = {
    nombre: "Pedro",
    edad: 28,
    ciudad: "Vitoria"
};

for (let dato in persona){
    console.log(dato);
}
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad)

/*2. Modificar propiedades
Enunciado:
A partir del objeto persona anterior,
cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. 
Luego, imprime el objeto actualizado en la consola.*/
//modificar
persona.ciudad = "Bilbao";
//Agregar
persona.profesion = "Doctor";

for (let dato in persona){
    console.log(dato);
}
console.log(persona);

/*3. Objeto Libro
Enunciado:
Crea un objeto llamado libro con las propiedades titulo, autor, 
y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. 
Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."*/

let libro = {
    titulo: "El señor del anillo",
    autor: "Pablo",
    añoPublicacion: "10-10-2024",
    resumen: () => { return `El libro ${libro.titulo} fue escrito por ${libro.autor} en ${libro.añoPublicacion}.`}
}
console.log(libro.resumen());

/*4. Array de objetos
Enunciado:
Crea un array llamado estudiantes que contenga tres objetos. 
Cada objeto debe representar un estudiante con las propiedades: 
nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.*/

// igual tambien seria mejor hacer obejtos estudiantes dentro de un array en vez de un obejeto con arrays.
// luego probarlo
//tambien hacerlo con el for each en lugar de for
let estudiantes = {
    nombres: ["pablo", "juan","pedro"],
    edades: [13, 14, 15],
    notasFinales: [9, 8, 10]
}
for (let i = 0; i < estudiantes.nombres.length; ++i) {
    console.log(`La nota de ${estudiantes.nombres[i]} es ${estudiantes.notasFinales[i]}`);
};

/*5. Método para calcular la edad
Enunciado:
Crea un objeto persona con las propiedades nombre, anioNacimiento, 
y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento.*/
let fecha = new Date();
let FechaActu = fecha.getFullYear();
let persona1 = {
    nobmre: "raul",
    anioNacimiento: 2004,
    calcularEdad: () =>  FechaActu - persona1.anioNacimiento  
}
console.log(persona1.calcularEdad())

/*6. Objeto Coche
Enunciado:
Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual.
Añade un método acelerar que incremente la velocidad actual en 10 unidades y 
otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa.*/
let coche = {
    marca: "Ford",
    modelo: "V100",
    anio: "2010",
    velocidad: 180,
    acelerar: () => coche.velocidad += 10,
    disminuir: () => coche.velocidad >= 10 ? coche.velocidad -= 10 : coche.velocidad = 0 //correccion
}
console.log(coche.acelerar());
console.log(coche.acelerar());
console.log(coche.disminuir());

/*7. Recorrer un objeto
Enunciado:
Crea un objeto producto con las propiedades nombre, 
precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores.*/
let producto = {
    nombre: "Vino",
    precio: 150,
    cantidad: 23 ,
}
for(let key in producto){
    console.log(key + " : " + producto[key])
}

/*8. Contar propiedades
Enunciado:
Crea un objeto animal con al menos cinco propiedades.
Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto*/
let animal = {
    raza:"canino",
    edad: 10,
    altura: 90,
    peso: 40,
    velocidad: 140
}
let cantida = Object.keys(animal).length
console.log(cantida)

/*9. Objeto dentro de otro objeto
Enunciado:
Crea un objeto empresa que tenga las propiedades nombre y direccion.
La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal.
Luego, accede a las propiedades del objeto anidado e imprímelas.*/
let empresa = {
    nombre: "Ceramica",
    direccion: {
        calle: "cuchilleria",
        ciudad: "Vitoria",
        codigoPostal: "01014"
    }
}
console.log(empresa.direccion.calle);
console.log(empresa.direccion.ciudad);
console.log(empresa.direccion.codigoPostal);

/*10. Añadir métodos a objetos
Enunciado:
Crea un objeto cuentaBancaria con las propiedades titular, saldo.
Añade métodos depositar y retirar que modifiquen el saldo según sea necesario.
El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible.*/
let cuentaBancaria = {
    titular: "Pedro",
    saldo: 1500,
    depositar: (monto) => cuentaBancaria.saldo += monto,
    retirar: (monto) => monto < cuentaBancaria.saldo ? cuentaBancaria.saldo -= monto : console.log("no puedes retirar tanto")
}
console.log(cuentaBancaria.depositar(10));
console.log(cuentaBancaria.depositar(100));
console.log(cuentaBancaria.retirar(400));