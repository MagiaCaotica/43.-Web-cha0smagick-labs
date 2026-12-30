// Genera /es/apps/*.html (12 páginas + hub), añade hreflang es a las EN, pone utm a los enlaces
// de Play, y actualiza sitemap.xml + llms.txt. Todo idempotente.
//   node scripts/gen-es-apps.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = 'https://cha0smagicklabs.com';
const UTM = (slug) => `utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=es_apps&utm_content=${slug}`;
const playClean = (pkg) => `https://play.google.com/store/apps/details?id=${pkg}`;
const playTagged = (pkg, slug) => `${playClean(pkg)}&referrer=${encodeURIComponent(UTM(slug))}`; // Play solo lee referrer

const APPS = [
  {
    slug: 'creador-de-sigilos-caoticos', en: 'chaos-sigil-generator.html', pkg: 'com.app.goetiansealsgeneratorapp',
    title: 'Creador de Sigilos Caóticos', meta: 'Convierte una frase de intención en un sigilo único: 6 alfabetos ocultistas, kameas planetarias y biblioteca offline. App para Android.',
    price: '3.99', installs: '100+', rating: { v: '5.0', c: 24 }, img: 'chaos-sigil.webp',
    lede: 'No necesitas un grimorio del tamaño de una maleta. Necesitas un símbolo que sea tuyo.',
    hook: 'Sigil Maker convierte una sola frase de intención en un sigilo cargado que puedes guardar, usar y destruir cuando ya ha hecho su trabajo.',
    how: ['Escribe tu intención en una frase clara.', 'Elige uno de los seis alfabetos ocultistas históricos y, si quieres, una kamea planetaria para sellarlo.', 'Consolida: la app dibuja el sigilo y lo guarda en tu biblioteca.'],
    includes: ['Seis alfabetos ocultistas, cada uno con su propia correspondencia de letras.', 'Kameas planetarias para sellar la intención con la esfera correspondiente.', 'Un motor de entropía criptográfica: no hay dos sigilos iguales.', 'Un flash ritual visual para la fase de gnosis y destierro.', 'Una biblioteca de sigilos, con acción de destruir para el trabajo que ya se manifestó.'],
    who: 'Magos del caos, ocultistas prácticos y cualquiera que quiera un método repetible en lugar de un generador de imágenes al azar. Si buscas un fondo de pantalla de adorno, esto no es.',
    faq: [
      ['¿Funciona sin conexión?', 'Sí, por completo. El motor de sigilos corre en el dispositivo.'],
      ['¿Necesito experiencia previa?', 'No. La app te guía por los tres pasos: intención, alfabeto, consolidación.'],
      ['¿Los alfabetos son auténticos?', 'Cada uno sigue su correspondencia publicada de letras.'],
      ['¿Recoge datos?', 'No. No hay cuenta, ni analítica, ni nube.'],
    ],
    tool: { href: '/es/tools/sigil-generator.html', label: 'Probar el generador gratis en el navegador' },
  },
  {
    slug: 'goetia-72-espiritus', en: 'arcana-goetia.html', pkg: 'com.cha0smagick.sigilgeneratorfinal',
    title: 'Goetia: 72 Espíritus y Sellos', meta: 'Los 72 espíritus de la Goetia con sello, rango, correspondencias y orden de invocación. Grimorio offline de pago único para Android.',
    price: '3.99', installs: '50+', rating: null, img: 'GSG.webp',
    lede: 'Un grimorio que cabe en el bolsillo y que de verdad se usa.',
    hook: 'Goetia reúne el material completo para trabajar con los 72 espíritus de Salomón: el sello de cada espíritu, sus correspondencias y la orden de invocación, todo en un solo sitio, en el altar y sin pasar páginas a mitad del ritual.',
    how: ['Elige un espíritu y lee su sello, su rango y sus correspondencias.', 'Prepara la operación con el tiempo planetario y la pantalla del altar.', 'Registra la operación para poder volver a ella y comparar resultados.'],
    includes: ['Los 72 espíritus con sello, rango y correspondencias.', 'Una orden de invocación escrita para cada uno.', 'Tiempo planetario para elegir el momento.', 'Un altar ritual y un registro de cada operación.', 'Una interfaz oscura pensada para trabajar de noche.'],
    who: 'Practicantes de goetia, demonología y magia ceremonial que quieren el procedimiento en orden. Si buscas un fondo de pantalla novedad o un juego de terror, esto no es.',
    faq: [
      ['¿Funciona sin conexión?', 'Sí, por completo.'],
      ['¿Los sellos son tradicionales?', 'Siguen el material publicado del Ars Goetia.'],
      ['¿Necesito experiencia previa?', 'No, pero está escrito para quien ya practica.'],
      ['¿Puedo llevar un registro?', 'Sí, la app registra cada operación.'],
    ],
    tool: { href: '/tools/goetic-spirit-selector.html', label: 'Ver el selector de espíritus (en inglés)' },
  },
  {
    slug: 'noctem-kit-cazafantasmas', en: 'noctem-tools.html', pkg: 'com.cha0smagicklabs.noctemapp',
    title: 'NOCTEM: Kit Cazafantasmas', meta: 'Cámara SLS, grabadora EVP, EMF y registro de campo en una sola app para investigar lo paranormal. Sin conexión, pago único.',
    price: '9.99', installs: '10+', rating: null, img: 'noctemnobg.png', offer: '33 % de descuento hasta el 18 dic (antes $9.99)',
    lede: 'Un kit de campo, no un juguete.',
    hook: 'NOCTEM reúne en una sola suite las herramientas que usa una investigación real: detector de figuras al estilo SLS, grabadora y analizador EVP, instrumentos de EMF y temperatura, un protocolo escrito y un registro de cada sesión.',
    how: ['Abre el kit y ejecuta los instrumentos en el orden que marca el protocolo.', 'Graba audio y marca los eventos según ocurren.', 'Cierra la sesión con un registro escrito que puedas revisar después.'],
    includes: ['Detección de figuras humanas en cámara al estilo SLS.', 'Captura y reproducción de EVP para revisar.', 'Lecturas de EMF y temperatura.', 'Un protocolo de investigación con notas y marcas.', 'Una interfaz oscura diseñada para trabajar de noche.', 'Todo guardado en el dispositivo.'],
    who: 'Investigadores de lo paranormal, equipos de campo, creadores de contenido de lo inexplicado y exploradores urbanos. Si quieres un juguete que grite a la orden, esto no es.',
    faq: [
      ['¿Funciona sin conexión?', 'Sí, todos los instrumentos corren en el dispositivo.'],
      ['¿Es un juego?', 'No. Es un kit de campo y lo dice.'],
      ['¿Necesita hardware especial?', 'No. Usa la cámara y los sensores del móvil.'],
      ['¿Puedo guardar una sesión?', 'Sí, el registro forma parte del kit.'],
    ],
    tool: { href: '/tools/paranormal-session-prep-checklist.html', label: 'Checklist de preparación de sesión (en inglés)' },
  },
  {
    slug: 'tarot-rider-waite-completo', en: 'unofficial-rider-waite-tarot.html', pkg: 'com.cha0smagick.unofficialraiderwaite',
    title: 'Tarot Rider-Waite Completo', meta: 'Las 78 cartas del tarot Rider-Waite con interpretaciones al derecho y al revés, tiradas clásicas y 7 idiomas. Sin conexión.',
    price: '9.99', installs: '50+', rating: null, img: 'tarotbutton.webp',
    lede: 'El mazo Rider-Waite completo, no una muestra.',
    hook: 'Las 78 cartas, al derecho y al revés, con las tiradas clásicas y una lectura que te puedes tomar en serio. Funciona en un avión, en un sótano o en cualquier sitio sin cobertura.',
    how: ['Elige una tirada: una carta, tres cartas o la Cruz Celta.', 'Roba y lee cada posición.', 'Guarda la lectura si quieres volver a ella.'],
    includes: ['El mazo completo de 78 cartas, ilustrado.', 'Interpretaciones al derecho y al revés.', 'Tiradas de una carta, tres cartas y Cruz Celta.', 'Siete idiomas.', 'Funciona sin conexión: sin cuentas y sin anuncios.'],
    who: 'Principiantes que quieren el mazo de verdad y lectores profesionales que necesitan un mazo serio e ilimitado sin cuota mensual. Si buscas el horóscopo del día, esto no es.',
    faq: [
      ['¿Están las 78 cartas?', 'Sí, el mazo completo.'],
      ['¿Se interpretan las cartas invertidas?', 'Sí.'],
      ['¿Qué idiomas incluye?', 'Siete, incluidos inglés y español.'],
      ['¿Necesita internet?', 'No.'],
    ],
    tool: { href: '/tools/tarot-spread-builder.html', label: 'Montar una tirada gratis (en inglés)' },
  },
  {
    slug: 'fases-lunares-calendario', en: 'lunar-phase-calculator.html', pkg: 'com.lunarapp.app',
    title: 'Fases Lunares y Calendario', meta: 'Fase lunar exacta para tu fecha y ubicación, calendario con eclipses y planificador ritual sincronizado. App offline para Android.',
    price: '3.99', installs: '10+', rating: null, img: 'lunar-phase.webp',
    lede: 'La luna, sin adivinar.',
    hook: 'Moon te da la fase exacta para tu fecha y tu ubicación, el calendario lunar completo y una capa práctica encima: para qué sirve cada fase y un planificador que mantiene tu trabajo en la noche correcta.',
    how: ['Abre la app y mira la fase de esta noche donde estás.', 'Consulta el calendario de lunas nuevas, llenas, cuartos y eclipses.', 'Planifica la operación y deja que la app la mantenga en la fecha correcta.'],
    includes: ['Fases precisas por fecha y ubicación.', 'Un calendario lunar completo, con eclipses.', 'Guía por fase: magia, manifestación, siembra, descanso.', 'Un planificador ritual personal sincronizado con la luna.', 'Funciona sin conexión.'],
    who: 'Brujas, jardineros lunares y practicantes que planifican según el cielo. Si buscas un horóscopo genérico, esto no es.',
    faq: [
      ['¿Funciona sin conexión?', 'Sí.'],
      ['¿Usa mi ubicación?', 'Solo para calcular la fase; se queda en el dispositivo.'],
      ['¿Incluye eclipses?', 'Sí.'],
      ['¿Puedo planificar un ritual?', 'Sí, el planificador está hecho para eso.'],
    ],
    tool: { href: '/es/tools/lunar-phase.html', label: 'Calcular la fase de hoy gratis' },
  },
  {
    slug: 'dream-machine-sueno-lucido', en: 'dream-machine.html', pkg: 'com.cha0smagick.dreammachine',
    title: 'Dream Machine: Sueño Lúcido', meta: 'Entrenamiento de sueño lúcido: MILD, WILD y SSILD, reality checks programados y diario rápido. Sin conexión, pago único.', 
    price: '3.99', installs: '10+', rating: null, img: 'lucid.webp',
    lede: 'El sueño lúcido no es un don. Es un músculo.',
    hook: 'Dream Machine es un sistema de entrenamiento, no un diario de sueños con buena portada: te da las técnicas, los recordatorios y el registro que necesitas para darte cuenta de que estás soñando.',
    how: ['Elige una técnica: MILD, WILD o SSILD.', 'Haz los reality checks programados durante el día.', 'Escribe el sueño al despertar, antes de que se borre.', 'Revisa los patrones en tu propio registro.'],
    includes: ['Técnicas de inducción estructuradas y explicadas.', 'Reality checks programados.', 'Un diario de sueños pensado para escribir rápido a las 4 de la mañana.', 'Entrenamiento de señales de sueño: tus claves personales.', 'Un registro que puedes releer durante meses.'],
    who: 'Quien ya recuerda algunos sueños y quiere ir más lejos, y magos del caos que usan el trabajo onírico en su práctica. Si nunca has recordado un sueño, empieza por el diario, no por WILD.',
    faq: [
      ['¿Necesito experiencia?', 'No, pero la app explica las técnicas en orden.'],
      ['¿Funciona sin conexión?', 'Sí.'],
      ['¿Usa alarmas?', 'Solo los recordatorios que programes.'],
      ['¿Puedo exportar el diario?', 'Se queda en el dispositivo; puedes leerlo en la app.'],
    ],
    tool: { href: '/tools/reality-check-tracker.html', label: 'Entrenar reality checks gratis (en inglés)' },
  },
  {
    slug: 'volva-oraculo-runico', en: 'norse-rune-oracle.html', pkg: 'com.japps.norse_oracle',
    title: 'VÖLVA — Oráculo Rúnico Vikingo', meta: 'Las 24 runas del Futhark Antiguo con tiradas de una, tres y Cruz Rúnica, y lecturas por pregunta. Sin conexión.',
    price: '3.99', installs: '10+', rating: null, img: 'norse-rune.webp',
    lede: 'Las runas no predicen. Señalan.',
    hook: 'VÖLVA te da el Futhark Antiguo completo con las tiradas que un lector usa de verdad, y significados que responden a la pregunta que hiciste en lugar de un párrafo genérico de horóscopo.',
    how: ['Elige una tirada: una runa, tres runas o la Cruz Rúnica.', 'Roba y lee cada posición.', 'Aplica la interpretación a la pregunta que trajiste.'],
    includes: ['Las 24 runas del Futhark Antiguo.', 'Tiradas de una runa, tres runas y Cruz Rúnica.', 'Significados que mezclan tradición y práctica moderna.', 'Guía por área: amor, trabajo, espiritualidad, decisiones.', 'Funciona sin conexión.'],
    who: 'Lectores de runas, practicantes nórdicos y cualquiera que quiera una lectura real. Si buscas un fondo de pantalla decorativo con runas, esto no es.',
    faq: [
      ['¿Están las 24 runas?', 'Sí, el Futhark Antiguo completo.'],
      ['¿Qué tiradas incluye?', 'Una runa, tres runas y Cruz Rúnica.'],
      ['¿Necesito saber nórdico antiguo?', 'No.'],
      ['¿Funciona sin conexión?', 'Sí.'],
    ],
    tool: { href: '/es/tools/rune-drawer.html', label: 'Tirar una runa gratis' },
  },
  {
    slug: 'test-esp-cartas-zener', en: 'psi-gym.html', pkg: 'com.cha0smagicklabs.zenercards',
    title: 'Test ESP: Cartas Zener y PSI', meta: 'Mide tu ESP con el protocolo Zener clásico y compara tus aciertos con el azar estadístico, sesión tras sesión. App offline.',
    price: '2.99', installs: '10+', rating: null, img: 'zener.webp',
    lede: 'Prueba la corazonada. Cuenta los aciertos.',
    hook: 'Psi Gym usa el protocolo clásico de cartas Zener y hace lo único que da valor a la prueba: compara tus resultados con el azar, sesión tras sesión.',
    how: ['Haz una sesión con los cinco símbolos Zener.', 'La app registra aciertos, fallos y la tasa esperada.', 'Mira la curva a lo largo de semanas, no de una tarde con suerte.'],
    includes: ['El protocolo Zener auténtico.', 'Tasa de acierto comparada con el azar estadístico.', 'Historial completo de sesiones.', 'Sesiones de entrenamiento de la intuición guiadas.', 'Funciona sin conexión.'],
    who: 'Magos del caos, estudiantes de parapsicología y cualquiera que quiera un número en lugar de una sensación. Si buscas un juguete de adivinación, esto no es.',
    faq: [
      ['¿Es un juego?', 'No. Es un test con puntuación.'],
      ['¿Demuestra algo?', 'Mide tu desviación respecto al azar; la interpretación es tuya.'],
      ['¿Puedo ver sesiones antiguas?', 'Sí, el historial está en la app.'],
      ['¿Funciona sin conexión?', 'Sí.'],
    ],
    tool: { href: '/es/tools/zener-esp-trainer.html', label: 'Hacer el test gratis' },
  },
  {
    slug: 'i-ching-64-hexagramas', en: 'iching-oracle.html', pkg: 'com.app.ichingoracle',
    title: 'I Ching: 64 Hexagramas', meta: 'Tirada tradicional de tres monedas, los 64 hexagramas con líneas móviles y el hexagrama transformado. Sin conexión.',
    price: '3.99', installs: '10+', rating: null, img: 'iching.webp',
    lede: 'Tres monedas. Sesenta y cuatro respuestas.',
    hook: 'I Ching reproduce la tirada tradicional de tres monedas y te da la lectura completa: el hexagrama, sus líneas móviles y el hexagrama en que se transforma. Sin atajos y sin una fortuna de una línea.',
    how: ['Tira las tres monedas, seis veces.', 'Lee el hexagrama que obtuviste, con su texto central.', 'Sigue las líneas móviles y el hexagrama transformado.', 'Guarda un registro de las consultas para ver cómo evolucionó la situación.'],
    includes: ['Los 64 hexagramas con sus textos centrales.', 'Lecturas de líneas móviles.', 'El hexagrama transformado.', 'Un registro de consultas.', 'Funciona sin conexión.'],
    who: 'Consultantes, taoístas y adivinos serios. Si quieres un generador de frases al azar, esto no es.',
    faq: [
      ['¿La tirada es auténtica?', 'Sí, el método tradicional de tres monedas.'],
      ['¿Incluye líneas móviles?', 'Sí, con el hexagrama transformado.'],
      ['¿Están los 64 hexagramas?', 'Sí.'],
      ['¿Funciona sin conexión?', 'Sí.'],
    ],
    tool: { href: '/es/tools/iching.html', label: 'Consultar el I Ching gratis' },
  },
  {
    slug: 'carta-natal-lector-astral', en: 'astral-lab.html', pkg: 'com.cha0smagicklabs.astralchart',
    title: 'Carta Natal: Lector Astral', meta: 'Tu carta natal calculada en el dispositivo: planetas, casas y aspectos con interpretación en lenguaje claro. App offline.',
    price: '6.99', installs: '5+', rating: null, img: 'astrallab.png',
    lede: 'Tu carta, calculada, no adivinada.',
    hook: 'Astral Lab calcula tu carta natal y la lee: planetas, casas y aspectos, con una interpretación en lenguaje claro en lugar de un horóscopo diario.',
    how: ['Introduce tu fecha, hora y lugar de nacimiento.', 'La app calcula la carta en el dispositivo.', 'Lee la carta por planeta, casa y aspecto.'],
    includes: ['La carta natal completa.', 'Planetas, casas y aspectos.', 'Interpretación en lenguaje claro.', 'Herramientas prácticas para trabajar la astrología, no solo leerla.', 'Funciona sin conexión.'],
    who: 'Astrólogos, practicantes y cualquiera con curiosidad por su diseño natal. Si buscas un horóscopo diario, esto no es.',
    faq: [
      ['¿Necesita mi hora de nacimiento?', 'Para las casas, sí; sin ella la carta es menos precisa y la app te lo dice.'],
      ['¿Funciona sin conexión?', 'Sí, el cálculo es local.'],
      ['¿Es un horóscopo?', 'No, es una carta.'],
      ['¿Puedo leer los aspectos?', 'Sí, uno por uno.'],
    ],
    tool: { href: '/es/tools/full-birth-chart.html', label: 'Calcular tu carta gratis' },
  },
  {
    slug: 'lucid-dream-proyeccion-astral', en: 'lucid-dream.html', pkg: 'com.cha0smagicklabs.luciddreamer',
    title: 'Lucid Dream: Proyección Astral', meta: 'Binaurales delta y theta, diario de sueños, estadísticas y temporizador OBE de 90 minutos. Sin conexión, pago único.',
    price: '8.99', installs: '1+', rating: null, img: 'luciddreamer.png',
    lede: 'Dormirse a propósito.',
    hook: 'Lucid Dream combina la parte sonora de la práctica con el registro: binaurales para sueño profundo y theta para inducción, un diario que sobrevive a la mañana y un temporizador para el trabajo fuera del cuerpo.',
    how: ['Elige delta para dormir o theta para inducir.', 'Lanza el temporizador de 90 minutos para el intento de proyección.', 'Escribe lo que pasó antes de moverte.', 'Revisa las estadísticas a lo largo de semanas.'],
    includes: ['Programas binaurales delta y theta.', 'Un diario de sueños con búsqueda.', 'Estadísticas de sueño y de noches lúcidas.', 'Un temporizador de proyección astral de 90 minutos.', 'Técnicas guiadas: continuidad de la realidad, sueño lúcido, salida del cuerpo y anclaje al teléfono.'],
    who: 'Practicantes que ya recuerdan sueños y quieren métodos para producirlos. Si nunca has llevado un diario, empieza por ahí.',
    faq: [
      ['¿Necesito auriculares?', 'Para los binaurales, sí.'],
      ['¿Funciona sin conexión?', 'Sí.'],
      ['¿Es tratamiento médico?', 'No. Es una herramienta de práctica, no una terapia.'],
      ['¿El temporizador funciona en segundo plano?', 'Está pensado para la sesión con la pantalla encendida.'],
    ],
    tool: { href: '/tools/astral-projection-session-timer.html', label: 'Temporizador de sesión gratis (en inglés)' },
  },
  {
    slug: 'eerie-roads-mapa-paranormal', en: 'eerieroads.html', pkg: 'com.cha0smagicklabs.eerieroads',
    title: 'Eerie Roads: Mapa Paranormal', meta: 'Fija una intención, recibe coordenadas de caos y registra las sincronicidades de cada paseo. App de manifestación para Android.',
    price: '4.99', installs: '5+', rating: null, img: 'eerieroads.png',
    lede: 'Un mapa que responde.',
    hook: 'Eerie Roads convierte un paseo normal en una operación: fijas una intención, la app genera coordenadas de caos que rompen tu ruta habitual y registras las sincronicidades que encuentras por el camino.',
    how: ['Escribe la intención.', 'Genera coordenadas de caos y síguelas.', 'Marca lo que pasa y a qué parecía apuntar.', 'Relee el registro y busca el patrón.'],
    includes: ['Anclaje de la intención antes del paseo.', 'Coordenadas de caos que desvían tu camino habitual.', 'Un registro de sincronicidades con hora y lugar.', 'Una vista de mapa de dónde ocurrió.', 'Todo el registro se queda en tu móvil.'],
    who: 'Manifestadores, magos del caos y exploradores urbanos que quieren que un paseo vuelva a ser imprevisible. Si buscas un detector de fantasmas, esto no es.',
    faq: [
      ['¿Es un detector de fantasmas?', 'No. Es un navegador guiado por intención.'],
      ['¿Necesita GPS?', 'Usa la ubicación para situar el paseo en el mapa; se queda en el dispositivo.'],
      ['¿Funciona sin conexión?', 'El registro y la ruta sí, una vez cacheado el mapa. El escaneo cuántico necesita conexión: toma entropía de un servidor QRNG público.'],
      ['¿Puedo guardar el registro?', 'Sí.'],
    ],
    tool: { href: '/tools/sigil-intention-encoder.html', label: 'Codificar tu intención gratis (en inglés)' },
  },
];

