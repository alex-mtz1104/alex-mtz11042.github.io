// Función para mostrar fecha y hora actual
function mostrarFechaHora() {
    const ahora = new Date();
    
    // Formatear fecha
    const opcionesFecha = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const fechaFormateada = ahora.toLocaleDateString('es-MX', opcionesFecha);
    
    // Formatear hora
    const horaFormateada = ahora.toLocaleTimeString('es-MX');
    
    // Mostrar en el elemento correspondiente
    const elementoFecha = document.getElementById('fecha-hora');
    if (elementoFecha) {
        elementoFecha.textContent = `${fechaFormateada} - ${horaFormateada}`;
    }
}

// Función para actualizar el contador de visitas
function actualizarContadorVisitas() {
    // Verificar si ya existe un contador en localStorage
    let contador = localStorage.getItem('contadorVisitasCECyTEM');
    
    // Si no existe, inicializarlo
    if (!contador) {
        contador = 1;
    } else {
        contador = parseInt(contador) + 1;
    }
    
    // Guardar el nuevo valor
    localStorage.setItem('contadorVisitasCECyTEM', contador);
    
    // Mostrar el contador
    const elementoContador = document.getElementById('contador-visitas');
    if (elementoContador) {
        elementoContador.textContent = `Visitante: ${contador}`;
    }
}

// Función para calificar cuestionarios (20 preguntas cada uno)
function calificarCuestionario(materia) {
    // Obtener todas las preguntas del cuestionario
    const preguntas = document.querySelectorAll(`.quiz-${materia} .question`);
    let puntaje = 0;
    let totalPreguntas = preguntas.length;
    
    // Respuestas correctas para cada materia (20 preguntas cada una)
    const respuestasCorrectas = {
        'emocionales': ['b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'a', 'b', 'b', 'b', 'b', 'a', 'b', 'a', 'b', 'a', 'a', 'b'],
        'quimica': ['b', 'c', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'a', 'b', 'a', 'a', 'b', 'a', 'a', 'a', 'a'],
        'cultura': ['a', 'b', 'b', 'b', 'b', 'a', 'b', 'a', 'a', 'b', 'a', 'b', 'a', 'a', 'a', 'a', 'a', 'b', 'a', 'a'],
        'diseña': ['a', 'c', 'b', 'a', 'c', 'b', 'b', 'b', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a']
    };
    
    // Verificar respuestas
    preguntas.forEach((pregunta, index) => {
        const opcionSeleccionada = pregunta.querySelector('input[type="radio"]:checked');
        
        if (opcionSeleccionada) {
            if (opcionSeleccionada.value === respuestasCorrectas[materia][index]) {
                puntaje++;
                // Marcar como correcta
                pregunta.style.backgroundColor = '#e8f5e9';
                pregunta.style.borderLeft = '4px solid #4CAF50';
            } else {
                // Marcar como incorrecta
                pregunta.style.backgroundColor = '#ffebee';
                pregunta.style.borderLeft = '4px solid #f44336';
            }
        } else {
            // No respondida
            pregunta.style.backgroundColor = '#fff8e1';
            pregunta.style.borderLeft = '4px solid #ff9800';
        }
    });
    
    // Calcular porcentaje
    const porcentaje = (puntaje / totalPreguntas) * 100;
    
    // Determinar calificación
    let calificacion = '';
    let mensaje = '';
    
    if (porcentaje >= 90) {
        calificacion = 'Excelente';
        mensaje = '¡Felicidades! Dominas muy bien los conceptos.';
    } else if (porcentaje >= 80) {
        calificacion = 'Muy bien';
        mensaje = 'Buen trabajo, tienes un buen entendimiento.';
    } else if (porcentaje >= 70) {
        calificacion = 'Bien';
        mensaje = 'Aprobado, pero hay áreas para mejorar.';
    } else if (porcentaje >= 60) {
        calificacion = 'Suficiente';
        mensaje = 'Aprobado por poco, repasa los temas.';
    } else {
        calificacion = 'Insuficiente';
        mensaje = 'Necesitas estudiar más los conceptos.';
    }
    
    // Mostrar resultado
    const resultadoElement = document.getElementById(`resultado-${materia}`);
    const resultadoTexto = document.getElementById(`resultado-texto-${materia}`);
    
    if (resultadoTexto && resultadoElement) {
        resultadoTexto.innerHTML = `
            <h4>Resultado del Cuestionario</h4>
            <div class="calificacion-final">
                <div class="puntuacion">
                    <span class="numero">${puntaje}/${totalPreguntas}</span>
                    <span class="porcentaje">(${porcentaje.toFixed(1)}%)</span>
                </div>
                <div class="nivel">
                    <strong>Calificación:</strong> ${calificacion}
                </div>
                <div class="estado ${porcentaje >= 70 ? 'aprobado' : 'reprobado'}">
                    <strong>Estado:</strong> ${porcentaje >= 70 ? 'APROBADO' : 'REPROBADO'}
                </div>
                <div class="mensaje">
                    ${mensaje}
                </div>
            </div>
        `;
        resultadoElement.style.display = 'block';
        
        // Desplazarse al resultado
        resultadoElement.scrollIntoView({ behavior: 'smooth' });
    }
    
    return false;
}

// Función para validar formularios
function validarFormulario(formId) {
    const formulario = document.getElementById(formId);
    if (!formulario) return false;
    
    const inputs = formulario.querySelectorAll('input[required], select[required], textarea[required]');
    let valido = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            valido = false;
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    if (valido) {
        alert('Formulario enviado correctamente. ¡Gracias por tu participación!');
        formulario.reset();
        return true;
    } else {
        alert('Por favor, completa todos los campos obligatorios marcados con *.');
        return false;
    }
}

// Función para configurar cuestionarios
function configurarCuestionarios() {
    const botonesCalificar = document.querySelectorAll('.btn-calificar');
    botonesCalificar.forEach(boton => {
        boton.addEventListener('click', function(e) {
            e.preventDefault();
            const materia = this.getAttribute('data-materia');
            calificarCuestionario(materia);
        });
    });
}

// Función para configurar formularios
function configurarFormularios() {
    const formularios = document.querySelectorAll('form');
    formularios.forEach(formulario => {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            const formId = this.id;
            validarFormulario(formId);
        });
    });
}

