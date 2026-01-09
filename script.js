
// Variables globales para almacenar datos del usuario
let nombreUsuario = "";
let edadUsuario = 0;
let cursosUsuario = 0;


// Función: Registrar usuario

function registrarUsuario() {
    nombreUsuario = prompt("Ingrese su nombre:");
    if (!nombreUsuario || nombreUsuario.trim() === "") {
        alert("El nombre no puede estar vacío.");
        return;
    }

    edadUsuario = parseInt(prompt("Ingrese su edad:"));
    if (isNaN(edadUsuario) || edadUsuario <= 0) {
        alert("Edad inválida. Debe ser un número mayor que 0.");
        return;
    }

    cursosUsuario = parseInt(prompt("Ingrese la cantidad de cursos inscritos:"));
    if (isNaN(cursosUsuario) || cursosUsuario < 0) {
        alert("La cantidad de cursos debe ser un número mayor o igual a 0.");
        return;
    }

    alert("Usuario registrado correctamente.");
}


// Función: Mostrar información

function mostrarInformacion() {
    if (!nombreUsuario) {
        alert("No hay usuario registrado todavía.");
        return;
    }

    console.log("----- Información del Usuario -----");
    console.log("Nombre: " + nombreUsuario);
    console.log("Edad: " + edadUsuario);
    console.log("Cursos inscritos: " + cursosUsuario);

    if (edadUsuario >= 18) {
        console.log("El usuario es mayor de edad.");
        alert("Hola " + nombreUsuario + ", eres mayor de edad. Sigue aprendiendo y creciendo.");
    } else {
        console.log("El usuario es menor de edad.");
        alert("Hola " + nombreUsuario + ", eres menor de edad. Nunca es demasiado pronto para aprender.");
    }
}


// Función: Simular evaluación

function simularEvaluacion() {
    if (!nombreUsuario) {
        alert("Primero debe registrar un usuario.");
        return;
    }

    let notas = [];
    for (let i = 1; i <= 3; i++) {
        let nota = parseFloat(prompt("Ingrese la nota " + i + " (0 a 5):"));
        if (isNaN(nota) || nota < 0 || nota > 5) {
            alert("Nota inválida. Debe estar entre 0 y 5.");
            return;
        }
        notas.push(nota);
    }

    let promedio = (notas[0] + notas[1] + notas[2]) / 3;
    console.log("Promedio de notas: " + promedio.toFixed(2));

    if (promedio < 3) {
        alert("Reprobó. Siga esforzándose, " + nombreUsuario + ".");
    } else if (promedio >= 3 && promedio < 4.5) {
        alert("Aprobó. Buen trabajo, " + nombreUsuario + ".");
    } else {
        alert("Aprobó con excelencia. Felicitaciones, " + nombreUsuario + ".");
    }
}


// Función principal: Menú

function main() {
    let opcion = "";

    do {
        opcion = prompt(
            "Bienvenido a CRUDLab\n\n" +
            "Seleccione una opción:\n" +
            "1. Registrar usuario\n" +
            "2. Mostrar información del usuario\n" +
            "3. Simular evaluación\n" +
            "4. Salir"
        );

        switch (opcion) {
            case "1":
                registrarUsuario();
                break;
            case "2":
                mostrarInformacion();
                break;
            case "3":
                simularEvaluacion();
                break;
            case "4":
                alert("Gracias por usar CRUDLab. Hasta pronto.");
                break;
            default:
                alert("Opción inválida. Intente nuevamente.");
        }
    } while (opcion !== "4");
}


// Inicio del programa

main();
