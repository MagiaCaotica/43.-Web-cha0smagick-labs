# Estado de ánimo y momento de compra

**Fecha:** 2026-11-29
**Origen:** observación de dirección — «la gente compra más mis apps y libros cuando está
deprimida; ¿cómo consigo que compren cuando están felices?».
**Veredicto en una línea:** no compran porque estén tristes, compran porque están buscando
una solución y la tristeza trae búsquedas. No se puede fabricar tristeza (ni es lícito), pero
sí se puede fabricar **el momento**; y el estado que multiplica el ticket no es la alegría,
es la **agencia con un paso siguiente**.

---

## 1. Qué dicen tus datos

Consulta directa a GA4 (propiedad 521860259) y a la API de Hotmart, 2025-11-01 → 2026-11-28.

### 1.1 El clic de compra tiene un patrón semanal

| Día | Clics de compra | Sesiones | Clic / sesión |
|---|---|---|---|
| Miércoles | 26 | 496 | **5,2 %** |
| Sábado | 24 | 506 | **4,7 %** |
| Domingo | 17 | 550 | 3,1 % |
| Martes | 15 | 523 | 2,9 % |
| Viernes | 15 | 561 | 2,7 % |
| Lunes | 9 | 478 | 1,9 % |
| Jueves | 10 | 968 | **1,0 %** |

116 clics de compra sobre 4.082 sesiones.

### 1.2 Las 9 ventas reales dicen otra cosa

Fechas y día de la semana de las 9 ventas completas que devuelve Hotmart:

| Fecha | Importe | Producto | Día |
|---|---|---|---|
| 2026-03-07 | 219,24 MXN | Servidores | sábado |
| 2026-06-01 | 85,84 MXN | Servidores | lunes |
| 2026-06-23 | 85,84 MXN | Runas | martes |
| 2026-09-05 | 103,24 MXN | Codex | sábado |
| 2026-09-15 | 4,99 USD | Codex | martes |
| 2026-10-06 | 7,70 AUD | Servidores | martes |
| 2026-10-11 | 22 BRL | Liber Lvpinux | domingo |
| 2026-10-20 | 24,99 USD | Biblioteca | martes |
| 2026-10-26 | 3,99 USD | Ouija | lunes |

Martes 4, sábado 2, lunes 2, domingo 1. **Cero ventas en miércoles, jueves y viernes.**

Es decir: la métrica de clic y la de venta **se contradicen**. 116 clics favorecen el miércoles;
9 ventas lo dejan a cero. Con 9 casos, la contradicción no se resuelve: se anota. Lo único
defendible hoy es que el martes aparece en las dos listas con fuerza y el jueves en ninguna.
No se construye un calendario sobre esto; se construye un experimento.

### 1.3 Pero el jueves no era un problema de conversión

El jueves concentra el 24 % de las sesiones y convierte un 1,0 %. Al abrirlo:

- **El 52 % de las sesiones del jueves vienen de Singapur**, entre las 05:00 y las 07:00.
- Cada una ve **1 página** y dura **~7 segundos**. 0 compras en todo el año.
- En los últimos 90 días, Singapur aporta **963 de 2.584 sesiones (37,3 %)**; en 12 meses,
  1.097 de 4.150 (26,4 %).

No es audiencia: es automatización (monitorización, crawler o salida de VPN). Consecuencias:

- Las **1.621 sesiones reales** de los últimos 90 días no son 2.584. La conversión real es
  ~1,6× mejor de lo que dice el informe: el 0,16 % de sesión→venta es en realidad ~0,25 %,
  y el 1,98 % de clic→compra, ~3,2 %. **El objetivo del 4 % está mucho más cerca de lo que
  parecía, y el diagnóstico anterior estaba pesimista por un artefacto de medición.**
- `scripts/cro-weekly.py` imprime desde hoy las dos cifras: total y sin Singapur.

## 2. Por qué la correlación no es la causa

Tres explicaciones rivales, y ninguna exige que la tristeza venda:

- **Selección de canal.** Tu tráfico entra por consultas de problema («cómo desbloquear»,
  «protección», «pesadillas»). Quien busca eso está mal ese día. Quien está bien no busca:
  compra cuando algo se lo recuerda. No estás viendo el efecto de la tristeza, estás viendo el
  filtro de tus palabras clave.
- **Momento de transición.** La gente compra en los cambios (ruptura, mudanza, año nuevo,
  cumpleaños, luna), no en el estado estable. El cambio se vive como crisis aunque sea
  neutro. Confundimos transición con tristeza.