const STYLE = `<style>
:root{--navy:#030303;--card:#0a0a0a;--amber:#c0a060;--cyan:#c0a060;--white:#f0f0f0;--muted:#a0a0a0;--line:rgba(255,255,255,.08)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--navy);color:var(--white);font:17px/1.75 'Segoe UI','Roboto','Helvetica Neue',Helvetica,Arial,sans-serif;max-width:840px;margin:0 auto;padding:24px 20px 60px}
a{color:var(--cyan);text-decoration:none}
a:hover{text-decoration:underline}
.kicker{color:var(--cyan);text-transform:uppercase;letter-spacing:5px;font-size:13px;font-weight:700;margin-bottom:10px}
h1{font-size:clamp(28px,5vw,42px);line-height:1.2;font-weight:800;margin:8px 0 12px}
h2{font-size:24px;font-weight:800;color:var(--amber);margin:38px 0 12px}
h3{font-size:19px;margin:22px 0 8px;color:var(--white)}
p{margin:12px 0;color:#999999}
.lede{font-size:19px;color:var(--muted);margin-bottom:6px}
.claimbar{background:linear-gradient(90deg,rgba(255,176,58,.12),rgba(53,196,217,.10));border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin:26px 0;font-size:15px;color:var(--white)}
.cta{background:var(--card);border:1px solid var(--amber);border-radius:14px;padding:20px 22px;margin:30px 0}
.cta h2{margin-top:0;color:var(--amber);font-size:20px}
.cta p{margin:8px 0 14px}
.btn{display:inline-block;background:var(--amber);color:#12100a;font-weight:800;padding:11px 20px;border-radius:10px;margin:4px 8px 4px 0}
.btn.ghost{background:transparent;color:var(--cyan);border:1px solid var(--cyan)}
.btn:hover{text-decoration:none;filter:brightness(1.08)}
table{width:100%;border-collapse:collapse;margin:20px 0;font-size:15px}
th,td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
th{background:var(--card);color:var(--amber)}
td{color:#999999}
.verdict{background:var(--card);border-left:4px solid var(--amber);border-radius:10px;padding:18px 20px;margin:26px 0}
.faq{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px 22px;margin:14px 0}
.faq h3{color:var(--cyan);margin:0 0 6px;font-size:17px}
.rel{margin-top:34px}
.rel a{display:block;padding:8px 0;border-bottom:1px solid var(--line)}
.appicon{float:right;margin:0 0 14px 18px;border-radius:18px;width:96px;height:96px}
footer{margin-top:44px;padding-top:18px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
footer nav a{display:inline-block;margin:0 10px 6px 0}
.tag{display:inline-block;background:rgba(53,196,217,.12);color:var(--cyan);border-radius:20px;padding:3px 12px;font-size:13px;margin:0 6px 8px 0}
.offer{color:#7ee2a8}
</style>`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const eur = (p) => `$${p}`;

