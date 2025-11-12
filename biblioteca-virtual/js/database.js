// js/database.js - BASE DE DATOS

class BibliotecaDatabase {
    constructor() {
        this.recursos = [];
        this.eventosTimeline = [];
        this.init();
    }

    init() {
        console.log("🔄 Inicializando base de datos...");
        this.cargarDatosEjemplo();
    }

    cargarDatosEjemplo() {
        // Datos de ejemplo para Ciencias Sociales
        this.recursos = [
            {
                id: 1,
                titulo: "Culturas Prehispánicas de Bolivia",
                tipo: "pdf",
                periodo: "prehispanico",
                materia: "sociales",
                descripcion: "Documento sobre Tiwanaku, Moxos y culturas ancestrales",
                url: "assets/documents/culturas-prehispanicas.pdf",
                fecha: "1400"
            },
            {
                id: 2,
                titulo: "La Colonización Española",
                tipo: "texto",
                periodo: "colonial", 
                materia: "sociales",
                descripcion: "Análisis del periodo colonial en Bolivia",
                contenido: "La colonización española transformó completamente la estructura social y económica del territorio boliviano. Los españoles establecieron un sistema de encomiendas y mitas que explotó la mano de obra indígena, especialmente en las minas de Potosí. Este periodo vio la fusión de culturas, la imposición del catolicismo y la reorganización territorial que sentaría las bases para la futura República de Bolivia.",
                fecha: "1532"
            },
            {
                id: 3,
                titulo: "La Independencia de Bolivia",
                tipo: "video",
                periodo: "independencia",
                materia: "sociales", 
                descripcion: "Documental sobre la lucha por la independencia",
                url: "https://www.youtube.com/embed/ejemplo",
                fecha: "1825"
            },
            {
                id: 4,
                titulo: "Guerra del Pacífico - Mapa Histórico",
                tipo: "mapa",
                periodo: "republica",
                materia: "sociales",
                descripcion: "Mapa interactivo del conflicto con Chile",
                url: "assets/documents/mapa-guerra-pacifico.pdf",
                fecha: "1879"
            },
            {
                id: 5,
                titulo: "Revolución Nacional de 1952",
                tipo: "texto",
                periodo: "contemporaneo",
                materia: "sociales",
                descripcion: "Análisis del proceso revolucionario",
                contenido: "La Revolución Nacional de 1952 marcó un punto de inflexión en la historia boliviana. Liderada por el MNR, esta revolución implementó reformas fundamentales como el voto universal, la reforma agraria y la nacionalización de las minas. Estos cambios transformaron la estructura social del país y sentaron las bases del Estado boliviano moderno, redistribuyendo el poder político y económico.",
                fecha: "1952"
            },
            {
                id: 6,
                titulo: "Imperio Tiwanaku - Arquitectura y Cultura",
                tipo: "pdf",
                periodo: "prehispanico",
                materia: "sociales",
                descripcion: "Estudio sobre la civilización Tiwanaku",
                url: "assets/documents/tiwanaku-arquitectura.pdf",
                fecha: "800"
            },
            {
                id: 7,
                titulo: "Potosí y la Economía Colonial",
                tipo: "texto",
                periodo: "colonial",
                materia: "sociales",
                descripcion: "El rol de Potosí en la economía mundial",
                contenido: "Potosí, con su Cerro Rico, se convirtió en el mayor productor de plata del mundo durante el periodo colonial. La plata potosina financió el imperio español y circuló por Europa, Asia y América. La mita, sistema de trabajo forzado, movilizó a miles de indígenas para extraer el mineral, creando una de las ciudades más pobladas del mundo en su época.",
                fecha: "1650"
            },
            {
                id: 8,
                titulo: "Mapa de Culturas Prehispánicas",
                tipo: "mapa",
                periodo: "prehispanico",
                materia: "sociales",
                descripcion: "Distribución geográfica de las culturas antiguas",
                url: "assets/documents/mapa-culturas-prehispanicas.pdf",
                fecha: "1200"
            },
            {
                id: 9,
                titulo: "Documental: Guerra del Chaco",
                tipo: "video",
                periodo: "contemporaneo",
                materia: "sociales",
                descripcion: "Conflicto entre Bolivia y Paraguay",
                url: "https://www.youtube.com/embed/guerra-chaco",
                fecha: "1932"
            },
            {
                id: 10,
                titulo: "Reformas Liberales del Siglo XIX",
                tipo: "pdf",
                periodo: "republica",
                materia: "sociales",
                descripcion: "Análisis de las reformas de la época republicana",
                url: "assets/documents/reformas-liberales.pdf",
                fecha: "1899"
            },
            {
                id: 11,
                titulo: "Proceso de Independencia 1809-1825",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Análisis completo del proceso independentista boliviano",
                contenido: `<div class="contenido-historia">
                    <h2>Proceso de Independencia de Bolivia (1809-1825)</h2>
                    
                    <div class="seccion-historia">
                        <h3>🎯 Antecedentes y Causas</h3>
                        <p>El proceso independentista boliviano se desarrolló en el contexto de las <strong>guerras de independencia hispanoamericanas</strong>, influenciado por múltiples factores internos y externos.</p>
                    </div>

                    <div class="seccion-historia">
                        <h3>📅 1809 - Primeros Gritos Libertarios</h3>
                        <div class="evento-destacado">
                            <h4>16 de Julio de 1809 - Revolución de La Paz</h4>
                            <p>Liderada por <strong>Pedro Domingo Murillo</strong>, fue el primer grito libertario de América del Sur. Los revolucionarios formaron una junta Tuitiva y declararon:</p>
                            <blockquote>"Compatriotas: hasta aquí hemos tolerado una especie de destierro en el seno mismo de nuestra patria... Ya es tiempo, pues, de sacudir yugo tan funesto."</blockquote>
                        </div>
                        
                        <div class="evento-destacado">
                            <h4>25 de Mayo de 1809 - Revolución de Chuquisaca</h4>
                            <p>En la actual Sucre, se formó la primera junta autónoma que destituyó al presidente de la Real Audiencia de Charcas.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>⚔️ 1810-1815 - Luchas y Resistencia</h3>
                        <p>Periodo caracterizado por constantes enfrentamientos entre realistas y patriotas:</p>
                        
                        <div class="batalla-item">
                            <h4>Batalla de Huaqui (20 de junio de 1811)</h4>
                            <p><strong>Resultado:</strong> Victoria realista</p>
                            <p><strong>Consecuencia:</strong> Los patriotas fueron derrotados por el ejército del Virrey del Perú</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Batalla de Sipe-Sipe (29 de noviembre de 1815)</h4>
                            <p><strong>Resultado:</strong> Victoria realista decisiva</p>
                            <p><strong>Consecuencia:</strong> El Alto Perú permaneció bajo control realista hasta 1824</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎖️ 1824-1825 - La Liberación Final</h3>
                        
                        <div class="evento-destacado">
                            <h4>Batalla de Ayacucho (9 de diciembre de 1824)</h4>
                            <p><strong>Líder patriota:</strong> Antonio José de Sucre</p>
                            <p><strong>Significado:</strong> Victoria decisiva que aseguró la independencia de Sudamérica</p>
                            <p>Tras esta batalla, Sucre avanzó hacia el Alto Perú para liberar el territorio.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Asamblea Deliberante (julio de 1825)</h4>
                            <p>Reunida en Chuquisaca (actual Sucre) para decidir el futuro del Alto Perú:</p>
                            <ul>
                                <li>48 representantes de las provincias altoperuanas</li>
                                <li>Debate entre unirse al Perú o a Argentina, o formar un estado independiente</li>
                                <li>Decisión final: crear una nación soberana e independiente</li>
                            </ul>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🇧🇴 6 de Agosto de 1825 - Fundación de Bolivia</h3>
                        <div class="fundacion-info">
                            <p><strong>Lugar:</strong> Salón de la Independencia, Casa de la Libertad (Sucre)</p>
                            <p><strong>Acta de Independencia:</strong> Redactada por José Mariano Serrano</p>
                            <p><strong>Nombre del país:</strong> República de Bolívar (luego cambiado a Bolivia)</p>
                            <p><strong>Primer presidente:</strong> Simón Bolívar (aunque gobernó desde Lima)</p>
                            <p><strong>Primer presidente residente:</strong> Antonio José de Sucre (1826-1828)</p>
                        </div>
                    </div>
                </div>`,
                fecha: "1809-1825"
            },
            {
                id: 12,
                titulo: "Biografías de Próceres Independentistas",
                tipo: "texto", 
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Vidas y contribuciones de los héroes de la independencia",
                contenido: `<div class="biografias-container">
                    <h2>👥 Próceres de la Independencia Boliviana</h2>
                    
                    <div class="biografia-card">
                        <h3>Pedro Domingo Murillo (1757-1810)</h3>
                        <p><strong>Rol:</strong> Líder de la Revolución de La Paz de 1809</p>
                        <p><strong>Frase célebre:</strong> "La tea que dejo encendida nadie la podrá apagar"</p>
                        <p><strong>Final:</strong> Ejecutado por los realistas el 29 de enero de 1810</p>
                    </div>

                    <div class="biografia-card">
                        <h3>Antonio José de Sucre (1795-1830)</h3>
                        <p><strong>Rol:</strong> Libertador del Alto Perú, primer presidente de Bolivia</p>
                        <p><strong>Logros:</strong> Victorioso en Ayacucho, organizador del nuevo estado</p>
                        <p><strong>Legado:</strong> Conocido como el "Gran Mariscal de Ayacucho"</p>
                    </div>

                    <div class="biografia-card">
                        <h3>Juana Azurduy de Padilla (1780-1862)</h3>
                        <p><strong>Rol:</strong> Lídera guerrillera en la lucha independentista</p>
                        <p><strong>Logros:</strong> Comandó batallas importantes junto a su esposo</p>
                        <p><strong>Reconocimiento:</strong> Ascendida a Generala post mortem</p>
                    </div>

                    <div class="biografia-card">
                        <h3>Manuel Ascencio Padilla (1774-1816)</h3>
                        <p><strong>Rol:</strong> Líder guerrillero en Chuquisaca y Cochabamba</p>
                        <p><strong>Contribución:</strong> Organizó la resistencia popular</p>
                        <p><strong>Final:</strong> Muerto en combate en 1816</p>
                    </div>
                </div>`,
                fecha: "1809-1825"
            },
            {
                id: 13,
                titulo: "Mapa del Proceso Independentista",
                tipo: "mapa",
                periodo: "independencia",
                materia: "sociales", 
                descripcion: "Mapa interactivo de batallas y movimientos independentistas",
                url: "assets/documents/mapa-independencia.pdf",
                fecha: "1809-1825"
            },
            // ========== NUEVOS RECURSOS - INDEPENDENCIA 1825 ==========
            {
                id: 14,
                titulo: "Antecedentes de la Independencia de Bolivia (1809-1824)",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Contexto histórico y causas que llevaron a la independencia boliviana",
                contenido: `<div class="contenido-historia">
                    <h2>📜 Antecedentes de la Independencia de Bolivia (1809-1824)</h2>
                    
                    <div class="seccion-historia">
                        <h3>🎯 Contexto Histórico</h3>
                        <p>El proceso independentista boliviano se desarrolló en el marco de las <strong>guerras de independencia hispanoamericanas</strong>, influenciado por múltiples factores internos y externos.</p>
                    </div>

                    <div class="seccion-historia">
                        <h3>⚡ Causas Inmediatas</h3>
                        <div class="evento-destacado">
                            <h4>Invasión Napoleónica a España (1808)</h4>
                            <p>La ocupación francesa de España debilitó la autoridad colonial y creó un vacío de poder que aprovecharon los criollos americanos.</p>
                        </div>
                        
                        <div class="evento-destacado">
                            <h4>Revolución de La Paz (16 de julio de 1809)</h4>
                            <p>Liderada por <strong>Pedro Domingo Murillo</strong>, fue el primer grito libertario de América del Sur. Los revolucionarios formaron la Junta Tuitiva.</p>
                            <blockquote>"Compatriotas: hasta aquí hemos tolerado una especie de destierro en el seno mismo de nuestra patria... Ya es tiempo, pues, de sacudir yugo tan funesto."</blockquote>
                        </div>

                        <div class="evento-destacado">
                            <h4>Revolución de Chuquisaca (25 de mayo de 1809)</h4>
                            <p>En la actual Sucre, se formó la primera junta autónoma que destituyó al presidente de la Real Audiencia de Charcas.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🌍 Influencias Externas</h3>
                        <ul>
                            <li><strong>Independencia de Estados Unidos (1776)</strong> - Modelo republicano</li>
                            <li><strong>Revolución Francesa (1789)</strong> - Ideas de libertad e igualdad</li>
                            <li><strong>Independencia de Haití (1804)</strong> - Primer estado independiente</li>
                            <li><strong>Revoluciones hispanoamericanas</strong> - Efecto dominó</li>
                        </ul>
                    </div>

                    <div class="seccion-historia">
                        <h3>💎 Factores Internos</h3>
                        <div class="batalla-item">
                            <h4>Tensiones Sociales</h4>
                            <p>División entre peninsulares, criollos, mestizos e indígenas. Los criollos buscaban mayor participación política.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Factores Económicos</h4>
                            <p>El Alto Perú era una región rica en minerales (especialmente plata de Potosí), pero la corona española controlaba los beneficios.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Rebeliones Indígenas</h4>
                            <p>Levantamientos como los de <strong>Túpac Katari (1781)</strong> y <strong>Túpac Amaru II</strong> mostraron el descontento social.</p>
                        </div>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Período:</strong> 1809-1824</p>
                        <p><strong>Importancia:</strong> Establece las bases del proceso independentista boliviano</p>
                    </div>
                </div>`,
                fecha: "1809-1824"
            },
            {
                id: 15,
                titulo: "Guerra de la Independencia - Conflictos Armados",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Batallas y enfrentamientos militares durante el proceso independentista",
                contenido: `<div class="contenido-historia">
                    <h2>⚔️ Guerra de la Independencia - Conflictos Armados</h2>
                    
                    <div class="seccion-historia">
                        <h3>🔰 Primera Fase: Revoluciones (1809-1810)</h3>
                        
                        <div class="batalla-item">
                            <h4>Revuelta de La Paz - Julio 1809</h4>
                            <p><strong>Líderes:</strong> Pedro Domingo Murillo, Victorio García Lanza</p>
                            <p><strong>Resultado:</strong> Creación de la Junta Tuitiva, ejecución de los líderes</p>
                            <p><strong>Significado:</strong> Primer grito libertario en América del Sur</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Revuelta de Chuquisaca - Mayo 1809</h4>
                            <p><strong>Líderes:</strong> Bernardo Monteagudo, Jaime Zudáñez</p>
                            <p><strong>Resultado:</strong> Formación de junta autónoma</p>
                            <p><strong>Significado:</strong> Primer movimiento autonomista</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎖️ Segunda Fase: Guerrillas (1811-1816)</h3>
                        
                        <div class="batalla-item">
                            <h4>Batalla de Huaqui - 20 junio 1811</h4>
                            <p><strong>Líder patriota:</strong> Antonio González Balcarce</p>
                            <p><strong>Líder realista:</strong> José Manuel de Goyeneche</p>
                            <p><strong>Resultado:</strong> Victoria realista</p>
                            <p><strong>Consecuencia:</strong> Los patriotas son derrotados por el ejército del Virrey del Perú</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Batalla de Sipe-Sipe - 29 noviembre 1815</h4>
                            <p><strong>Líder patriota:</strong> José Rondeau</p>
                            <p><strong>Líder realista:</strong> Joaquín de la Pezuela</p>
                            <p><strong>Resultado:</strong> Victoria realista decisiva</p>
                            <p><strong>Consecuencia:</strong> El Alto Perú permaneció bajo control realista hasta 1824</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🏆 Tercera Fase: Liberación (1824-1825)</h3>
                        
                        <div class="batalla-item">
                            <h4>Batalla de Ayacucho - 9 diciembre 1824</h4>
                            <p><strong>Líder patriota:</strong> Antonio José de Sucre</p>
                            <p><strong>Líder realista:</strong> José de la Serna</p>
                            <p><strong>Resultado:</strong> Victoria patriota decisiva</p>
                            <p><strong>Consecuencia:</strong> Fin del dominio español en Sudamérica</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Batalla de Tumusla - 1 abril 1825</h4>
                            <p><strong>Líder patriota:</strong> Carlos Medinaceli</p>
                            <p><strong>Líder realista:</strong> Pedro Antonio Olañeta</p>
                            <p><strong>Resultado:</strong> Victoria patriota</p>
                            <p><strong>Consecuencia:</strong> Última batalla por la independencia del Alto Perú</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>👥 Guerrillas y Líderes Locales</h3>
                        
                        <div class="evento-destacado">
                            <h4>Manuel Ascencio Padilla</h4>
                            <p>Líder guerrillero en Chuquisaca y Cochabamba, organizó la resistencia popular.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Juana Azurduy de Padilla</h4>
                            <p>Lídera guerrillera que comandó batallas importantes junto a su esposo.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Ignacio Warnes</h4>
                            <p>Líder en Santa Cruz de la Sierra, defendió la región de incursiones realistas.</p>
                        </div>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Período:</strong> 1809-1825</p>
                        <p><strong>Importancia:</strong> Describe los conflictos armados que llevaron a la independencia</p>
                    </div>
                </div>`,
                fecha: "1809-1825"
            },
            {
                id: 16,
                titulo: "Asamblea Deliberante - Proceso Fundacional 1825",
                tipo: "texto", 
                periodo: "independencia",
                materia: "sociales",
                descripcion: "La asamblea que decidió la creación de la República de Bolivia",
                contenido: `<div class="contenido-historia">
                    <h2>🏛️ Asamblea Deliberante - Proceso Fundacional 1825</h2>
                    
                    <div class="seccion-historia">
                        <h3>📋 Convocatoria y Composición</h3>
                        <p>La <strong>Asamblea Deliberante</strong> se reunió en Chuquisaca (actual Sucre) entre julio y agosto de 1825, convocada por Antonio José de Sucre.</p>
                        
                        <div class="evento-destacado">
                            <h4>Composición de la Asamblea</h4>
                            <ul>
                                <li><strong>48 representantes</strong> de las provincias altoperuanas</li>
                                <li>Delegados de La Paz, Cochabamba, Potosí, Chuquisaca y Santa Cruz</li>
                                <li>Presidida por <strong>José Mariano Serrano</strong></li>
                                <li>Secretarios: <strong>José Ignacio de Sanjines</strong> y <strong>Manuel María Urcullu</strong></li>
                            </ul>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>💬 Debate Fundamental</h3>
                        <p>La asamblea debatió tres opciones para el futuro del Alto Perú:</p>
                        
                        <div class="batalla-item">
                            <h4>Opción 1: Unirse al Perú</h4>
                            <p><strong>Argumentos:</strong> Históricos lazos con el Virreinato del Perú, similitudes culturales</p>
                            <p><strong>Representantes:</strong> Minoría en la asamblea</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Opción 2: Unirse a las Provincias Unidas del Río de la Plata</h4>
                            <p><strong>Argumentos:</strong> Participación en las guerras de independencia argentinas</p>
                            <p><strong>Representantes:</strong> Grupo minoritario</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Opción 3: Crear un Estado Independiente</h4>
                            <p><strong>Argumentos:</strong> Identidad propia, experiencias históricas diferentes, recursos suficientes</p>
                            <p><strong>Representantes:</strong> <strong>MAYORÍA DECISIVA</strong></p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>📜 Decisiones Clave</h3>
                        
                        <div class="evento-destacado">
                            <h4>Declaración de Independencia - 6 de agosto de 1825</h4>
                            <p>La asamblea declaró solemnemente la independencia del Alto Perú, creando una nueva nación soberana.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Nombre de la República</h4>
                            <p>Se decidió nombrar al nuevo país <strong>"República de Bolívar"</strong> en honor a Simón Bolívar, aunque posteriormente se simplificó a <strong>"Bolivia"</strong>.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Forma de Gobierno</h4>
                            <p>Se estableció una <strong>república representativa</strong> con división de poderes.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎖️ Reconocimientos y Homenajes</h3>
                        <ul>
                            <li>Se otorgó a <strong>Simón Bolívar</strong> el título de <strong>"Padre de la Patria"</strong></li>
                            <li><strong>Antonio José de Sucre</strong> fue designado como primer mandatario</li>
                            <li>Se acuñó la primera moneda nacional</li>
                            <li>Se diseñó el primer escudo nacional</li>
                        </ul>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Fecha:</strong> Julio-Agosto 1825</p>
                        <p><strong>Lugar:</strong> Casa de la Libertad, Sucre</p>
                        <p><strong>Importancia:</strong> Acto fundacional de la República de Bolivia</p>
                    </div>
                </div>`,
                fecha: "1825"
            },
            {
                id: 17,
                titulo: "Acta de Independencia - Documento Fundacional",
                tipo: "texto",
                periodo: "independencia", 
                materia: "sociales",
                descripcion: "Texto completo y análisis del Acta de Independencia de Bolivia",
                contenido: `<div class="contenido-historia">
                    <h2>🇧🇴 Acta de Independencia - Documento Fundacional</h2>
                    
                    <div class="seccion-historia">
                        <h3>📜 El Documento Histórico</h3>
                        <p>El <strong>Acta de Independencia</strong> fue redactada el 6 de agosto de 1825 en la Casa de la Libertad de Chuquisaca, marcando el nacimiento oficial de Bolivia.</p>
                        
                        <div class="evento-destacado">
                            <h4>Características del Documento</h4>
                            <ul>
                                <li><strong>Redactor principal:</strong> José Mariano Serrano</li>
                                <li><strong>Lenguaje:</strong> Español formal del siglo XIX</li>
                                <li><strong>Estilo:</strong> Solemne y jurídico</li>
                                <li><strong>Firmantes:</strong> 48 representantes de las provincias</li>
                            </ul>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>📝 Contenido del Acta</h3>
                        
                        <div class="evento-destacado">
                            <h4>Preámbulo y Fundamentos</h4>
                            <blockquote>
                                "El mundo sabe que el Alto Perú ha sido en el continente de América el ara donde se vertió la primera sangre de los libres y la tierra donde existe la tumba del último de los tiranos."
                            </blockquote>
                            <p>El documento comienza reconociendo el sacrificio de los mártires de la independencia.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Declaración Principal</h4>
                            <blockquote>
                                "Las provincias del Alto Perú, firmes y unánimes en tan justa y magnánima resolución, protestan a la faz de la tierra entera, que su voluntad irrevocable es gobernarse por sí mismas y ser regidas por la constitución, leyes y autoridades que ellas mismas se dieren."
                            </blockquote>
                        </div>

                        <div class="evento-destacado">
                            <h4>Artículos Fundamentales</h4>
                            <ol>
                                <li>Declaración de independencia absoluta</li>
                                <li>Establecimiento de un gobierno republicano</li>
                                <li>División de poderes del Estado</li>
                                <li>Reconocimiento a los libertadores</li>
                                <li>Designación del nombre "Bolívar" para la nueva república</li>
                            </ol>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🏛️ Firmantes del Acta</h3>
                        <p>Los 48 representantes que rubricaron el documento incluían:</p>
                        
                        <div class="batalla-item">
                            <h4>Delegados por Provincia</h4>
                            <p><strong>Chuquisaca:</strong> José Mariano Serrano, Manuel María Urcullu</p>
                            <p><strong>La Paz:</strong> José Miguel Lanza, José Ballivián</p>
                            <p><strong>Cochabamba:</strong> Manuel Aniceto Padilla, Francisco Palazuelos</p>
                            <p><strong>Potosí:</strong> Casimiro Olañeta, José Ignacio de Sanjines</p>
                            <p><strong>Santa Cruz:</strong> Antonio Vicente Seoane, Angel Mariano Moscoso</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎉 Ceremonia de Firma</h3>
                        <p>La firma del acta fue una ceremonia solemne que incluyó:</p>
                        <ul>
                            <li>Misa Te Deum en la Catedral de Chuquisaca</li>
                            <li>Salvas de artillería y repique de campanas</li>
                            <li>Proclamación pública en la Plaza Mayor</li>
                            <li>Festejos populares en todas las ciudades</li>
                        </ul>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Fecha:</strong> 6 de agosto de 1825</p>
                        <p><strong>Lugar:</strong> Casa de la Libertad, Sucre</p>
                        <p><strong>Importancia:</strong> Documento fundacional de la nación boliviana</p>
                    </div>
                </div>`,
                fecha: "1825"
            },
            {
                id: 18,
                titulo: "Personajes Principales de la Independencia",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Biografías de los próceres y protagonistas del proceso independentista",
                contenido: `<div class="contenido-historia">
                    <h2>👥 Personajes Principales de la Independencia</h2>
                    
                    <div class="biografias-container">
                        <div class="biografia-card">
                            <h3>Antonio José de Sucre (1795-1830)</h3>
                            <p><strong>Rol:</strong> Libertador del Alto Perú, primer presidente de Bolivia</p>
                            <p><strong>Logros:</strong> Victorioso en Ayacucho, organizador del nuevo estado</p>
                            <p><strong>Títulos:</strong> Gran Mariscal de Ayacucho, Presidente de Bolivia</p>
                            <p><strong>Legado:</strong> Considerado el más puro de los libertadores</p>
                        </div>

                        <div class="biografia-card">
                            <h3>Simón Bolívar (1783-1830)</h3>
                            <p><strong>Rol:</strong> Libertador de varias naciones, inspirador de Bolivia</p>
                            <p><strong>Contribución:</strong> Estratega militar y político, redactor de la primera constitución</p>
                            <p><strong>Honores:</strong> Padre de la Patria boliviana</p>
                            <p><strong>Legado:</strong> El país lleva su nombre en su honor</p>
                        </div>

                        <div class="biografia-card">
                            <h3>Pedro Domingo Murillo (1757-1810)</h3>
                            <p><strong>Rol:</strong> Líder de la Revolución de La Paz de 1809</p>
                            <p><strong>Frase célebre:</strong> "La tea que dejo encendida nadie la podrá apagar"</p>
                            <p><strong>Final:</strong> Ejecutado por los realistas el 29 de enero de 1810</p>
                            <p><strong>Legado:</strong> Primer mártir de la independencia boliviana</p>
                        </div>

                        <div class="biografia-card">
                            <h3>Juana Azurduy de Padilla (1780-1862)</h3>
                            <p><strong>Rol:</strong> Lídera guerrillera en la lucha independentista</p>
                            <p><strong>Logros:</strong> Comandó batallas importantes junto a su esposo</p>
                            <p><strong>Reconocimiento:</strong> Ascendida a Generala post mortem</p>
                            <p><strong>Legado:</strong> Símbolo de la participación femenina en la independencia</p>
                        </div>

                        <div class="biografia-card">
                            <h3>Manuel Ascencio Padilla (1774-1816)</h3>
                            <p><strong>Rol:</strong> Líder guerrillero en Chuquisaca y Cochabamba</p>
                            <p><strong>Contribución:</strong> Organizó la resistencia popular contra los realistas</p>
                            <p><strong>Final:</strong> Muerto en combate en 1816</p>
                            <p><strong>Legado:</strong> Héroe de la guerra de guerrillas</p>
                        </div>

                        <div class="biografia-card">
                            <h3>José Mariano Serrano (1788-1852)</h3>
                            <p><strong>Rol:</strong> Redactor del Acta de Independencia</p>
                            <p><strong>Contribución:</strong> Principal ideólogo y jurista del proceso independentista</p>
                            <p><strong>Cargos:</strong> Presidente de la Asamblea Deliberante</p>
                            <p><strong>Legado:</strong> Autor intelectual de la fundación de Bolivia</p>
                        </div>

                        <div class="biografia-card">
                            <h3>Casimiro Olañeta (1796-1860)</h3>
                            <p><strong>Rol:</strong> Diplomático y político independentista</p>
                            <p><strong>Contribución:</strong> Negociador clave con Simón Bolívar</p>
                            <p><strong>Cargos:</strong> Diputado por Potosí, ministro de gobierno</p>
                            <p><strong>Legado:</strong> Artífice de las relaciones internacionales iniciales</p>
                        </div>

                        <div class="biografia-card">
                            <h3>José Miguel Lanza (1781-1828)</h3>
                            <p><strong>Rol:</strong> Guerrillero y militar independentista</p>
                            <p><strong>Contribución:</strong> Líder de la resistencia en La Paz y Yungas</p>
                            <p><strong>Logros:</strong> Mantuvo la lucha armada durante años</p>
                            <p><strong>Legado:</strong> Símbolo de la persistencia revolucionaria</p>
                        </div>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Período:</strong> 1809-1825</p>
                        <p><strong>Importancia:</strong> Reconocimiento a los artífices de la independencia</p>
                    </div>
                </div>`,
                fecha: "1809-1825"
            },
            {
                id: 19,
                titulo: "Cronología Detallada del Proceso Independentista",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales", 
                descripcion: "Línea de tiempo completa de los eventos de 1809 a 1825",
                contenido: `<div class="contenido-historia">
                    <h2>📅 Cronología Detallada del Proceso Independentista</h2>
                    
                    <div class="seccion-historia">
                        <h3>🎯 1809 - Primeros Gritos Libertarios</h3>
                        
                        <div class="timeline-detallada">
                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">25 de Mayo 1809</div>
                                <div class="descripcion-cronologia">
                                    <h4>Revolución de Chuquisaca</h4>
                                    <p>Primer movimiento autonomista en el Alto Perú. Los criollos destituyen al presidente de la Real Audiencia de Charcas.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">16 de Julio 1809</div>
                                <div class="descripcion-cronologia">
                                    <h4>Revolución de La Paz</h4>
                                    <p>Pedro Domingo Murillo lidera el primer grito libertario de América del Sur. Se forma la Junta Tuitiva.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>⚔️ 1810-1815 - Guerra y Resistencia</h3>
                        
                        <div class="timeline-detallada">
                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">20 Junio 1811</div>
                                <div class="descripcion-cronologia">
                                    <h4>Batalla de Huaqui</h4>
                                    <p>Derrota patriota frente a las fuerzas realistas del Virrey del Perú.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">29 Nov 1815</div>
                                <div class="descripcion-cronologia">
                                    <h4>Batalla de Sipe-Sipe</h4>
                                    <p>Victoria realista decisiva que mantiene el Alto Perú bajo control español.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎖️ 1824-1825 - Liberación Final</h3>
                        
                        <div class="timeline-detallada">
                            <div class="evento-cronologico destacado">
                                <div class="fecha-cronologia">9 Dic 1824</div>
                                <div class="descripcion-cronologia">
                                    <h4>Batalla de Ayacucho</h4>
                                    <p>Antonio José de Sucre derrota a los realistas, asegurando la independencia sudamericana.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">1 Abr 1825</div>
                                <div class="descripcion-cronologia">
                                    <h4>Batalla de Tumusla</h4>
                                    <p>Última batalla independentista en el Alto Perú.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico destacado">
                                <div class="fecha-cronologia">9 Feb 1825</div>
                                <div class="descripcion-cronologia">
                                    <h4>Decreto de Sucre</h4>
                                    <p>Antonio José de Sucre convoca a las provincias altoperuanas a decidir su futuro.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">10 Jul 1825</div>
                                <div class="descripcion-cronologia">
                                    <h4>Inicio de la Asamblea</h4>
                                    <p>Comienzan las sesiones de la Asamblea Deliberante en Chuquisaca.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico destacado">
                                <div class="fecha-cronologia">6 Ago 1825</div>
                                <div class="descripcion-cronologia">
                                    <h4>Declaración de Independencia</h4>
                                    <p>La asamblea declara la independencia del Alto Perú, creando la República de Bolívar.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">11 Ago 1825</div>
                                <div class="descripcion-cronologia">
                                    <h4>Designación del Nombre</h4>
                                    <p>La asamblea decide cambiar el nombre a "República de Bolivia".</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🏛️ 1826 - Consolidación</h3>
                        
                        <div class="timeline-detallada">
                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">19 Nov 1826</div>
                                <div class="descripcion-cronologia">
                                    <h4>Constitución Bolivariana</h4>
                                    <p>Se promulga la primera constitución de Bolivia, redactada por Simón Bolívar.</p>
                                </div>
                            </div>

                            <div class="evento-cronologico">
                                <div class="fecha-cronologia">29 Dic 1826</div>
                                <div class="descripcion-cronologia">
                                    <h4>Sucre asume la presidencia</h4>
                                    <p>Antonio José de Sucre se convierte en el primer presidente de Bolivia.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`,
                fecha: "1809-1826"
            },
            {
                id: 20,
                titulo: "Consecuencias de la Independencia de Bolivia",
                tipo: "texto",
                periodo: "independencia",
                materia: "sociales",
                descripcion: "Impacto político, social y económico de la independencia boliviana",
                contenido: `<div class="contenido-historia">
                    <h2>🎯 Consecuencias de la Independencia de Bolivia</h2>
                    
                    <div class="seccion-historia">
                        <h3>🏛️ Consecuencias Políticas</h3>
                        
                        <div class="evento-destacado">
                            <h4>Nacimiento de un Estado Soberano</h4>
                            <p>Bolivia se convirtió en una <strong>república independiente</strong>, separándose definitivamente del dominio español y de las pretensiones de Perú y Argentina.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Establecimiento del Sistema Republicano</h4>
                            <p>Se implementó un gobierno basado en la <strong>división de poderes</strong> y la <strong>soberanía popular</strong>, rompiendo con el sistema monárquico colonial.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Reconocimiento Internacional</h4>
                            <p>Países como <strong>Perú, Argentina y Colombia</strong> reconocieron inmediatamente la independencia boliviana, seguidos por otras naciones.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>👥 Consecuencias Sociales</h3>
                        
                        <div class="batalla-item">
                            <h4>Cambios en la Estructura Social</h4>
                            <p>Desaparición formal del sistema de castas colonial, aunque persistieron desigualdades sociales.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Ciudadanía y Derechos</h4>
                            <p>Establecimiento teórico de la <strong>igualdad ante la ley</strong> para todos los ciudadanos.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Libertad de los Esclavos</h4>
                            <p>Proceso gradual de abolición de la esclavitud iniciado con la independencia.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>💰 Consecuencias Económicas</h3>
                        
                        <div class="evento-destacado">
                            <h4>Control de los Recursos Naturales</h4>
                            <p>Bolivia asumió el control de sus riquezas minerales, especialmente la <strong>plata de Potosí</strong>.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Nuevas Relaciones Comerciales</h4>
                            <p>Ruptura del monopolio comercial español y apertura a nuevos mercados internacionales.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Deuda de Guerra</h4>
                            <p>La nueva república heredó los costos económicos de la guerra de independencia.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🎖️ Consecuencias Militares</h3>
                        
                        <div class="batalla-item">
                            <h4>Creación del Ejército Nacional</h4>
                            <p>Formación de las <strong>Fuerzas Armadas de Bolivia</strong> a partir de los veteranos de la independencia.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Desmovilización de Guerrillas</h4>
                            <p>Los líderes guerrilleros se integraron al nuevo ejército regular o regresaron a la vida civil.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>🌍 Consecuencias Internacionales</h3>
                        
                        <div class="evento-destacado">
                            <h4>Nuevas Fronteras</h4>
                            <p>Establecimiento de las fronteras nacionales y inicio de relaciones diplomáticas.</p>
                        </div>

                        <div class="evento-destacado">
                            <h4>Integración Americana</h4>
                            <p>Bolivia se incorporó al concierto de naciones americanas independientes.</p>
                        </div>
                    </div>

                    <div class="seccion-historia">
                        <h3>📚 Consecuencias Culturales</h3>
                        
                        <div class="batalla-item">
                            <h4>Identidad Nacional</h4>
                            <p>Desarrollo de una <strong>identidad boliviana</strong> diferenciada de los países vecinos.</p>
                        </div>

                        <div class="batalla-item">
                            <h4>Símbolos Patrios</h4>
                            <p>Creación de la bandera, escudo, himno nacional y otros símbolos de la nueva nación.</p>
                        </div>
                    </div>

                    <div class="fundacion-info">
                        <p><strong>Fuente:</strong> Wikipedia - Independencia de Bolivia</p>
                        <p><strong>Período:</strong> 1825 en adelante</p>
                        <p><strong>Importancia:</strong> Análisis del impacto histórico de la independencia</p>
                    </div>
                </div>`,
                fecha: "1825-1830"
            }
            // ========== FIN NUEVOS RECURSOS ==========
        ];

        // NUEVA LÍNEA DEL TIEMPO - BICENTENARIO 1825-2025
        this.eventosTimeline = [
            // DÉCADA 1820
            { año: "1825", titulo: "Independencia de Bolivia", descripcion: "Fundación de la República", periodo: "independencia", tipo: "fundacion" },
            { año: "1826", titulo: "Primera Constitución", descripcion: "Constitución de Simón Bolívar", periodo: "republica", tipo: "politica" },
            
            // DÉCADA 1830
            { año: "1836", titulo: "Confederación Perú-Boliviana", descripcion: "Unión con Perú bajo Santa Cruz", periodo: "republica", tipo: "politica" },
            { año: "1839", titulo: "Fin de la Confederación", descripcion: "Disolución de la unión", periodo: "republica", tipo: "politica" },
            
            // DÉCADA 1840
            { año: "1841", titulo: "Batalla de Ingavi", descripcion: "Victoria sobre Perú", periodo: "republica", tipo: "militar" },
            
            // DÉCADA 1870
            { año: "1879", titulo: "Guerra del Pacífico", descripcion: "Conflicto con Chile", periodo: "republica", tipo: "militar" },
            { año: "1884", titulo: "Pérdida del Litoral", descripcion: "Tratado de Tregua con Chile", periodo: "republica", tipo: "militar" },
            
            // DÉCADA 1890
            { año: "1899", titulo: "Guerra Federal", descripcion: "Conflicto entre liberales y conservadores", periodo: "republica", tipo: "militar" },
            
            // DÉCADA 1900
            { año: "1903", titulo: "Tratado de Petrópolis", descripcion: "Pérdida de Acre a Brasil", periodo: "republica", tipo: "territorial" },
            
            // DÉCADA 1930
            { año: "1932", titulo: "Guerra del Chaco", descripcion: "Conflicto con Paraguay", periodo: "contemporaneo", tipo: "militar" },
            { año: "1935", titulo: "Fin Guerra del Chaco", descripcion: "Armisticio con Paraguay", periodo: "contemporaneo", tipo: "militar" },
            
            // DÉCADA 1950
            { año: "1952", titulo: "Revolución Nacional", descripcion: "Reformas del MNR", periodo: "contemporaneo", tipo: "revolucion" },
            { año: "1953", titulo: "Reforma Agraria", descripcion: "Redistribución de tierras", periodo: "contemporaneo", tipo: "social" },
            
            // DÉCADA 1960
            { año: "1964", titulo: "Golpe Militar", descripcion: "Inicio de dictaduras militares", periodo: "contemporaneo", tipo: "politica" },
            
            // DÉCADA 1970
            { año: "1971", titulo: "Dictadura de Banzer", descripcion: "Gobierno militar", periodo: "contemporaneo", tipo: "politica" },
            
            // DÉCADA 1980
            { año: "1982", titulo: "Retorno a la Democracia", descripcion: "Gobierno de Siles Zuazo", periodo: "contemporaneo", tipo: "politica" },
            { año: "1985", titulo: "Decreto 21060", descripcion: "Políticas neoliberales", periodo: "contemporaneo", tipo: "economia" },
            
            // DÉCADA 1990
            { año: "1993", titulo: "Reformas de Sánchez de Lozada", descripcion: "Capitalización y participación popular", periodo: "contemporaneo", tipo: "politica" },
            { año: "1997", titulo: "Gobierno de Banzer", descripcion: "Segunda presidencia", periodo: "contemporaneo", tipo: "politica" },
            
            // DÉCADA 2000
            { año: "2000", titulo: "Guerra del Agua", descripcion: "Conflictos en Cochabamba", periodo: "contemporaneo", tipo: "social" },
            { año: "2003", titulo: "Guerra del Gas", descripcion: "Protestas sociales", periodo: "contemporaneo", tipo: "social" },
            { año: "2005", titulo: "Elección de Evo Morales", descripcion: "Primer presidente indígena", periodo: "contemporaneo", tipo: "politica" },
            { año: "2006", titulo: "Nacionalización de Hidrocarburos", descripcion: "Recuperación de recursos", periodo: "contemporaneo", tipo: "economia" },
            { año: "2009", titulo: "Nueva Constitución", descripcion: "Estado Plurinacional", periodo: "contemporaneo", tipo: "politica" },
            
            // DÉCADA 2010
            { año: "2010", titulo: "Ley de Autonomías", descripcion: "Descentralización del Estado", periodo: "contemporaneo", tipo: "politica" },
            { año: "2014", titulo: "Reelección de Evo Morales", descripcion: "Segundo mandato", periodo: "contemporaneo", tipo: "politica" },
            { año: "2016", titulo: "Referéndum Constitucional", descripcion: "Consulta por reelección", periodo: "contemporaneo", tipo: "politica" },
            { año: "2019", titulo: "Renuncia de Evo Morales", descripcion: "Crisis política", periodo: "contemporaneo", tipo: "politica" },
            
            // DÉCADA 2020
            { año: "2020", titulo: "Gobierno de Luis Arce", descripcion: "Retorno del MAS al poder", periodo: "contemporaneo", tipo: "politica" },
            { año: "2025", titulo: "Bicentenario", descripcion: "200 años de la República", periodo: "contemporaneo", tipo: "celebración" }
        ];

        console.log("✅ Base de datos cargada con", this.recursos.length, "recursos y", this.eventosTimeline.length, "eventos del Bicentenario");
    }

