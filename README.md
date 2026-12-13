# Umbra

Sitio web estático de "Umbra" con una cuenta regresiva y un cuestionario corto para "descubrir tu barrio".

## Qué incluye

- **`index.html`**: portada con el logo, una cuenta regresiva (días, horas, minutos y segundos) y el mensaje "La cuenta regresiva ha comenzado". Tiene un botón "Descubre tu barrio" que lleva al cuestionario. La cuenta regresiva está configurada entre el 25/09/2025 y el 20/11/2025; pasada esa fecha muestra "Período finalizado".
- **`index2.html`**: cuestionario de 4 preguntas (por ejemplo, "¿Qué palabra te representa mejor?"). Cada respuesta suma a uno de tres perfiles: **Artista**, **Cocinero** o **Deportista**. Al terminar, se muestra un modal con el perfil que más puntos obtuvo y una descripción del barrio.
- **`script.js`**: lógica de la cuenta regresiva, el conteo de respuestas y los modales.
- **`styles.css`** y **`styles2.css`**: estilos de cada página (fuente Raleway de Google Fonts).
- **Imágenes**: `logo.webp`, `Artistas.png`, `Cocineros.png` y `Deportistas.png`.

## Tecnologías

HTML, CSS y JavaScript, sin frameworks ni dependencias.

## Cómo verlo

No necesita instalación. Clonar el repo y abrir `index.html` en el navegador.

## Estado y limitaciones

- Los resultados no se guardan: el conteo vive en memoria y se reinicia al recargar la página.
- El botón "Dibujate alentando a tu barrio" de cada modal redirige a `resultado.html`, que no está incluido en el repositorio, por lo que ese último paso no funciona.
