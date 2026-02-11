// FUNCIÓN PARA SCROLL SUAVE
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// MANEJO DEL FORMULARIO
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formulario-cita');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const nombre = document.getElementById('nombre').value;
            const mascota = document.getElementById('mascota').value;
            const animal = document.getElementById('animal').value;
            const telefono = document.getElementById('telefono').value;
            const fecha = document.getElementById('fecha').value;
            const hora = document.getElementById('hora').value;
            const servicio = document.getElementById('servicio').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Validar datos
            if (nombre && mascota && animal && telefono && fecha && hora && servicio) {
                // Crear objeto con los datos
                const datoCita = {
                    nombre: nombre,
                    mascota: mascota,
                    animal: animal,
                    telefono: telefono,
                    fecha: fecha,
                    hora: hora,
                    servicio: servicio,
                    mensaje: mensaje,
                    fechaRegistro: new Date().toLocaleString()
                };
                
                // Guardar en localStorage
                let citas = JSON.parse(localStorage.getItem('citas')) || [];
                citas.push(datoCita);
                localStorage.setItem('citas', JSON.stringify(citas));
                
                // Mostrar mensaje de éxito
                mostrarMensaje('¡Cita agendada exitosamente! Nos contactaremos pronto.', 'éxito');
                
                // Limpiar formulario
                formulario.reset();
                
                // Log para verificar
                console.log('Cita agendada:', datoCita);
            } else {
                mostrarMensaje('Por favor, completa todos los campos requeridos.', 'error');
            }
        });
    }
    
    // Agregar animaciones al hacer scroll
    agregarAnimacionesScroll();
    
    // Animar elementos al cargar la página
    animarElementosInicio();
});

// FUNCIÓN PARA MOSTRAR MENSAJES
function mostrarMensaje(texto, tipo) {
    // Crear elemento para el mensaje
    const mensaje = document.createElement('div');
    mensaje.className = `mensaje ${tipo}`;
    mensaje.textContent = texto;
    
    // Estilos inline para el mensaje
    mensaje.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        ${tipo === 'éxito' ? 'background-color: #4CAF50; color: white;' : 'background-color: #f44336; color: white;'}
    `;
    
    document.body.appendChild(mensaje);
    
    // Eliminar mensaje después de 4 segundos
    setTimeout(function() {
        mensaje.style.animation = 'slideOut 0.3s ease';
        setTimeout(function() {
            mensaje.remove();
        }, 300);
    }, 4000);
}

// ANIMACIONES AL SCROLL
function agregarAnimacionesScroll() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar elementos de servicios y galería
    const elementos = document.querySelectorAll('.servicio-card, .galeria-item, .info-item');
    elementos.forEach(function(elemento) {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'all 0.6s ease';
        observer.observe(elemento);
    });
}

// ANIMAR ELEMENTOS AL INICIO
function animarElementosInicio() {
    const servicioCards = document.querySelectorAll('.servicio-card');
    servicioCards.forEach(function(card, index) {
        card.style.animationDelay = (index * 0.1) + 's';
    });
}

// AGREGAR ESTILOS DINÁMICOS PARA ANIMACIONES
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .servicio-card {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// FUNCIÓN PARA VALIDAR EMAIL (si se agrega después)
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// FUNCIÓN PARA OBTENER CITAS GUARDADAS
function obtenerCitas() {
    return JSON.parse(localStorage.getItem('citas')) || [];
}

// FUNCIÓN PARA LIMPIAR CITAS GUARDADAS
function limpiarCitas() {
    localStorage.removeItem('citas');
    console.log('Citas eliminadas');
}

// EFECTO HOVER EN CARDS
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.servicio-card, .galeria-item, .info-item');
    
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
});

// NAVEGAR CON TECLADO (Enter para agendar)
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && document.activeElement.id === 'formulario-cita') {
        // Permitir envío normal del formulario
    }
});

// FUNCIÓN PARA CREAR NOTIFICACIÓN DE DISPONIBILIDAD
function mostrarDisponibilidad(dia, hora) {
    const mensaje = `¿Te gustaría agendar para el ${dia} a las ${hora}?`;
    return confirm(mensaje);
}

// CARGAR DATOS AL ABRIR LA PÁGINA
window.addEventListener('load', function() {
    console.log('Página cargada correctamente');
    console.log('Total de citas guardadas:', obtenerCitas().length);
});
