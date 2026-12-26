# MailerLite y dominio de envío — verificación 25-dic-2026

Comprobado con la API de MailerLite (cuenta 2539880, `MAILERLITE_API_KEY` del `.env`) y
consultas DNS públicas (DNS-over-HTTPS de Google + resolutor local).

## 1. Estado de MailerLite

| Elemento | Estado |
|---|---|
| Grupos | `Lead Magnet - Chaos Magick EN` (id 194257476613310137, 13 activos) y `Lead Magnet - Magia del Caos ES` (id 194257507643819858, 3 activos) |
| Automatizaciones | Solo las 2 de lead magnet: `EN Lead Magnet - Chaos Magick Guide` (194378774476752390) y `ES Lead Magnet - Guia Magia Caos Workflow` (194262410018686857). **No hay automatización de lista de espera ni post-compra del curso** |
| Dominio autenticado | `account.settings.intercom_tags` = **"No Authenticated domain"** |
| API para automatizaciones | Lista las existentes (`GET /automations` 200); no hay endpoint público para crear automatizaciones |

## 2. DNS del dominio (25-dic-2026)

| Registro | Resultado |
|---|---|
| `cha0smagicklabs.com` TXT (SPF) | **vacío** (sin registro SPF) |
| `_dmarc.cha0smagicklabs.com` TXT | **NXDOMAIN** (sin DMARC) |
| `litesrv._domainkey.cha0smagicklabs.com` (DKIM MailerLite) | **NXDOMAIN** |
| `mail.` / `send.` subdominios | **NXDOMAIN** |

Conclusión: los correos de MailerLite salen **sin SPF, sin DKIM y sin DMARC** del dominio;
riesgo alto de spam/rebote. No se puede arreglar desde el repo: requiere acceso al DNS del
dominio (Cloudflare/registrador).

## 3. Qué hace falta (dueño)

1. En MailerLite → Settings → Domains: añadir `cha0smagicklabs.com` (o subdominio de envío) y
   copiar **exactamente** los registros SPF, DKIM (CNAME) y DMARC que muestre el panel a la
   zona DNS del dominio.
2. Verificar en MailerLite hasta que aparezca «Authenticated domain» y enviar un correo de
   prueba a Gmail/Outlook para comprobar SPF/DKIM/DMARC (`pass`).
3. Crear las automatizaciones del curso (o darlas de alta y avisar para cargar los JSON):
   - Lista de espera EN: grupo del formulario `UOlyYH`, 5 correos de
     `email-sequences/chaos-course-waitlist-en.json`.
   - Lista de espera ES: grupo del formulario `I95d94`, 5 correos de
     `email-sequences/chaos-course-waitlist-es.json`.
   - Post-compra EN/ES: etiqueta `tag_buyer_chaos_course_en` / `..._es` (webhook Hotmart o
     automatización nativa) + 4 correos de `chaos-course-postpurchase-{en,es}.json`.
4. Cuando exista dominio autenticado, avisar para registrar la comprobación en
   `docs/avance-5000.md`.
