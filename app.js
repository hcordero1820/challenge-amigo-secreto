// Array para almacenar los nombres de los amigos
let amigos = [];

function agregar(event) {
    // IMPORTANTE: Prevenir el comportamiento por defecto del formulario (que es recargar la página)
    if (event) {
        event.preventDefault();
    }

    // Obtener los elementos del DOM
    let amigoInput = document.getElementById('nombre-amigo');
    let listaHTML = document.getElementById('lista-amigos');
    
    let nombreAmigo = amigoInput.value.trim();

    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, ingresa el nombre del participante.');
        return;
    }

    // Validar que el nombre no esté ya en la lista (evitar duplicados)
    if (amigos.map(a => a.toLowerCase()).includes(nombreAmigo.toLowerCase())) {
        alert('Este nombre ya ha sido agregado. Por favor, ingresa uno diferente.');
        amigoInput.value = '';
        return;
    }

    // Agregar el nombre al array y actualizar la lista en pantalla
    amigos.push(nombreAmigo);
    listaHTML.textContent = amigos.join(', ');

    // Limpiar el campo de texto
    amigoInput.value = '';
}

function sortear() {
    // Validar que haya suficientes amigos para el sorteo (mínimo 4)
    if (amigos.length < 4) {
        alert('Debes agregar al menos 4 participantes para realizar el sorteo.');
        return;
    }

    // Mezclar (barajar) el array de amigos usando el algoritmo de Fisher-Yates
    for (let i = amigos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [amigos[i], amigos[j]] = [amigos[j], amigos[i]]; // Intercambio de elementos
    }

    // Asignar los amigos secretos y mostrar el resultado
    let listaSorteo = document.getElementById('lista-sorteo');
    listaSorteo.innerHTML = ''; // Limpiar resultados anteriores

    for (let i = 0; i < amigos.length; i++) {
        let amigoSecreto = (i === amigos.length - 1) ? amigos[0] : amigos[i + 1];
        listaSorteo.innerHTML += `<p>${amigos[i]} → ${amigoSecreto}</p>`;
    }
}

function reiniciar() {
    // Limpiar todas las variables y elementos en pantalla
    amigos = [];
    document.getElementById('lista-amigos').textContent = '';
    document.getElementById('lista-sorteo').innerHTML = '';
    document.getElementById('nombre-amigo').value = '';
}