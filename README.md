# Challenge: Amigo Secreto - Alura LATAM

¡Hola! Soy **Harry Cordero** y te doy la bienvenida al repositorio de mi solución para el Challenge "Amigo Secreto", propuesto por Alura LATAM y Oracle Next Education.

En este proyecto, mi objetivo fue aplicar mis conocimientos de JavaScript, HTML y CSS para crear una herramienta interactiva y funcional que permitiera organizar el tradicional juego del amigo secreto de una forma sencilla y divertida.

![Demostración del Proyecto](https://i.imgur.com/gOq7V0L.gif)
*(Te recomiendo grabar un GIF corto de tu aplicación funcionando y reemplazar el enlace de arriba para mostrar tu trabajo)*

---

## 🚀 Sobre el Proyecto

Esta aplicación permite a los usuarios agregar una lista de participantes y, con un solo clic, realizar un sorteo aleatorio para asignar a cada persona un "amigo secreto" a quien deberá darle un regalo. Me enfoqué en crear una lógica robusta en JavaScript para asegurar que el sorteo fuera justo y sin errores.

### ✨ Funcionalidades Principales

-   ✔️ **Agregar Participantes**: Permite añadir nombres a la lista del sorteo de forma dinámica.
-   ✔️ **Validación de Datos**: Implementé validaciones para no permitir nombres vacíos o duplicados.
-   ✔️ **Sorteo Aleatorio**: El corazón de la aplicación, un algoritmo que mezcla la lista y asigna los pares de forma aleatoria.
-   ✔️ **Visualización Clara**: Muestra los resultados del sorteo de manera clara y fácil de entender.

### 🛠️ Tecnologías Utilizadas

Para construir este proyecto, utilicé las tecnologías fundamentales del desarrollo web:

-   ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
-   ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
-   ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🧠 Lógica Principal: Mis Funciones JavaScript

Para dar vida a este proyecto, desarrollé tres funciones principales en el archivo `app.js`. A continuación, explico lo que hace cada una:

### 1. `agregarAmigo()`

Esta fue la primera función que creé. Su propósito es capturar la interacción del usuario. Cuando alguien escribe un nombre y presiona "Añadir", esta función se activa para:
-   Obtener el nombre del campo de texto.
-   Validar que el nombre no esté vacío ni repetido en la lista.
-   Si es un nombre válido, lo agrega a mi array principal llamado `amigos`.
-   Finalmente, llama a `actualizarLista()` para que el nuevo nombre se vea en pantalla y limpia el campo para el siguiente.

### 2. `actualizarLista()`

Para mantener la interfaz siempre sincronizada con mis datos, diseñé esta función auxiliar. Su única responsabilidad es renderizar la lista de amigos en el HTML. Cada vez que se añade un nuevo participante, esta función se encarga de limpiar la lista visual y volver a construirla con elementos `<li>`, asegurando que la pantalla siempre refleje el estado actual de mi array `amigos`.

### 3. `sortearAmigo()`

¡La magia del proyecto reside aquí! Esta es la función que se ejecuta al presionar el botón "Sortear". La lógica que implementé sigue estos pasos:
-   Primero, verifica que haya suficientes participantes (al menos 3) para que el juego tenga sentido.
-   Luego, utilizo el **algoritmo de Fisher-Yates** para barajar aleatoriamente el array `amigos`. Esto garantiza que cada sorteo sea completamente impredecible y justo.
-   Una vez barajada la lista, recorro el array y asigno a cada participante (`amigos[i]`) la persona que le sigue en la lista (`amigos[i+1]`). Para el último participante, le asigno el primero, cerrando así el ciclo del sorteo.
-   Finalmente, muestro los resultados en pantalla.

---

## 👤 Autor

Creado con ❤️ por **Harry Cordero**. ¡Conectemos!

-   **GitHub:** [@hcordero820](https://github.com/hcordero820)
-   **LinkedIn:** [Tu Perfil de LinkedIn](https://www.linkedin.com/in/tu-usuario/) *(¡No olvides actualizar este enlace!)*