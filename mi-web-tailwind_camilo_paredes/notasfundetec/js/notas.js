import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 🔹 Configuración de Firebase (CAMBIAR por tus credenciales)


const firebaseConfig = {
  apiKey: "AIzaSyBwQmSyXFmmhlHgQPhAqzoOqA12UYrEemM",
  authDomain: "notasca-8c5c4.firebaseapp.com",
  projectId: "notasca-8c5c4",
  storageBucket: "notasca-8c5c4.firebasestorage.app",
  messagingSenderId: "224649181698",
  appId: "1:224649181698:web:b2ef7541c3f8a33e95851b",
  measurementId: "G-L36EF1WZ65"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

//  Función para calcular promedio
function calcularPromedio(n1, n2, n3) {
    return ((n1 + n2 + n3) / 3).toFixed(2);
}

//  Función para guardar en Realtime Database
function guardarNotas(n1, n2, n3, promedio) {
    const notasRef = ref(db, "notas");
    push(notasRef, {
        nota1: n1,
        nota2: n2,
        nota3: n3,
        promedio: promedio,
        fecha: new Date().toLocaleString()
    });
}

//  Función para mostrar datos en tabla
function mostrarNotas() {
    const notasRef = ref(db, "notas");
    onValue(notasRef, (snapshot) => {
        const tabla = document.getElementById("tablaNotas");
        tabla.innerHTML = "";
        snapshot.forEach((child) => {
            const nota = child.val();
            let fila = `
                <tr>
                    <td>${nota.nota1}</td>
                    <td>${nota.nota2}</td>
                    <td>${nota.nota3}</td>
                    <td>${nota.promedio}</td>
                    <td>${nota.fecha}</td>
                </tr>
            `;
            tabla.innerHTML += fila;
        });
    });
}

// Evento del formulario
document.getElementById("notaForm").addEventListener("submit", (e) => {
    e.preventDefault();

    let n1 = parseFloat(document.getElementById("nota1").value);
    let n2 = parseFloat(document.getElementById("nota2").value);
    let n3 = parseFloat(document.getElementById("nota3").value);

    let promedio = calcularPromedio(n1, n2, n3);
    guardarNotas(n1, n2, n3, promedio);

    document.getElementById("resultado").textContent = ` Notas guardadas con promedio: ${promedio}`;
    e.target.reset();
});

// Inicializar tabla en tiempo real
mostrarNotas();