function schema(app) {
  const url = `${BASE}/es/apps/${app.slug}.html`;
  const soft = {
    '@type': 'SoftwareApplication',
    name: app.title,
    operatingSystem: 'Android',
    applicationCategory: 'LifestyleApplication',
    url: playClean(app.pkg),
    downloadUrl: playClean(app.pkg),
    inLanguage: 'es',
    description: app.meta,
    offers: { '@type': 'Offer', price: app.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  };
  if (app.rating) { soft.aggregateRating = { '@type': 'AggregateRating', ratingValue: app.rating.v, ratingCount: app.rating.c, bestRating: '5' }; }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${BASE}/es/` },
        { '@type': 'ListItem', position: 2, name: 'Apps', item: `${BASE}/es/apps/` },
        { '@type': 'ListItem', position: 3, name: app.title, item: url },
      ] },
      soft,
      { '@type': 'FAQPage', mainEntity: app.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
}

function page(app) {
  const url = `${BASE}/es/apps/${app.slug}.html`;
  const buy = playTagged(app.pkg, app.slug);
  const others = APPS.filter(a => a.slug !== app.slug).slice(0, 5);
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(app.title)} — app para Android | Cha0smagick Labs</title>
<meta name="description" content="${esc(app.meta)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${url}">
<link rel="alternate" hreflang="en" href="${BASE}/apps/${app.en}">
<link rel="alternate" hreflang="x-default" href="${BASE}/apps/${app.en}">
<meta name="theme-color" content="#0a0a12">
<meta property="og:type" content="product">
<meta property="og:locale" content="es_ES">
<meta property="og:title" content="${esc(app.title)} — app para Android">
<meta property="og:description" content="${esc(app.meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}/assets/images/${app.img}">
<script type="application/ld+json">${JSON.stringify(schema(app))}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-V6LHCPN9TK"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});gtag('config','G-V6LHCPN9TK');</script>
${STYLE}
</head>
<body>
<main>

<div class="kicker">CHAOSMAGICK LABS · APP ANDROID · EN ESPAÑOL</div>
<h1>${esc(app.title)}</h1>
<p class="lede">${esc(app.lede)}</p>
<p>${app.installs} descargas en Google Play · pago único de ${eur(app.price)} · sin suscripción${app.rating ? ` · ${app.rating.v}/5 con ${app.rating.c} valoraciones` : ''}</p>

<div class="claimbar">🔮 <b>12 apps + 8 libros + 70 herramientas gratis</b> de magia del caos en español. <a href="/es/">Explorar el ecosistema →</a></div>

<div class="cta">
  <img class="appicon" src="/assets/images/${app.img}" alt="Icono de ${esc(app.title)}" width="96" height="96" loading="lazy">
  <h2>Descargar ${esc(app.title)}</h2>
  <p>${app.offer ? `<span class="offer"><b>${esc(app.offer)}</b></span><br>` : ''}Pago único de <b>${eur(app.price)}</b>. Sin suscripciones, sin anuncios, sin cuenta. Todo corre en tu móvil.</p>
  <a class="btn" href="${buy}" target="_blank" rel="noopener">Comprar en Google Play — ${eur(app.price)}</a>
  <a class="btn ghost" href="${app.tool.href}">${esc(app.tool.label)}</a>
</div>

<h2>Qué es ${esc(app.title)}</h2>
<p>${esc(app.hook)}</p>

<h2>Cómo funciona</h2>
<ol>${app.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>

<h2>Qué incluye</h2>
<ul>${app.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>

<h2>Para quién es</h2>
<p>${esc(app.who)}</p>

<div class="verdict">
  <p><b>Privacidad y precio.</b> Sin cuenta, sin nube, sin anuncios, sin rastreo. Un solo pago de ${eur(app.price)}, acceso de por vida. Funciona sin conexión.</p>
  <p><a href="${buy}" target="_blank" rel="noopener">Ver ${esc(app.title)} en Google Play →</a></p>
</div>

<h2>Preguntas frecuentes</h2>
${app.faq.map(([q, a]) => `<div class="faq"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('\n')}

<div class="rel">
<h2>Otras apps del ecosistema</h2>
${others.map(o => `<a href="/es/apps/${o.slug}.html">${esc(o.title)} — ${eur(o.price)}</a>`).join('\n')}
<a href="/es/apps/">Las 12 apps, comparadas</a>
<a href="/es/">Hub en español: apps, libros y herramientas</a>
</div>

</main>
<footer><nav>
<a href="/es/">Inicio ES</a><a href="/tools/">Herramientas gratis</a><a href="/apps/">Apps (EN)</a><a href="/buscar.html">Buscar</a><a href="/">English site</a>
</nav><p>© 2026 Cha0smagick Labs · Escrito por Frater Alek0s · <a href="${BASE}/privacy-policy.html">Privacidad</a></p></footer>
<script src="/js/shared.min.js?v=b003b45ce1" defer></script>
<script src="/js/analytics-bridge.js?v=f884dad930" defer></script>
</body>
</html>`;
}

function hub() {
  const url = `${BASE}/es/apps/`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Las 12 apps de Cha0smagick Labs: magia del caos en Android</title>
<meta name="description" content="Las 12 apps de magia del caos, ocultismo y adivinación para Android: sigilos, goetia, tarot, runas, I Ching, sueño lúcido y más. Pago único, sin conexión.">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${url}">
<link rel="alternate" hreflang="en" href="${BASE}/apps/">
<link rel="alternate" hreflang="x-default" href="${BASE}/apps/">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'Las 12 apps de Cha0smagick Labs', inLanguage: 'es', url,
    hasPart: APPS.map(a => ({ '@type': 'SoftwareApplication', name: a.title, operatingSystem: 'Android', url: `${BASE}/es/apps/${a.slug}.html`, offers: { '@type': 'Offer', price: a.price, priceCurrency: 'USD' } })),
  })}</script>
${STYLE}
</head>
<body>
<main>
<div class="kicker">CHAOSMAGICK LABS · CATÁLOGO · EN ESPAÑOL</div>
<h1>Las 12 apps: magia del caos, ocultismo y adivinación</h1>
<p class="lede">Todas de pago único, todas sin conexión, ninguna con anuncios ni suscripción. Precios en dólares de Estados Unidos; Play los convierte a tu moneda.</p>
<div class="claimbar">🔮 Una sola compra, acceso de por vida. Y si quieres probar antes: <a href="/tools/">70 herramientas gratis en el navegador</a>.</div>
<table><thead><tr><th>App</th><th>Para qué sirve</th><th>Precio</th></tr></thead><tbody>
${APPS.map(a => `<tr><td><a href="/es/apps/${a.slug}.html">${esc(a.title)}</a></td><td>${esc(a.lede)}</td><td>${eur(a.price)}</td></tr>`).join('\n')}
</tbody></table>
<h2>Por dónde empezar</h2>
<p>Si vienes del caos: el <a href="/es/apps/creador-de-sigilos-caoticos.html">creador de sigilos</a>. Si vienes de la adivinación: el <a href="/es/apps/tarot-rider-waite-completo.html">tarot completo</a> o las <a href="/es/apps/volva-oraculo-runico.html">runas</a>. Si vienes de la investigación: <a href="/es/apps/noctem-kit-cazafantasmas.html">NOCTEM</a>.</p>
<div class="rel"><h2>Sigue explorando</h2>
<a href="/es/">Hub en español: apps, libros y 70 herramientas</a>
<a href="${BASE}/apps/">Fichas en inglés</a>
<a href="${BASE}/best-occult-apps-android.html">Comparativa completa (EN)</a>
</div>
</main>
<footer><nav><a href="/es/">Inicio ES</a><a href="/tools/">Herramientas</a><a href="/">English site</a></nav>
<p>© 2026 Cha0smagick Labs</p></footer>
</body>
</html>`;
}

