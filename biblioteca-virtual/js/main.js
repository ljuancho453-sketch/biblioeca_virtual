// js/main.js - CÓDIGO PRINCIPAL

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚀 Biblioteca Virtual iniciada");
    
    inicializarEventListeners();
});

function inicializarEventListeners() {
    console.log("🔗 Configurando event listeners...");
    
    // 1. Botones de materias
    const subjectCards = document.querySelectorAll('.subject-card');
    subjectCards.forEach(card => {
        card.addEventListener('click', manejarClickMateria);
    });

    // 2. Botón volver
    document.getElementById('backToMain').addEventListener('click', volverAMaterias);

    // 3. Buscador
    document.getElementById('searchButton').addEventListener('click', ejecutarBusqueda);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') ejecutarBusqueda();
    });

    // 4. Filtros por tipo de recurso
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', manejarFiltroTipo);
    });

    // 5. Filtros por período histórico
    const periodButtons = document.querySelectorAll('.period-btn');
    periodButtons.forEach(btn => {
        btn.addEventListener('click', manejarFiltroPeriodo);
    });

    // 6. Búsqueda en tiempo real
    configurarBusquedaEnTiempoReal();
    
    // 7. Modo oscuro
    document.getElementById('toggleModo').addEventListener('click', toggleModoOscuro);
    
    // 8. Cargar más recursos al hacer scroll
    window.addEventListener('scroll', manejarScrollInfinito);

    console.log("✅ Todos los event listeners configurados");
}

// FUNCIÓN: Manejar clic en una materia
function manejarClickMateria(event) {
    const subject = this.getAttribute('data-subject');
    console.log("📖 Materia seleccionada:", subject);
    
    if (subject === 'sociales') {
        mostrarSeccionSociales();
    }
}

// FUNCIÓN: Mostrar sección de Ciencias Sociales
function mostrarSeccionSociales() {
    // Ocultar sección principal
    document.querySelector('.subjects-section').classList.add('hidden');
    
    // Mostrar sección de sociales
    document.getElementById('sociales-section').classList.remove('hidden');
    
    // INICIALIZAR MAPA SI NO ESTÁ CREADO
    if (window.mapaHistorico) {
        window.mapaHistorico.cambiarMapa('prehispanico');
    } else {
        console.log("⚠️ Mapa histórico no está disponible");
    }
    
    // Cargar contenido
    cargarContenidoSociales();
}

// FUNCIÓN: Volver a la sección de materias
function volverAMaterias() {
    // Ocultar sección de sociales
    document.getElementById('sociales-section').classList.add('hidden');
    
    // Mostrar sección principal
    document.querySelector('.subjects-section').classList.remove('hidden');
    
    // Limpiar buscador
    document.getElementById('searchInput').value = '';
}

// FUNCIÓN: Cargar todo el contenido de Ciencias Sociales
function cargarContenidoSociales() {
    console.log("📚 Cargando contenido de Ciencias Sociales...");
    
    cargarLineaTiempo();
    cargarTodosLosRecursos();
}

