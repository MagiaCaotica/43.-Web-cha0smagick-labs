# Plan corto — redirects `/go/<app>-app` para la campaña de vídeo

**Fecha:** 2026-12-26 · **Origen:** `docs/PLAN-VIDEO.md` (aprobado) · **Estado:** ejecutado.

## Objetivo
Cada `/go/<app>-app` debe llevar al usuario a Google Play con el paquete correcto y
reenviar los parámetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` como
`referrer` de Play para poder atribuir instalaciones/ventas por pieza.

## Archivos
- `go/sigil-app/index.html` → `com.app.goetiansealsgeneratorapp`
- `go/goetia-app/index.html` → `com.cha0smagick.sigilgeneratorfinal`
- `go/tarot-app/index.html` → `com.cha0smagick.unofficialraiderwaite`
- `go/noctem-app/index.html` → `com.cha0smagicklabs.noctemapp`
- `go/psi-app/index.html` → `com.cha0smagicklabs.zenercards`

## Criterio de aceptación
- `noindex,nofollow`; sin cookies ni scripts externos.
- Conserva los UTM de la URL entrante en `referrer` (URL-encoded) y abre la ficha Play del
  paquete correcto; sin parámetros, abre Play igualmente.
- Funciona con JavaScript desactivado mediante enlace visible; `go/` no se indexa.
- No se tocan los `/go/<slug>` existentes (p. ej. `/go/sigilo` sigue yendo a la guía).