// ---------- escritura ----------
const outDir = path.join(ROOT, 'es', 'apps');
fs.mkdirSync(outDir, { recursive: true });
let written = 0;
for (const app of APPS) {
  fs.writeFileSync(path.join(outDir, `${app.slug}.html`), page(app), 'utf8');
  written++;
}
fs.writeFileSync(path.join(outDir, 'index.html'), hub(), 'utf8');
console.log(`ES apps: ${written} páginas + hub`);

// ---------- hreflang es en las EN ----------
let hl = 0;
for (const app of APPS) {
  const p = path.join(ROOT, 'apps', app.en);
  if (!fs.existsSync(p)) { console.log('MISSING EN', app.en); continue; }
  let h = fs.readFileSync(p, 'utf8');
  const tag = `<link rel="alternate" href="${BASE}/es/apps/${app.slug}.html" hreflang="es" />`;
  if (h.includes(tag)) continue;
  if (/<link rel="alternate" href="[^"]*" hreflang="en" \/>/.test(h)) {
    h = h.replace(/(<link rel="alternate" href="[^"]*" hreflang="en" \/>)/, m => m + '\n    ' + tag);
  } else if (/<link rel="canonical" href="[^"]*">/.test(h)) {
    h = h.replace(/(<link rel="canonical" href="[^"]*">)/, m => m + '\n    ' + tag);
  } else { console.log('NO ANCHOR', app.en); continue; }
  fs.writeFileSync(p, h, 'utf8'); hl++;
}
console.log(`hreflang es añadido en ${hl} páginas EN`);

