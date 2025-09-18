// Función que recibe un número y un callback
function multiplicar(numero, i, callback) {
    const resultado = `${numero} x ${i} = ${numero * i}`;
    callback(resultado);
}

// Función para encolar las multiplicaciones
function generarTabla(numero, callbackFinal) {
    let i = 1;

    function siguiente() {
        if (i <= numero) {
            multiplicar(numero, i, (res) => {
                callbackFinal(res);
                i++;
                setTimeout(siguiente, 200); // encola la siguiente operación
            });
        }
    }

    siguiente();
}

// Manejo del formulario
document.getElementById("formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    const numero = parseInt(document.getElementById("numero").value);
    const div = document.getElementById("resultado");
    div.innerHTML = "";

    if (numero > 25 || numero < 1) {
        div.innerHTML = "<p>Por favor ingresa un número entre 1 y 25</p>";
        return;
    }

    generarTabla(numero, (linea) => {
        const p = document.createElement("p");
        p.textContent = linea;
        div.appendChild(p);
    });
});
