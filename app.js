// Array para almacenar los nombres de los amigos
let amigos = [];

function agregarAmigo() {
    // Obtenemos los elementos del DOM usando los IDs de tu HTML
    const inputAmigo = document.getElementById('amigo');
    const listaAmigosHTML = document.getElementById('listaAmigos');
    const nombre = inputAmigo.value.trim();

    // 1. Validar que el campo no esté vacío
    if (nombre === '') {
        alert('Por favor, escribe el nombre de un amigo.');
        return;
    }

    // 2. Validar que el nombre no esté ya en la lista (evita duplicados)
    if (amigos.includes(nombre)) {
        alert('Ese nombre ya ha sido agregado. Intenta con uno diferente.');
        inputAmigo.value = ''; // Limpiamos el campo
        return;
    }
    
    // 3. Agregar el amigo al array y actualizar la lista en pantalla
    amigos.push(nombre);
    actualizarLista();

    // 4. Limpiar el campo de texto y poner el foco para el siguiente nombre
    inputAmigo.value = '';
    inputAmigo.focus();
}

function actualizarLista() {
    const listaAmigosHTML = document.getElementById('listaAmigos');
    listaAmigosHTML.innerHTML = ''; // Limpiamos la lista para no duplicar

    // Creamos un elemento <li> por cada amigo en el array
    for (let amigo of amigos) {
        const elementoAmigo = document.createElement('li');
        elementoAmigo.textContent = amigo;
        listaAmigosHTML.appendChild(elementoAmigo);
    }
}

function sortearAmigo() {
    // 1. Validar que haya suficientes amigos para el sorteo
    if (amigos.length < 3) { // Un sorteo necesita al menos 3 personas
        alert('Debes agregar al menos 3 amigos para poder sortear.');
        return;
    }

    // 2. Mezclar (barajar) el array de amigos
    for (let i = amigos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [amigos[i], amigos[j]] = [amigos[j], amigos[i]];
    }

    // 3. Asignar los amigos secretos y mostrar el resultado
    const resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = ''; // Limpiamos sorteos anteriores

    for (let i = 0; i < amigos.length; i++) {
        const amigoSecreto = (i === amigos.length - 1) ? amigos[0] : amigos[i + 1];
        
        const asignacion = document.createElement('li');
        asignacion.textContent = `${amigos[i]} → ${amigoSecreto}`;
        resultadoHTML.appendChild(asignacion);
    }
}