// ---------- utm en todos los enlaces a Play ----------
const dirs = ['apps', 'tools', 'blog', 'es', 'es/tools', 'landing-pages', ''];
let utm = 0, touched = 0;
for (const d of dirs) {
  const dir = path.join(ROOT, d);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.html')) continue;
    const p = path.join(dir, f);
    let h = fs.readFileSync(p, 'utf8');
    const before = h;
    h = h.replace(/(href="https:\/\/play\.google\.com\/store\/apps\/details\?id=([a-z0-9._]+))(")/g, (m, pre, pkg) => {
      utm++;
      return `${pre}&utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=play_web&utm_content=${pkg}"`;
    });
    if (h !== before) { fs.writeFileSync(p, h, 'utf8'); touched++; }
  }
}
console.log(`utm añadido a ${utm} enlaces de Play en ${touched} archivos`);

// ---------- sitemap ----------
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
let smAdded = 0;
const today = new Date().toISOString().slice(0, 10);
const urlsToAdd = [`${BASE}/es/apps/index.html`, `${BASE}/es/apps/`, ...APPS.map(a => `${BASE}/es/apps/${a.slug}.html`)];
for (const u of urlsToAdd) {
  if (sm.includes(`<loc>${u}</loc>`)) continue;
  const block = `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`;
  sm = sm.replace('</urlset>', block + '\n</urlset>');
  smAdded++;
}
fs.writeFileSync(smPath, sm, 'utf8');
console.log(`sitemap: ${smAdded} URLs nuevas (total ${(sm.match(/<url>/g) || []).length})`);

// ---------- llms.txt ----------
const llmsPath = path.join(ROOT, 'llms.txt');
let llms = fs.readFileSync(llmsPath, 'utf8');
if (!llms.includes('## Apps en español')) {
  const section = `## Apps en español (12)\n\n` + APPS.map(a => `- [${a.title}](${BASE}/es/apps/${a.slug}.html): ${a.lede} Precio ${eur(a.price)} USD, pago único.`).join('\n') + `\n- [Catálogo en español](${BASE}/es/apps/): las 12 apps comparadas.\n`;
  llms = llms.replace(/\n## /, `\n${section}\n## `);
  fs.writeFileSync(llmsPath, llms, 'utf8');
  console.log('llms.txt: sección es añadida');
} else console.log('llms.txt: ya tenía sección es');