// Función para configurar enlaces
function configurarEnlaces() {
    // Enlaces externos se abren en nueva pestaña
    const enlacesExternos = document.querySelectorAll('a[href^="http"]');
    enlacesExternos.forEach(enlace => {
        enlace.setAttribute('target', '_blank');
        enlace.setAttribute('rel', 'noopener noreferrer');
    });
    
    // Scroll suave para anclas internas
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Función para configurar controles de rango (sliders)
function configurarControlesRango() {
    // Configurar sliders para mostrar valor actual
    const sliders = document.querySelectorAll('input[type="range"]');
    sliders.forEach(slider => {
        const valorDisplay = document.getElementById(`valor-${slider.id}`);
        if (valorDisplay) {
            // Mostrar valor inicial
            valorDisplay.textContent = slider.value;
            
            // Actualizar cuando cambie
            slider.addEventListener('input', function() {
                valorDisplay.textContent = this.value;
            });
        }
    });
}

// ===== INICIALIZACIÓN =====

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página CECyTEM cargada correctamente');
    
    // Mostrar fecha y hora
    mostrarFechaHora();
    
    // Actualizar cada minuto
    setInterval(mostrarFechaHora, 60000);
    
    // Actualizar contador de visitas
    actualizarContadorVisitas();
    
    // Configurar interactividad
    configurarCuestionarios();
    configurarFormularios();
    configurarEnlaces();
    configurarControlesRango();
    
    // Mostrar mensaje de bienvenida en consola
    console.log('Bienvenido al portal de materias del CECyTEM Plantel Cuautitlán');
    
    // Mostrar número de visitante actual
    const contador = localStorage.getItem('contadorVisitasCECyTEM');
    console.log(`Eres el visitante número: ${contador}`);
});