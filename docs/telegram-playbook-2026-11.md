# Telegram: por qué lo que hacéis no convierte y cómo se hace

**Fecha:** 2026-11-29
**Base:** canal 1.998 · coven 717 · 1.101 URLs · 70 herramientas · 4 canales (los dos de Magia del Caos y los dos del estudio).

---

## 1. Diagnóstico: la técnica actual

Lo que se está haciendo es **difundir enlaces al propio contenido** en el canal y, por simetría, en el grupo. Desde tres disciplinas, eso falla por razones distintas:

**Antropología (Mauss, Turner, Bourdieu)**
- Un canal que solo pide clics rompe la lógica del **don**: en una comunidad oculta se da primero (un método, una respuesta, un resultado) y la reciprocidad llega sola. Un enlace sin regalo es una petición.
- El grupo es un espacio **liminal**: allí se experimenta, se falla y se comenta. Meter ahí el mismo mensaje del canal convierte el ritual en escaparate y expulsa la conversación.
- Sin **capital simbólico** repartido (reconocer a quien practica y lo cuenta), el único que habla es el dueño. Una comunidad con un solo orador es una audiencia.

**Sociología (Rogers, Katz-Lazarsfeld, Granovetter)**
- La difusión no la hace el emisor: la hacen los **early adopters** (13,5 %) mostrando uso. Si nadie del grupo enseña su sigilo o su registro, el resto no tiene modelo que imitar.
- **Flujo en dos pasos**: el fundador es líder de opinión, pero el crecimiento viene del paso miembro → miembro. Eso exige material compartible, no enlaces al blog.
- **Lazos débiles** (Granovetter): quien trae gente nueva no es el núcleo, es el conocido que comparte una imagen. El artefacto compartible vale más que veinte posts.

**Psicología del consumo (Cialdini, Zeigarnik, IKEA)**
- Exposición repetida a lo mismo produce **habituación**: el CTR cae aunque el canal crezca.
- **Prueba social**: se compra lo que otros como yo ya usan y enseñan. En un grupo, ver tres registros vale más que un descuento.
- **Efecto IKEA y Zeigarnik**: quien construye su sigilo o empieza el protocolo de 7 días valora más y vuelve a cerrar el ciclo. Un enlace no abre ningún ciclo; una tarea sí.
- **Compromiso y coherencia**: un paso público pequeño (publicar el objetivo del día 1) predice el siguiente (comprar la app para registrar).

**Conclusión honesta:** el canal no está roto; está haciendo el trabajo equivocado. Sirve para **autoridad y retención**, no para captar. El grupo sirve para **conversación y prueba social**, no para difundir. Hoy los dos hacen lo mismo y por eso ninguno rinde.

Y falta lo básico: **medición**. Sin UTM por formato no se sabe si alguna vez funcionó.

---

## 2. La estrategia recalculada

### Roles separados

| Sala | Función | Qué se publica | Qué no |
|---|---|---|---|
| **Canal** (1.998) | Autoridad y calendario | 3 posts/semana: herramienta, caso, calendario lunar | Enlaces al blog sin motivo |
| **Coven** (717) | Práctica y prueba social | 1 consigna/día + 2 hilos abiertos/semana + respuestas | Promoción, enlaces de producto |
| **Estudio** (canal/grupo) | Producto y soporte | Changelog y dudas | Contenido ritual |

### Regla 60/30/10

- **60 % útil y sin enlace**: método, correspondencias, corrección de errores, respuesta a una duda real.
- **30 % de miembros**: resultado, registro, sigilo de otra persona (con permiso).
- **10 % producto**: una vez por semana como máximo en el canal; cero en el grupo salvo el mensaje fijado.

### Rituales semanales (el motor)

| Día | Canal | Coven |
|---|---|---|
| Lunes | Consigna del sigilo de la semana (imagen) | Hilo: «¿qué intención trabajas esta semana?» |
| Miércoles | Caso: un trabajo, qué se hizo y qué pasó | «Pregunta al círculo»: 5 respuestas del fundador |
| Viernes | — | **Hilo de resultados**: qué funcionó y qué no, con formato de registro |
| Luna nueva / llena | Ritual cronometrado (fase y hora) | Quien quiera, comparte su registro |

El viernes es el post que más importa: es donde se genera la prueba social que vende, sin vender.

### El artefacto compartible

La app y la web ya generan una tarjeta 1080×1080 con el sigilo. La estrategia es que **el miembro comparta su resultado**, con marca de agua y UTM, en su historia o en otro canal. Eso es difusión por lazo débil, y no cuesta nada.

### Arranque en frío (sin cuentas falsas)

1. Invitar a **5 practicantes reales** (compradores o miembros activos) a publicar su primer registro el viernes.
2. Responder **todas** las preguntas de la primera semana: la velocidad de respuesta es la norma que enseña cómo se usa el grupo.
3. Fijar en el grupo las reglas y el enlace al protocolo de 7 días.

### Medición

Cada enlace lleva UTM por **formato y sala**, no por producto:

`utm_source=telegram&utm_medium=channel|group&utm_campaign=ritual|tool|case|result&utm_content=semana`

Se mide en GA4 (`sessionSource=telegram`) y en Hotmart (origen del pedido). Objetivo a 30 días: **40 clics desde el canal, 15 desde el grupo, 1-2 ventas atribuidas**. Si el canal no pasa de 1 % de clic por post, el formato está mal, no el canal.

---

## 3. Calendario de cuatro semanas

Archivo listo para copiar: `content-calendar/telegram-2026-12.json` (12 posts de canal + 12 consignas de coven, con UTM).

---

## 4. Lo que se deja de hacer

- Reenviar el mismo enlace al canal y al grupo.
- Publicar más de una vez al día en el canal.
- Vender en el grupo.
- Pedir clics sin dar nada en el mismo mensaje.
- Medir por «cuántos posts» en vez de por clics y ventas.


---

**Mensaje de lanzamiento:** \email-sequences/telegram-offer-2026-11.md\ (una sola vez, y no se repite en 7 días).