// FUNCIÓN: Cargar y mostrar la línea de tiempo del Bicentenario
function cargarLineaTiempo() {
    const timeline = document.getElementById('timeline');
    const eventos = bibliotecaDB.obtenerLineaTiempo();
    
    console.log("⏳ Cargando línea del tiempo del Bicentenario con", eventos.length, "eventos");
    
    // Agrupar eventos por décadas
    const eventosPorDecada = agruparEventosPorDecada(eventos);
    
    // Generar HTML para cada década
    timeline.innerHTML = Object.keys(eventosPorDecada)
        .map(decada => {
            const eventosDecada = eventosPorDecada[decada];
            const decadaInicio = parseInt(decada);
            const decadaFin = decadaInicio + 9;
            
            return `
                <div class="timeline-decada">
                    <div class="timeline-decada-header">
                        <div class="decada-title">Década del ${decadaInicio}</div>
                        <div class="decada-years">${decadaInicio}-${decadaFin}</div>
                    </div>
                    <div class="timeline-event-grid">
                        ${eventosDecada.map(evento => `
                            <div class="timeline-event-item ${evento.tipo}" data-period="${evento.periodo}" data-year="${evento.año}">
                                <div class="event-year">${evento.año}</div>
                                <div class="event-title">${evento.titulo}</div>
                                <div class="event-desc">${evento.descripcion}</div>
                                <div class="event-type">${obtenerEtiquetaTipo(evento.tipo)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        })
        .join('');
    
    // Hacer los eventos clickeables
    document.querySelectorAll('.timeline-event-item').forEach(event => {
        event.addEventListener('click', function() {
            const periodo = this.getAttribute('data-period');
            const año = this.getAttribute('data-year');
            console.log("🕓 Evento seleccionado:", año, "-", periodo);
            cargarRecursosPorPeriodo(periodo);
            
            // Efecto visual de selección
            document.querySelectorAll('.timeline-event-item').forEach(item => {
                item.style.background = '#f8f9fa';
            });
            this.style.background = '#e3f2fd';
        });
    });
}

// FUNCIÓN: Agrupar eventos por década
function agruparEventosPorDecada(eventos) {
    const eventosPorDecada = {};
    
    eventos.forEach(evento => {
        const año = parseInt(evento.año);
        const decada = Math.floor(año / 10) * 10; // 1825 -> 1820, 1952 -> 1950
        
        if (!eventosPorDecada[decada]) {
            eventosPorDecada[decada] = [];
        }
        
        eventosPorDecada[decada].push(evento);
    });
    
    // Ordenar décadas
    return Object.keys(eventosPorDecada)
        .sort((a, b) => a - b)
        .reduce((obj, key) => {
            // Ordenar eventos dentro de cada década
            obj[key] = eventosPorDecada[key].sort((a, b) => a.año - b.año);
            return obj;
        }, {});
}

// FUNCIÓN: Obtener etiqueta para el tipo de evento
function obtenerEtiquetaTipo(tipo) {
    const etiquetas = {
        'militar': '⚔️ Militar',
        'politica': '🏛️ Política',
        'social': '👥 Social',
        'economia': '💰 Economía',
        'revolucion': '🔥 Revolución',
        'territorial': '🗺️ Territorial',
        'fundacion': '🏛️ Fundación',
        'celebración': '🎉 Celebración'
    };
    return etiquetas[tipo] || tipo;
}

// FUNCIÓN: Cargar todos los recursos (sin filtros)
function cargarTodosLosRecursos() {
    console.log("🔍 Cargando todos los recursos...");
    const recursos = bibliotecaDB.buscarRecursos();
    mostrarRecursos(recursos);
}

// FUNCIÓN: Cargar recursos por período específico
function cargarRecursosPorPeriodo(periodo) {
    console.log("📅 Filtrando por período:", periodo);
    
    const recursos = bibliotecaDB.obtenerRecursosPorPeriodo(periodo);
    mostrarRecursos(recursos);
    
    // Actualizar botón activo
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.period-btn[data-period="${periodo}"]`).classList.add('active');
}

// FUNCIÓN: Manejar filtros por tipo (PDF, Video, Texto, Mapa)
function manejarFiltroTipo() {
    // Remover activo de todos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Activar el clickeado
    this.classList.add('active');
    
    const tipo = this.getAttribute('data-type');
    console.log("🎛️ Filtrando por tipo:", tipo);
    
    filtrarRecursos(tipo);
}

// FUNCIÓN: Manejar filtros por período histórico
function manejarFiltroPeriodo() {
    const periodo = this.getAttribute('data-period');
    console.log("🕰️ Filtrando por período:", periodo);
    cargarRecursosPorPeriodo(periodo);
}

// FUNCIÓN: Ejecutar búsqueda desde el input
function ejecutarBusqueda() {
    const termino = document.getElementById('searchInput').value;
    console.log("🔎 Buscando:", termino);
    
    const tipoActivo = document.querySelector('.filter-btn.active').getAttribute('data-type');
    const recursos = bibliotecaDB.buscarRecursos(termino, tipoActivo);
    
    mostrarRecursos(recursos);
}

// FUNCIÓN: Filtrar recursos por tipo
function filtrarRecursos(tipo) {
    const termino = document.getElementById('searchInput').value;
    const recursos = bibliotecaDB.buscarRecursos(termino, tipo);
    mostrarRecursos(recursos);
}

// FUNCIÓN: Mostrar recursos en la grid
function mostrarRecursos(recursos) {
    const grid = document.getElementById('resources-grid');
    
    console.log("📊 Mostrando", recursos.length, "recursos");
    
    if (recursos.length === 0) {
        grid.innerHTML = '<p class="no-results">No se encontraron recursos con los filtros aplicados.</p>';
        // Limpiar estadísticas si no hay resultados
        const existingStats = document.querySelector('.estadisticas');
        if (existingStats) existingStats.remove();
        return;
    }

    // Mostrar estadísticas
    mostrarEstadisticas(recursos);

    // Generar HTML para cada recurso
    grid.innerHTML = recursos.map(recurso => `
        <div class="resource-card" data-type="${recurso.tipo}">
            <div class="resource-type ${recurso.tipo}">${obtenerIconoTipo(recurso.tipo)} ${recurso.tipo.toUpperCase()}</div>
            <h4>${recurso.titulo}</h4>
            <p class="resource-desc">${recurso.descripcion}</p>
            <div class="resource-meta">
                <span class="periodo">${obtenerNombrePeriodo(recurso.periodo)}</span>
                <span class="fecha">${recurso.fecha}</span>
            </div>
            ${generarContenidoRecurso(recurso)}
        </div>
    `).join('');
}

// FUNCIÓN: Generar el contenido específico de cada tipo de recurso
function generarContenidoRecurso(recurso) {
    switch(recurso.tipo) {
        case 'video':
            return `<div class="video-container">
                <iframe src="${recurso.url}" frameborder="0" allowfullscreen></iframe>
            </div>`;
            
        case 'pdf':
            return `<a href="${recurso.url}" target="_blank" class="btn-download">📄 Ver PDF</a>`;
            
        case 'mapa':
            return `<a href="${recurso.url}" target="_blank" class="btn-download">🗺️ Ver Mapa</a>`;
            
        case 'texto':
            return `<div class="texto-content">
                <div class="contenido-texto">${recurso.contenido}</div>
                <button class="btn-ver-mas" onclick="mostrarTextoCompleto(${recurso.id})">📖 Ver más</button>
            </div>`;
            
        default:
            return `<p>Tipo de recurso no reconocido</p>`;
    }
}

// FUNCIÓN: Mostrar texto completo en modal
function mostrarTextoCompleto(idRecurso) {
    const recurso = bibliotecaDB.obtenerRecursoPorId(idRecurso);
    if (recurso) {
        // Crear modal simple
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
        modal.style.zIndex = '10000';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.padding = '2rem';
        
        modal.innerHTML = `
            <div style="background: white; padding: 2rem; border-radius: 10px; max-width: 800px; max-height: 80vh; overflow-y: auto; position: relative;">
                <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 1rem; right: 1rem; background: #e74c3c; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; cursor: pointer;">X</button>
                <h2>${recurso.titulo}</h2>
                <div>${recurso.contenido}</div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
}

// FUNCIÓN: Obtener icono según el tipo de recurso
function obtenerIconoTipo(tipo) {
    const iconos = {
        'pdf': '📄',
        'video': '🎬',
        'texto': '📝',
        'mapa': '🗺️'
    };
    return iconos[tipo] || '📁';
}

// FUNCIÓN: Obtener nombre bonito del período histórico
function obtenerNombrePeriodo(periodo) {
    const periodos = {
        'prehispanico': 'Época Prehispánica',
        'colonial': 'Colonia Española',
        'independencia': 'Independencia',
        'republica': 'República',
        'contemporaneo': 'Época Contemporánea'
    };
    return periodos[periodo] || periodo;
}

// FUNCIÓN: Mostrar estadísticas de recursos
function mostrarEstadisticas(recursos) {
    const statsContainer = document.createElement('div');
    statsContainer.className = 'estadisticas';
    
    const total = recursos.length;
    const porTipo = {
        pdf: recursos.filter(r => r.tipo === 'pdf').length,
        video: recursos.filter(r => r.tipo === 'video').length,
        texto: recursos.filter(r => r.tipo === 'texto').length,
        mapa: recursos.filter(r => r.tipo === 'mapa').length
    };
    
    statsContainer.innerHTML = `
        <div class="stats-card">
            <h4>📊 Estadísticas</h4>
            <p>Total recursos: <strong>${total}</strong></p>
            <p>📄 PDFs: ${porTipo.pdf} | 🎬 Videos: ${porTipo.video}</p>
            <p>📝 Textos: ${porTipo.texto} | 🗺️ Mapas: ${porTipo.mapa}</p>
        </div>
    `;
    
    // Insertar antes de la grid de recursos
    const grid = document.getElementById('resources-grid');
    const existingStats = document.querySelector('.estadisticas');
    
    if (existingStats) {
        existingStats.remove();
    }
    
    grid.parentNode.insertBefore(statsContainer, grid);
}

// Búsqueda en tiempo real
function configurarBusquedaEnTiempoReal() {
    const searchInput = document.getElementById('searchInput');
    let timeoutId;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            if (this.value.length === 0 || this.value.length >= 3) {
                ejecutarBusqueda();
            }
        }, 500);
    });
}

// Modo oscuro
function toggleModoOscuro() {
    document.body.classList.toggle('modo-oscuro');
    const boton = document.getElementById('toggleModo');
    
    if (document.body.classList.contains('modo-oscuro')) {
        boton.textContent = '☀️ Modo Claro';
        boton.style.background = '#34495e';
        boton.style.color = 'white';
        boton.style.border = '2px solid #3498db';
    } else {
        boton.textContent = '🌙 Modo Oscuro';
        boton.style.background = 'rgba(255,255,255,0.9)';
        boton.style.color = '#333';
        boton.style.border = 'none';
    }
    
    console.log("🎨 Modo oscuro:", document.body.classList.contains('modo-oscuro'));
}

// Scroll infinito
function manejarScrollInfinito() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    
    if (scrollTop + clientHeight >= scrollHeight - 100) {
        console.log("📜 Cargando más recursos...");
    }
}

// Hacer la función global para el modal
window.mostrarTextoCompleto = mostrarTextoCompleto;