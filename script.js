// AMIGO FEMBOY: Esta sección maneja el contador de index.html
const startDate = new Date('2025-09-25T00:00:00-03:00');
const endDate   = new Date('2025-11-20T00:00:00-03:00');
const countArea = document.getElementById('countArea');

function pad(n){ return String(n).padStart(2,'0'); }

function msToParts(ms){
  if(ms < 0) ms = 0;
  const s = Math.floor(ms/1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return {days,hours,minutes,seconds};
}

function renderParts(parts){
  return `
    <div class="unit">
      <div class="num">${parts.days}</div>
      <div class="label">días</div>
    </div>
    <div class="unit">
      <div class="num">${pad(parts.hours)}</div>
      <div class="label">horas</div>
    </div>
    <div class="unit">
      <div class="num">${pad(parts.minutes)}</div>
      <div class="label">min</div>
    </div>
    <div class="unit">
      <div class="num">${pad(parts.seconds)}</div>
      <div class="label">seg</div>
    </div>
  `;
}

if (countArea) {
    function update(){
      const now = new Date();

      if(now < startDate){
        const diff = startDate - now;
        const parts = msToParts(diff);
        countArea.innerHTML = renderParts(parts); 
      } else if(now >= startDate && now <= endDate){
        const diff = endDate - now;
        const parts = msToParts(diff);
        countArea.innerHTML = renderParts(parts); 
      } else {
        countArea.innerHTML = '<div style="color:var(--muted);font-weight:700">Período finalizado (20 de noviembre de 2025)</div>';
        clearInterval(timer);
      }
    }

    update();
    const timer = setInterval(update,1000);
}


// =========================================================================
// AMIGO FEMBOY: LÓGICA DE index2.html (ELECCIÓN, CONTEO Y MODALES)
// =========================================================================

// AMIGO FEMBOY: Estas son las VARIABLES GLOBALES. La data de conteo se guarda AQUÍ.
// Si se recarga la página, esta data se reinicia, ya que no se usa Storage.
let cant_artista = 0;
let cant_cocinero = 0;
let cant_deportista = 0;
let eleccion_actual = ""; 

const mensajeFemboy = "AMIGO FEMBOY: ¡El sistema de conteo global y los modales están funcionando perfectamente!";

// AMIGO FEMBOY: Función que se llama al hacer clic en Artista, Cocinero o Deportista
function cambiarEstado(barrio){
    // 1. Guardar la elección actual
    eleccion_actual = barrio;
    
    // 2. Incrementar el contador global (¡ACÁ SE SUMA!)
    if (barrio === "artista") {
        cant_artista++;
    } else if (barrio === "cocinero") {
        cant_cocinero++;
    } else if (barrio === "deportista") {
        cant_deportista++;
    }

    // 3. Mostrar el modal correspondiente
    mostrarModal(barrio);
    
    // AMIGO FEMBOY: Revisa la consola (F12) para ver la data de conteo VIVA
    console.log("Elección guardada:", eleccion_actual);
    console.log(`Contadores: Artista=${cant_artista}, Cocinero=${cant_cocinero}, Deportista=${cant_deportista}`);
    console.log(mensajeFemboy);
}

// AMIGO FEMBOY: Esta función hace visible el modal
function mostrarModal(barrio) {
    const modal = document.getElementById('modal-' + barrio);
    if (modal) {
        modal.style.display = 'flex'; // Muestra el modal (cambia de 'none' a 'flex')
        document.body.style.overflow = 'hidden'; // Bloquea el scroll de fondo
    }
}

// AMIGO FEMBOY: Esta función se ejecuta al hacer clic en "Continuar al resultado" en el modal
window.continuarFlujo = function(barrio) {
    // 1. Cierra el modal (opcional, pero limpio)
    const modal = document.getElementById('modal-' + barrio);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    // 2. Redirige, pasando la última elección en la URL para que el resultado.html lo lea
    // AMIGO FEMBOY: El dato para el resultado.html se envía como '?eleccion=___' en la URL
    window.location.href = 'resultado.html?eleccion=' + barrio;
}

/* se me trabo el paty y mande cualquiera abajo
// AMIGO FEMBOY: ASIGNACIÓN DE EVENTOS AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    const btnArtista = document.getElementById('btn-artista');
    const btnCocinero = document.getElementById('btn-cocinero');
    const btnDeportista = document.getElementById('btn-deportista');

    if (btnArtista && btnCocinero && btnDeportista) {
        btnArtista.addEventListener('click', () => {
            cambiarEstado('artista');
        });
        
        btnCocinero.addEventListener('click', () => {
            cambiarEstado('cocinero');
        });
        
        btnDeportista.addEventListener('click', () => {
            cambiarEstado('deportista');
        });
    }
});

*/



// (D) cagada que maneja las preguntas, usa los contadores para ver quien pija gano
let preguntas = document.querySelectorAll('.pregunta'); 
let preguntaActual = 0;

// (D) muestra la pregunta actual
function mostrarPregunta(index) {
    preguntas.forEach((p, i) => {
        p.style.display = i === index ? 'block' : 'none';
    });
}

// (D) arrancamo por la primera p
mostrarPregunta(preguntaActual);

// (D) como funcan los botones
document.querySelectorAll('.opcion').forEach(boton => {
    boton.addEventListener('click', () => {
        const respuesta = boton.dataset.respuesta;

        // (D) sumamo al que corresponda
        if (respuesta === "artista") cant_artista++;
        else if (respuesta === "cocinero") cant_cocinero++;
        else if (respuesta === "deportista") cant_deportista++;

        // (D) pasamo a la siguiente p
        preguntaActual++;
        if (preguntaActual < preguntas.length) {
            mostrarPregunta(preguntaActual);
        } else {
            mostrarResultadoFinal();
        }
    });
});

// (D) mostramo a que barrio va el boludin
function mostrarResultadoFinal() {
    console.log("Fin del cuestionario:");
    console.log(`Artista=${cant_artista}, Cocinero=${cant_cocinero}, Deportista=${cant_deportista}`);

    // (D) lo calculamo
    const max = Math.max(cant_artista, cant_cocinero, cant_deportista);
    let ganador = "";
    if (cant_artista === max) ganador = "artista";
    else if (cant_cocinero === max) ganador = "cocinero";
    else ganador = "deportista";

    // (D) lo mostramo
    mostrarModal(ganador);

    // (D) lo tiramo en consola x las dudas
    console.log("Barrio elegido:", ganador);
}