- **Ruido, y ahora lo sabemos con número.** 9 ventas y 116 clics: cualquier patrón que veas
  es indistinguible de la casualidad, y ya hay dos patrones que se contradicen entre sí.

## 3. Lo que la psicología sí sostiene

- **La tristeza sube el gasto impulsivo y autodirigido** (Cryder, Lerner, Gross & Dahl, 2008:
  los participantes tristes pagaron ~30 % más por un objeto trivial). Es real, y es de
  laboratorio, con muestra pequeña y un objeto sin marca.
- **Y ese es justo el problema**: el gasto de reparación se hace para aliviar, no para usar.
  Predice reembolso, silencio y cero recurrencia. Es ingreso de una vez.
- **La alegría no compra: la alegría planifica.** Amplía el horizonte (Fredrickson), favorece lo
  prosocial y lo identitario. Un comprador contento compra **para otro**, compra **para
  completar** y compra **para pertenecer**. Tres cosas que un comprador triste no hace.
- **Lo que ambos estados comparten** es la palanca que sí se puede accionar: la **intención con
  un paso siguiente concreto**. Un deseo vago no compra, esté el ánimo como esté.

Y hay un dato propio que apunta en la misma dirección: ticket medio **8,30 USD**, **23 reseñas
en una app y cero en las otras once**, 7 suscriptores de correo tras un año. Ese es el perfil de
una clientela de urgencia: compra barato, una vez, y no vuelve ni lo cuenta. La tristeza no te
está dando un mercado; te está dando un techo.

## 4. Los tres compradores que la tristeza no te da

| Comprador | Qué necesita | Qué ya tienes | Qué falta |
|---|---|---|---|
| **El que regala** | una excusa y un precio de regalo | Codex a 4,99 $, portadas, 7 libros | una vía de regalo: página, texto de dedicatoria, enlace directo |
| **El que colecciona** | ver lo que le falta | 72 espíritus, 12 apps, 7 libros | un contador de progreso («te faltan 61») visible y compartible |
| **El que pertenece** | un sitio y un testigo | canal 1.998, coven 717, 72 fichas | el hilo de resultados del viernes, planificado y sin publicar |

Ninguno requiere que el cliente esté mal. Los tres requieren que esté **tranquilo y con tiempo**,
que es cuando se paga 9,99 o 29,99 en vez de 4,99.

## 5. La respuesta operativa: vender el momento, no el ánimo

Cinco palancas, de más barata a más cara:

1. **Calendario propio.** Tu nicho tiene fechas: luna nueva, llena, los ocho sábats, el cambio
   de año, Halloween. El comprador tranquilo no improvisa: espera la fecha. Las fechas no se
   escriben a mano — se generan con el mismo cálculo de fase que ya usa la app, para no
   publicar una luna equivocada.
2. **Post-rito, no pre-crisis.** El pico de disposición a comprar es **después** del resultado,
   no antes del problema. El hilo de resultados del viernes es el mejor escaparate que tienes
   y no cuesta un céntimo. Vender ahí el siguiente paso, nunca durante la urgencia.
3. **Regalo.** 4,99 $ es el ticket de regalo perfecto y estás en un nicho donde se regala
   (tarot, runas, grimorios). Es la única vía que convierte sin depender del ánimo de quien paga.
4. **Progreso visible.** «Llevas 11 de 72» engancha al que está bien y no avergüenza al que
   está mal. Es retención disfrazada de juego.
5. **Cadencia, no frecuencia.** Una pieza que valga por sí sola, sin enlace. La repetición sin
   regalo produce habituación y baja el CTR aunque la audiencia crezca.

## 6. Qué cambiar en el copy, concreto

### 6.1 Qué dice el copy hoy

Conteo en la portada (`index.html`, verificado hoy):

| Término | Apariciones |
|---|---|
| «no subscription» | 16 |
| «no tracking» | 6 |
| «free» | 24 |
| «celebrate» / «gratitude» | **0** |
| «success» | 1 |

El sitio está construido sobre **lo que no es**: sin suscripción, sin rastreo, sin cuenta.
Es un discurso de defensa. Funciona con quien ya está harto de las suscripciones —dolor— y no
con quien está ilusionado con empezar —deseo. La comunidad tiene la misma forma: rituales de
intención y de resultado, sin un solo espacio para **lo que salió bien**.

### 6.2 Qué se cambia

Regla 50/50: cada objeción defensiva va acompañada de una promesa positiva. No se quita el «sin
suscripción» —es un diferenciador real—, se equilibra.

- Fuera el marco de urgencia y de carencia: «cura tu bloqueo», «desesperado», «urgente»,
  «no puedes más». No es solo ética: te ata a un techo de 4,99 $ y a cero reseñas.
