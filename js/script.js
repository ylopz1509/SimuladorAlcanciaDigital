function guardar(valor) {
    registrar("Ahorro", valor);
}

document.getElementById('formSacar').addEventListener("submit", function(e) {
    e.preventDefault();
    const valor = parseFloat(document.getElementById('txtRetiro').value);
    
    if(valor <= 0) {
        alert("No es valido");
        return;
    }
    
    const actual = obtenerTotal();

    if(valor > actual) {
        alert("No te alcanza");
    } else {
        registrar("Retiro", valor);
        document.getElementById('formSacar').reset();
    }
});

function registrar(tipo, dinero) {
    const dato = { tipo: tipo, dinero: dinero };
    let lista = JSON.parse(localStorage.getItem("misDatos")) || [];
    
    lista.push(dato);
    localStorage.setItem("misDatos", JSON.stringify(lista));

    alert("Listo: " + tipo);
    verInfo();
}

function verInfo() {
    const caja = document.getElementById('cajaMovimientos');
    const texto = document.getElementById('textoTotal');
    const lista = JSON.parse(localStorage.getItem("misDatos")) || [];

    let html = "";
    let suma = 0;

    lista.forEach((item, i) => {
        let color = "blue";
        
        if(item.tipo == "Ahorro"){
            suma = suma + item.dinero;
            color = "green";
        } else {
            suma = suma - item.dinero;
            color = "red";
        }

        html += `
            <p>
                ${i + 1}. <strong>${item.tipo}</strong>: 
                <span style="color: ${color};">$ ${item.dinero}</span>
            </p>
            <hr>
        `;
    });

    caja.innerHTML = html;
    texto.innerText = "$ " + suma;
}

function obtenerTotal() {
    const lista = JSON.parse(localStorage.getItem("misDatos")) || [];
    let suma = 0;
    lista.forEach(item => {
        if(item.tipo == "Ahorro") {
            suma += item.dinero;
        } else {
            suma -= item.dinero;
        }
    });
    return suma;
}

function limpiar() {
    localStorage.removeItem("misDatos");
    verInfo();
}

document.addEventListener("DOMContentLoaded", verInfo);