/**
 * ============================================
 * SCRIPT PRINCIPAL - TALENTO TECH
 * ============================================
 * 
 * Este script se encarga de:
 * 1. Manejo del formulario de contacto
 * 2. Scroll suave en la navegación
 * 3. Animaciones al hacer scroll
 * 4. Validación de formularios
 */

// Esperamos a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // MANEJO DEL FORMULARIO DE CONTACTO
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Validación de campos vacíos
            if (nombre === '' || correo === '' || mensaje === '') {
                showNotification('Por favor, completa todos los campos del formulario.', 'error');
                return;
            }
            
            // Validación del formato de correo electrónico
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(correo)) {
                showNotification('Por favor, ingresa un correo electrónico válido.', 'error');
                return;
            }
            
            // Simulación de envío exitoso
            console.log('Formulario enviado correctamente');
            console.log('Datos del formulario:');
            console.log('Nombre:', nombre);
            console.log('Correo:', correo);
            console.log('Mensaje:', mensaje);
            
            showNotification('¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.', 'success');
            contactForm.reset();
        });
    }
    
    // ============================================
    // SCROLL SUAVE EN NAVEGACIÓN
    // ============================================
    
    const navLinks = document.querySelectorAll('.nav-link, .btn-secondary');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                event.preventDefault();
                
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ============================================
    // ANIMACIONES AL HACER SCROLL
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.program-card, .feature-item, .contact-form');
    animatedElements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // ============================================
    // EFECTO EN EL HEADER AL HACER SCROLL
    // ============================================
    
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(20, 184, 166, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // ============================================
    // FUNCIÓN DE NOTIFICACIONES
    // ============================================
    
    function showNotification(message, type) {
        // Eliminar notificación anterior si existe
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Crear nueva notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos de la notificación
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#14B8A6' : '#EF4444'};
            color: #000000;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
            max-width: 400px;
        `;
        
        // Agregar animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Eliminar notificación después de 5 segundos
        setTimeout(function() {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 5000);
    }
    
    // ============================================
    // MENSAJE DE BIENVENIDA EN CONSOLA
    // ============================================
    
    console.log('%c¡Bienvenido a Talento Tech!', 
                'color: #14B8A6; font-size: 20px; font-weight: bold;');
    console.log('%cDesarrollado con HTML, CSS y JavaScript puro.', 
                'color: #2DD4BF; font-size: 12px;');
});