    // BUSCAR recursos por término, tipo y período
    buscarRecursos(termino = '', tipo = 'all', periodo = 'all') {
        return this.recursos.filter(recurso => {
            // Verificar si coincide el término de búsqueda
            const coincideTexto = !termino || 
                recurso.titulo.toLowerCase().includes(termino.toLowerCase()) ||
                recurso.descripcion.toLowerCase().includes(termino.toLowerCase());
            
            // Verificar si coincide el tipo
            const coincideTipo = tipo === 'all' || recurso.tipo === tipo;
            
            // Verificar si coincide el período
            const coincidePeriodo = periodo === 'all' || recurso.periodo === periodo;
            
            return coincideTexto && coincideTipo && coincidePeriodo;
        });
    }

    // OBTENER recursos por período histórico específico
    obtenerRecursosPorPeriodo(periodo) {
        return this.recursos.filter(recurso => recurso.periodo === periodo);
    }

    // OBTENER todos los eventos para la línea de tiempo
    obtenerLineaTiempo() {
        return this.eventosTimeline;
    }

    // OBTENER recursos por tipo específico
    obtenerRecursosPorTipo(tipo) {
        return this.recursos.filter(recurso => recurso.tipo === tipo);
    }

    // OBTENER recurso por ID
    obtenerRecursoPorId(id) {
        return this.recursos.find(recurso => recurso.id === id);
    }

