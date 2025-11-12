// js/maps.js - SISTEMA DE MAPAS INTERACTIVOS

class MapaHistorico {
    constructor() {
        this.mapa = null;
        this.marcadores = [];
        this.capas = {};
        this.init();
    }

    init() {
        console.log("🗺️ Inicializando sistema de mapas...");
        this.crearMapaBase();
        this.configurarEventListeners();
    }

    crearMapaBase() {
        // Definir límites de América del Sur
        const southAmericaBounds = L.latLngBounds(
            L.latLng(-55, -85),  // Esquina suroeste (Chile/Argentina)
            L.latLng(15, -30)    // Esquina noreeste (Norte de Brasil)
        );

        // Crear mapa centrado en Bolivia con límites
        this.mapa = L.map('mapa-histórico', {
            center: [-16.5, -64.5],
            zoom: 4,
            minZoom: 3,
            maxZoom: 8,
            maxBounds: southAmericaBounds,
            maxBoundsViscosity: 1.0  // Fuerza a mantenerse dentro de los límites
        });

        // Capa base de OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(this.mapa);

        // Establecer los límites de la vista
        this.mapa.setMaxBounds(southAmericaBounds);

        console.log("✅ Mapa base creado - Vista: América del Sur");
    }

    configurarEventListeners() {
        // Botones de navegación de mapas
        document.querySelectorAll('.mapa-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tipoMapa = e.target.getAttribute('data-mapa');
                this.cambiarMapa(tipoMapa);
            });
        });
    }

    cambiarMapa(tipoMapa) {
        console.log("🔄 Cambiando a mapa:", tipoMapa);
        
        // Actualizar botones activos
        document.querySelectorAll('.mapa-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-mapa="${tipoMapa}"]`).classList.add('active');

        // Limpiar marcadores anteriores
        this.limpiarMarcadores();

        // Cargar el mapa específico
        switch(tipoMapa) {
            case 'prehispanico':
                this.cargarMapaPrehispanico();
                break;
            case 'colonial':
                this.cargarMapaColonial();
                break;
            case 'independencia':
                this.cargarMapaIndependencia();
                break;
            case 'guerra-pacifico':
                this.cargarMapaGuerraPacifico();
                break;
            case 'actual':
                this.cargarMapaActual();
                break;
        }
    }

    limpiarMarcadores() {
        this.marcadores.forEach(marker => {
            this.mapa.removeLayer(marker);
        });
        this.marcadores = [];
    }

    cargarMapaPrehispanico() {
        // Ajustar vista del mapa para América del Sur
        this.mapa.setView([-16.5, -64.5], 4);

        // Marcadores para culturas prehispánicas
        const culturas = [
            {
                nombre: "Imperio Tiwanaku",
                posicion: [-16.5547, -68.6734],
                periodo: "300 d.C. - 1150 d.C.",
                descripcion: "Civilización precolombina importante en los Andes, centro espiritual y político.",
                logros: "Arquitectura monumental, agricultura avanzada, sistema de creencias complejo"
            },
            {
                nombre: "Cultura Moxos",
                posicion: [-15.5, -65.0],
                periodo: "1000 d.C. - 1400 d.C.",
                descripcion: "Civilización de las llanuras benianas, conocida por sus lomas de tierra.",
                logros: "Sistemas de tierraplenes, canales, agricultura en humedales"
            },
            {
                nombre: "Señoríos Aymaras",
                posicion: [-16.2, -68.4],
                periodo: "1150 d.C. - 1450 d.C.",
                descripcion: "Confederación de reinos aymaras antes de la conquista inca.",
                logros: "Organización política descentralizada, textilería avanzada"
            },
            {
                nombre: "Imperio Inca",
                posicion: [-14.0, -71.0],
                periodo: "1438 d.C. - 1533 d.C.",
                descripcion: "Imperio que se expandió hasta el norte de Argentina, Chile y Bolivia.",
                logros: "Red vial (Qhapaq Ñan), sistema de administración, agricultura en terrazas"
            }
        ];

        this.agregarMarcadoresCulturales(culturas, '#8e44ad');
        this.actualizarLeyenda('Culturas Prehispánicas', 'prehispanico');
    }

    cargarMapaColonial() {
        this.mapa.setView([-16.5, -64.5], 4);

        const centrosColoniales = [
            {
                nombre: "Potosí - Cerro Rico",
                posicion: [-19.5892, -65.7533],
                periodo: "1545 - 1825",
                descripcion: "Mayor productor de plata del mundo colonial, motor económico del Virreinato.",
                importancia: "Financió el imperio español por siglos"
            },
            {
                nombre: "Audiencia de Charcas",
                posicion: [-19.0478, -65.2594],
                periodo: "1559 - 1825",
                descripcion: "Centro administrativo colonial, actual Sucre.",
                importancia: "Sede de la Real Audiencia de Charcas"
            },
            {
                nombre: "Camino Real",
                posicion: [-17.8, -65.5],
                periodo: "Siglos XVI-XIX",
                descripcion: "Ruta comercial que conectaba Potosí con el Pacífico.",
                importancia: "Ruta vital para el comercio de plata"
            },
            {
                nombre: "Virreinato del Perú",
                posicion: [-12.0, -77.0],
                periodo: "1542 - 1824",
                descripcion: "Virreinato al que pertenecía el Alto Perú (Bolivia).",
                importancia: "Entidad administrativa colonial"
            }
        ];

        this.agregarMarcadoresCulturales(centrosColoniales, '#e74c3c');
        this.actualizarLeyenda('Periodo Colonial', 'colonial');
    }

    cargarMapaIndependencia() {
        this.mapa.setView([-16.5, -64.5], 5);

        const batallas = [
            {
                nombre: "Batalla de Ayacucho",
                posicion: [-13.0425, -74.1353],
                periodo: "9 de diciembre, 1824",
                descripcion: "Batalla decisiva que aseguró la independencia de Sudamérica.",
                resultado: "Victoria patriota, fin del dominio español"
            },
            {
                nombre: "Independencia de Bolivia",
                posicion: [-19.0478, -65.2594],
                periodo: "6 de agosto, 1825",
                descripcion: "Declaración de independencia en la Casa de la Libertad, Sucre.",
                resultado: "Nacimiento de la República de Bolivia"
            },
            {
                nombre: "Batalla de Tumusla",
                posicion: [-19.5, -64.5],
                periodo: "1 de abril, 1825",
                descripcion: "Última batalla por la independencia del Alto Perú.",
                resultado: "Victoria patriota decisiva"
            }
        ];

        this.agregarMarcadoresCulturales(batallas, '#3498db');
        this.actualizarLeyenda('Independencia', 'independencia');
    }

    cargarMapaGuerraPacifico() {
        this.mapa.setView([-20.0, -69.0], 5);

        const territorios = [
            {
                nombre: "Antofagasta",
                posicion: [-23.65, -70.4],
                periodo: "1879 - 1884",
                descripcion: "Puerto principal perdido en la guerra, rico en salitre.",
                consecuencia: "Pérdida del litoral boliviano"
            },
            {
                nombre: "Cobija",
                posicion: [-22.55, -70.25],
                periodo: "1879 - 1884",
                descripcion: "Antiguo puerto boliviano en el Pacífico.",
                consecuencia: "Bolivia se convierte en país sin mar"
            },
            {
                nombre: "Desierto de Atacama",
                posicion: [-22.0, -69.0],
                periodo: "Zona en disputa",
                descripcion: "Territorio rico en recursos naturales en conflicto.",
                consecuencia: "Pérdida de territorio y recursos"
            },
            {
                nombre: "Litoral Boliviano",
                posicion: [-21.5, -70.0],
                periodo: "Antes de 1879",
                descripcion: "400 km de costa que Bolivia poseía antes de la guerra.",
                consecuencia: "Acceso soberano al Océano Pacífico perdido"
            }
        ];

        this.agregarMarcadoresCulturales(territorios, '#f39c12');
        this.actualizarLeyenda('Guerra del Pacífico', 'guerra-pacifico');
    }

    cargarMapaActual() {
        this.mapa.setView([-16.5, -64.5], 4);
        
        const departamentos = [
            {
                nombre: "La Paz",
                posicion: [-16.5, -68.15],
                descripcion: "Sede de gobierno, ciudad más poblada de Bolivia.",
                caracteristicas: "Altitud: 3640msnm, Cultura Aymara"
            },
            {
                nombre: "Santa Cruz",
                posicion: [-17.8, -63.18],
                descripcion: "Departamento más extenso, motor económico del país.",
                caracteristicas: "Clima tropical, agricultura, industria"
            },
            {
                nombre: "Cochabamba",
                posicion: [-17.38, -66.16],
                descripcion: "Valle central, conocido como la 'Ciudad Jardín'.",
                caracteristicas: "Clima templado, producción agrícola"
            },
            {
                nombre: "Sucre",
                posicion: [-19.0478, -65.2594],
                descripcion: "Capital constitucional de Bolivia.",
                caracteristicas: "Ciudad histórica, arquitectura colonial"
            },
            {
                nombre: "Potosí",
                posicion: [-19.5892, -65.7533],
                descripcion: "Ciudad histórica minera, Patrimonio de la Humanidad.",
                caracteristicas: "Cerro Rico, minería de plata"
            }
        ];

        this.agregarMarcadoresCulturales(departamentos, '#27ae60');
        this.actualizarLeyenda('Bolivia Actual', 'actual');
    }

    agregarMarcadoresCulturales(datos, color) {
        datos.forEach(cultura => {
            const icono = L.divIcon({
                className: 'historical-marker',
                html: `<div style="
                    background-color: ${color}; 
                    width: 20px; 
                    height: 20px; 
                    border-radius: 50%; 
                    border: 3px solid white;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                    cursor: pointer;
                "></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });

            const marcador = L.marker(cultura.posicion, { icon: icono })
                .addTo(this.mapa)
                .bindPopup(`
                    <div style="min-width: 250px;">
                        <h3>${cultura.nombre}</h3>
                        <p><strong>Periodo:</strong> ${cultura.periodo || 'Actual'}</p>
                        <p>${cultura.descripcion}</p>
                        ${cultura.logros ? `<p><strong>Logros:</strong> ${cultura.logros}</p>` : ''}
                        ${cultura.importancia ? `<p><strong>Importancia:</strong> ${cultura.importancia}</p>` : ''}
                        ${cultura.consecuencia ? `<p><strong>Consecuencia:</strong> ${cultura.consecuencia}</p>` : ''}
                        ${cultura.caracteristicas ? `<p><strong>Características:</strong> ${cultura.caracteristicas}</p>` : ''}
                        ${cultura.resultado ? `<p><strong>Resultado:</strong> ${cultura.resultado}</p>` : ''}
                    </div>
                `);

            this.marcadores.push(marcador);
        });
    }

    actualizarLeyenda(titulo, tipo) {
        const leyenda = document.getElementById('leyenda-contenido');
        let contenido = '';

        switch(tipo) {
            case 'prehispanico':
                contenido = `
                    <div class="leyenda-item">
                        <div class="leyenda-color" style="background: #8e44ad;"></div>
                        <span>Centros Culturales Prehispánicos</span>
                    </div>
                    <p><strong>Civilizaciones antiguas</strong> que habitaron el territorio boliviano antes de la llegada de los españoles.</p>
                `;
                break;
            case 'colonial':
                contenido = `
                    <div class="leyenda-item">
                        <div class="leyenda-color" style="background: #e74c3c;"></div>
                        <span>Centros Coloniales Españoles</span>
                    </div>
                    <p><strong>Asentamientos y rutas</strong> durante el periodo del Virreinato del Perú.</p>
                `;
                break;
            case 'independencia':
                contenido = `
                    <div class="leyenda-item">
                        <div class="leyenda-color" style="background: #3498db;"></div>
                        <span>Batallas y Eventos Independentistas</span>
                    </div>
                    <p><strong>Lugares clave</strong> en la lucha por la independencia de Bolivia.</p>
                `;
                break;
            case 'guerra-pacifico':
                contenido = `
                    <div class="leyenda-item">
                        <div class="leyenda-color" style="background: #f39c12;"></div>
                        <span>Territorios Perdidos</span>
                    </div>
                    <p><strong>Antiguo litoral boliviano</strong> perdido durante la Guerra del Pacífico (1879-1884).</p>
                `;
                break;
            case 'actual':
                contenido = `
                    <div class="leyenda-item">
                        <div class="leyenda-color" style="background: #27ae60;"></div>
                        <span>Departamentos de Bolivia</span>
                    </div>
                    <p><strong>División política actual</strong> de los 9 departamentos de Bolivia.</p>
                `;
                break;
        }

        leyenda.innerHTML = contenido;
    }
}

// Inicializar el mapa cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
    window.mapaHistorico = new MapaHistorico();
});