- Dentro el marco de oficio y de deseo: «qué vas a hacer esta luna», «el registro que vas a
  guardar», «el sigilo que vas a firmar». El mismo producto, otro comprador.
- Una sola llamada por página, y que nombre la **acción** (abrir la app, descargar el
  protocolo), no el alivio.

Ya aplicado (2026-11-29): ejemplos positivos en el generador de sigilos («apruebo el examen»,
«firmo el contrato»), la puerta de sigilos de la home dice que sirve para lo bueno, y el
calendario de Telegram añade post de sigilos positivos e hilo de celebración de fin de año.

Lo que no se hace: segmentar por duelo, crisis o depresión; urgencia en momentos de pérdida;
prometer que algo cambiará.

## 7. Orden de ejecución

| # | Acción | Coste | Aceptación |
|---|---|---|---|
| M1 | Publicar el hilo de resultados del viernes, 4 semanas seguidas | 0 | 5 registros de miembros reales |
| M2 | Medición limpia: excluir Singapur del denominador y comparar el martes contra el resto | 0 | informe con las dos cifras; 30 días de comparación |
| M3 | Página de regalo del Codex (4,99 $) con dedicatoria y enlace directo | 1 sesión | ≥1 compra declarada como regalo |
| M4 | Contador «te faltan N» en el hub de los 72 | 1 sesión | sesiones repetidas en el hub |
| M5 | Calendario 2027 de 12 fechas generado por cálculo, no a mano | 1 sesión | 12 fechas publicadas y enlazadas |
| M6 | Medir a 60 días: ticket medio, reseñas nuevas, recompra **y tasa de reembolso** (si sube con la conversión, el mensaje capta al cliente equivocado) | 0 | ticket ≥ 10 $, ≥5 reseñas nuevas y reembolsos ≤ hoy |

## 8. Lo que este análisis no prueba

- **No hay ninguna medición del estado de ánimo del comprador.** No existe en GA4 ni en
  Hotmart. Todo lo anterior es inferencia sobre el canal y el momento, no sobre la emoción.
- `purchase_click` es un clic en un enlace de compra, no una venta, y las dos series se
  contradicen en el día de la semana.
- El efecto de la tristeza en el gasto está medido en laboratorio con muestras pequeñas y
  objetos triviales. No está medido en compras de 30 $ con entrega digital.
- Quién genera el tráfico de Singapur no está identificado. Se sabe qué es (1 página, 7
  segundos, 0 compras, horario fijo) y cuánto pesa; no quién.

## 9. Fuentes

- Cryder, Lerner, Gross & Dahl (2008), *Misery is not miserly*, Psychological Science 19(6).
- Fredrickson (2001), *The role of positive emotions in positive psychology*, American
  Psychologist 56(3).
- Datos propios: GA4 `runReport` (`dayOfWeek`, `date`, `pagePath`, `country`, `hour`; filtro
  `eventName=purchase_click`), 2025-11-01 → 2026-11-28.
- Ventas: `python scripts/cro-weekly.py 400` → API de Hotmart, 9 ventas completas.

---

## 10. Auditoría del copy y cambios aplicados (2026-11-29)

Conteo en la portada antes de tocar nada:

| Término | Apariciones |
|---|---|
| «no subscription» | 16 |
| «no tracking» | 6 |
| «free» | 24 |
| «success» | 1 |
| «good» | 1 |
| «celebrate» / «gratitude» | **0** |

El sitio vendía por defensa: lo que no es, no lo que permite. Eso capta al que ya está harto y no al que está ilusionado.

**Regla 50/50:** cada objeción defensiva va acompañada de una promesa positiva. No se quita el «sin suscripción» —es un diferenciador real—, se equilibra.

Aplicado:

1. **Generador de sigilos** (`tools/sigil-generator.html`): tres ejemplos positivos clicables —aprobar el examen, firmar el contrato, mudarse— que rellenan la frase y dibujan el sigilo. Verificado en navegador: el trazo cambia con cada ejemplo.
2. **Selector de la home**: la puerta de sigilos dice que también sirve para lo bueno.
3. **Calendario de Telegram**: post de canal sobre sigilos para lo bueno y **hilo de celebración** de fin de año en el coven.

No se hace, por las razones de la sección 1: segmentar por duelo o crisis, usar urgencia en momentos de pérdida, ni prometer que algo cambiará.

**Métrica de control:** si la conversión sube **y los reembolsos también**, el mensaje está captando al cliente equivocado. El objetivo es subir conversión y bajar reembolsos a la vez.