    // AGREGAR nuevo recurso (para cuando tengas más contenido)
    agregarRecurso(nuevoRecurso) {
        nuevoRecurso.id = this.recursos.length > 0 ? Math.max(...this.recursos.map(r => r.id)) + 1 : 1;
        this.recursos.push(nuevoRecurso);
        console.log("📚 Nuevo recurso agregado:", nuevoRecurso.titulo);
        return nuevoRecurso;
    }

    // ELIMINAR recurso por ID
    eliminarRecurso(id) {
        const index = this.recursos.findIndex(recurso => recurso.id === id);
        if (index !== -1) {
            const recursoEliminado = this.recursos.splice(index, 1)[0];
            console.log("🗑️ Recurso eliminado:", recursoEliminado.titulo);
            return true;
        }
        return false;
    }

    // ACTUALIZAR recurso existente
    actualizarRecurso(id, datosActualizados) {
        const index = this.recursos.findIndex(recurso => recurso.id === id);
        if (index !== -1) {
            this.recursos[index] = { ...this.recursos[index], ...datosActualizados };
            console.log("✏️ Recurso actualizado:", this.recursos[index].titulo);
            return this.recursos[index];
        }
        return null;
    }

    // OBTENER estadísticas generales
    obtenerEstadisticas() {
        const total = this.recursos.length;
        const porTipo = {
            pdf: this.recursos.filter(r => r.tipo === 'pdf').length,
            video: this.recursos.filter(r => r.tipo === 'video').length,
            texto: this.recursos.filter(r => r.tipo === 'texto').length,
            mapa: this.recursos.filter(r => r.tipo === 'mapa').length
        };
        
        const porPeriodo = {
            prehispanico: this.recursos.filter(r => r.periodo === 'prehispanico').length,
            colonial: this.recursos.filter(r => r.periodo === 'colonial').length,
            independencia: this.recursos.filter(r => r.periodo === 'independencia').length,
            republica: this.recursos.filter(r => r.periodo === 'republica').length,
            contemporaneo: this.recursos.filter(r => r.periodo === 'contemporaneo').length
        };

        return {
            total,
            porTipo,
            porPeriodo
        };
    }

    // BUSCAR recursos avanzada (con múltiples criterios)
    buscarAvanzada(criterios = {}) {
        return this.recursos.filter(recurso => {
            let coincide = true;
            
            if (criterios.termino) {
                coincide = coincide && (
                    recurso.titulo.toLowerCase().includes(criterios.termino.toLowerCase()) ||
                    recurso.descripcion.toLowerCase().includes(criterios.termino.toLowerCase())
                );
            }
            
            if (criterios.tipo && criterios.tipo !== 'all') {
                coincide = coincide && recurso.tipo === criterios.tipo;
            }
            
            if (criterios.periodo && criterios.periodo !== 'all') {
                coincide = coincide && recurso.periodo === criterios.periodo;
            }
            
            if (criterios.materia) {
                coincide = coincide && recurso.materia === criterios.materia;
            }
            
            return coincide;
        });
    }
}

// Crear una instancia global de la base de datos
const bibliotecaDB = new BibliotecaDatabase();