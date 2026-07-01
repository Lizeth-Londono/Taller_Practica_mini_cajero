// Ej:const prompt = require("prompt-sync")();

// Ej:let nombre = prompt("¿Cual es tu nombre? ");
// Ej:console.log("Hola, " + nombre + "!");

// Inicio la operacion de todo con: node cajero.js

//-------------------------------------------------------------------------------------

// Se importa la herramienta de prompt-sync.
// Esta herramienta permite pedir datos por teclado desde la terminal.
// En la guía del taller, en el Paso 0, se indica que Node.js necesita prompt-sync
// porque no existe un prompt() como el del navegador.
const prompt = require("prompt-sync")();


// Despues se procede a crear una variable llamada activo.
// Esta variable controla si el mini cajero sigue funcionando o si debe cerrarse.
// Empieza en true porque al iniciar el programa se quere que el cajero esté activo.
let activo = true;


// Despues se crea una variable para contar cuántas operaciones válidas hizo el usuario.
// Empieza en 0 porque todavía no se ha realizado ninguna operación.
let contadorOperaciones = 0;


// Ahora se proyecta mostrar un mensaje inicial en la terminal.
// console.log() sirve para imprimir mensajes en pantalla.
console.log("Bienvenido al Mini Cajero de Generation");


// Despues se crea un bucle while.
// while significa "mientras".
// En este caso: mientras activo sea true, el programa seguirá repitiendo el cajero.
// Esto se relaciona con la Parte 3 de la guía: "Repetir como un cajero real".
while (activo) {

    // Ahora se pede el primer número al usuario.
    // prompt() recibe lo que el usuario escribe, pero lo recibe como texto.
    // Por eso se usa Number() para convertir ese texto en número.
    // Ejemplo: prompt recibe "5", pero Number lo convierte en 5.
    let numero1 = Number(prompt("Escribe el primer número: "));


    // Despues se le pede la operación que quiere hacer el usuario.
    // Aquí NO se usa Number(), porque la operación no es un número.
    // La operación puede ser SUMAR "+", RESTAR "-", MULTIPLICAR "*" o DIVIDIR "/".
    let operacion = prompt("Escribe la operación (+, -, *, /): ");


    // Despues se pede el segundo número.
    // Igual que con numero1, se usa Number() para convertir el texto a número.
    let numero2 = Number(prompt("Escribe el segundo número: "));


    // Despues se crea una variable resultado.
    // Aquí se guardará el resultado final de la operación.
    // Todavía no s le da valor porque depende de la operación que elija el usuario.
    let resultado;


    // Despues se valida si numero1 o numero2 NO son números.
    // isNaN significa "is Not a Number", o sea "no es un número".
    // Si el usuario escribe texto como "hola", Number("hola") da NaN.
    // Entonces mostramos un mensaje de error.
    // Nota este signo: ||, significa: "O" lógico, osea si pasa una cosa o pasa la otra, entonces haz esto.

    if (isNaN(numero1) || isNaN(numero2)) {
        console.log("Error: debes escribir números válidos ois.");

    // Si la operación escrita es "+", se hace una suma.
    } else if (operacion === "+") {
        resultado = numero1 + numero2;
        console.log("El resultado es: " + resultado);

        // Aqui se aumenta el contador porque se hizo una operación válida.
        contadorOperaciones++;

    // Si la operación escrita es "-", se hace una resta.
    } else if (operacion === "-") {
        resultado = numero1 - numero2;
        console.log("El resultado es: " + resultado);

        // Aqui se aumenta el contador porque se hizo una operación válida.
        contadorOperaciones++;

    // Si la operación escrita es "*", se hace una multiplicación.
    } else if (operacion === "*") {
        resultado = numero1 * numero2;
        console.log("El resultado es: " + resultado);

        // Aqui se aumenta el contador porque se hizo una operación válida.
        contadorOperaciones++;

    // Si la operación escrita es "/", se hace una división.
    } else if (operacion === "/") {

        // Aqui antes de dividir, se revisa si el segundo número es 0.
        // Esto es importante porque no se debe dividir entre cero.        
        if (numero2 === 0) {
            console.log("Error: no se puede dividir entre cero ois.");

        // Si el segundo número no es 0, entonces sí se puede dividir.
        } else {
            resultado = numero1 / numero2;
            console.log("El resultado es: " + resultado);

            // Aqui se aumenta el contador porque se hizo una operación válida.
            contadorOperaciones++;
        }

    // Si el usuario escribe una operación diferente a +, -, * o /,
    // Se mostrara un mensaje de operación inválida.
    // Esto corresponde a la Parte 2 de la guía, donde se pide agregar
    // un caso final para atrapar símbolos inválidos.
    } else {
        console.log("Operación no válida ois.");
    }


    // Entonces después de cada intento, se preguntara si se quiere hacer otra operación.
    // Esto permite repetir el proceso como un cajero real.
    let continuar = prompt("¿Quieres hacer otra operación? Escribe si o no: ");


    // Ahora se convierte la respuesta a minúsculas con toLowerCase().
    // Así, si el usuario escribe "NO", "No" o "no", el programa lo entiende igual.
    if (continuar.toLowerCase() === "no") {

        // Entonces se cambia activo a false.
        // Cuando activo deja de ser true, el while se detiene.
        activo = false;
    }
}


// Ahora cuando el usuario decide no continuar, el programa sale del while
// y muestra estos mensajes finales.
console.log("Sesión finalizada.");


// Ahora tambien se mostratan cuántas operaciones válidas se realizaron antes de cerrar sesión.
console.log("Cantidad de operaciones realizadas: " + contadorOperaciones);


// Y por ultimo el mensaje final de despedida.
console.log("Gracias por usar el Mini Cajero Generation ois.");

//-------------------------------------------------------------------------------------

// Inicio la operacion de todo con: node cajero.js

// Como no poseo bases de conocimiento, utilices busquedas en Google para orientarme en el desarrollo de la practica.
// Referencia: prompt-sync permite capturar datos desde la terminal en Node.js.
// https://www.npmjs.com/package/prompt-sync?utm_source

// Referencia: el operador || significa OR lógico.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_OR?utm_source
// Se usa para validar si numero1 o numero2 no son números.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators?utm_source
