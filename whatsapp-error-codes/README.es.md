# Códigos de error de WhatsApp — referencia en lenguaje claro

También en: [English](README.md) · [Português](README.pt.md)

Todos los códigos de error que Meta documenta para la plataforma de WhatsApp Business (Cloud API, Embedded Signup, salud del número), más los que observamos al enviar y al dar de alta números, explicados en castellano, inglés, portugués e italiano: qué significan, qué hacer, si reintentar y quién tiene que actuar. Lo mantiene WAIA Connect, Tech Provider de Meta.

**→ https://waiaconnect.com/errores/**

## Qué hay acá

- [`whatsapp-error-codes.json`](whatsapp-error-codes.json) — el dataset (una entrada por código, los cuatro idiomas)
- [`whatsapp-error-codes.csv`](whatsapp-error-codes.csv) — lo mismo, una fila por código
- [`explain.js`](explain.js) — `explainMetaError(code, lang)` para Node / TypeScript, sin dependencias (+ `explain.d.ts`, `explain.test.js`)
- [`explain.py`](explain.py) — `explain_meta_error(code, lang)` para Python, sin dependencias (+ `test_explain.py`)
- [`examples/message-status-failed.js`](examples/message-status-failed.js) — manejar un webhook `message.status` fallido: mostrar la explicación y decidir si reintentar
- [`n8n/explain-meta-error.json`](n8n/explain-meta-error.json) — flujo de n8n: un nodo Code que traduce el código a su explicación (sin credenciales)
- [`TROUBLESHOOTING.md`](TROUBLESHOOTING.md) — checklist para conectar un número con Coexistence y los códigos más comunes del alta (en inglés)

## 25 códigos comunes

Los primeros 18 son los que más vemos en los envíos de WAIA Connect (90 días al 2026-12-01), en orden; el resto, códigos de envío y plantillas que aparecen seguido. Lista completa (257 códigos): https://waiaconnect.com/errores/

| Código | Qué significa | Qué hacer | ¿Reintentar? |
|---|---|---|---|
| [131052](https://waiaconnect.com/errores/131052) | Meta no pudo descargar el archivo | El enlace tiene que ser https, público y apuntar directo al archivo (no una página de Drive o Dropbox), sin vencer y dentro del tamaño que acepta Meta. | sí (a los 300 s) |
| [131026](https://waiaconnect.com/errores/131026) | Mensaje que no se pudo entregar | Causas típicas: el número no tiene WhatsApp, está mal escrito o sin código de país, la persona bloqueó al número, usa una versión vieja de WhatsApp o no aceptó sus condiciones. | no |
| [131047](https://waiaconnect.com/errores/131047) | Fuera de la ventana de 24 horas | Usar una plantilla aprobada para retomar la conversación; el texto libre vuelve a valer cuando la persona responde. | no |
| [130403](https://waiaconnect.com/errores/130403) | El negocio bloqueó a esa persona | Desbloquear el contacto en la app WhatsApp Business (o en WhatsApp Manager) si quiere volver a escribirle. | no |
| [131042](https://waiaconnect.com/errores/131042) | Problema con el medio de pago | Revisar la tarjeta en la configuración de pagos de Meta del portafolio (predeterminada, del mismo portafolio). | no |
| [131049](https://waiaconnect.com/errores/131049) | Marketing limitado a ese contacto | Reintentar después de 24 h; insistir antes baja la calidad del número. | sí (a los 86400 s) |
| [132000](https://waiaconnect.com/errores/132000) | Variables que no coinciden | Mandar un valor por cada {{n}} de la plantilla, en orden; lo más común: la plantilla lleva un archivo en el encabezado y el envío salió sin él. | no |
| [130472](https://waiaconnect.com/errores/130472) | Destinatario en un experimento | No depende del mensaje ni del número; reintentar no sirve. | no |
| [131005](https://waiaconnect.com/errores/131005) | Meta deniega el acceso | Mirar en WhatsApp Manager › Calidad de la cuenta si hay una restricción o revisión; probar un mensaje de prueba desde WhatsApp Manager (si Meta también lo rechaza, es de Meta); pedir la revisión o abrir un caso con… | no |
| [131053](https://waiaconnect.com/errores/131053) | Error al subir el archivo | Revisar el tipo y el tamaño del archivo y que el enlace apunte directo al archivo. | no |
| [10](https://waiaconnect.com/errores/10) | Meta rechazó el envío por permiso | Revisar en WhatsApp Manager el estado del número y de la cuenta: si figura limitado o bloqueado, Meta dice qué parte (número, cuenta de WhatsApp, negocio o app) y con qué código. | no |
| [131031](https://waiaconnect.com/errores/131031) | Cuenta de WhatsApp restringida | Mirar la salud de la cuenta y del número: si figura bloqueada o restringida, ver el motivo en WhatsApp Manager › Calidad de la cuenta y pedir la revisión. | no |
| [130497](https://waiaconnect.com/errores/130497) | No se puede escribir a ese país | Revisá el estado de la cuenta en Meta (Business Support Home, o la cuenta de WhatsApp Business › Calidad y límites) y apelá si corresponde. | no |
| [132001](https://waiaconnect.com/errores/132001) | Plantilla inexistente en el idioma | Una plantilla se identifica por nombre + idioma exactos: revisar los dos y que esté aprobada para ese número. | no |
| [100](https://waiaconnect.com/errores/100) | Parámetro inválido en el envío | Suele ser el destino (sólo dígitos, formato internacional completo, sin 0 inicial) o un texto de más de 4096 caracteres. | no |
| [131009](https://waiaconnect.com/errores/131009) | Parámetro inválido en la plantilla | Revisar: cantidad de variables (encabezado y cuerpo aparte), idioma EXACTO de la plantilla, variables vacías o con saltos de línea, parámetros de botón que la plantilla no tiene y el destino en formato internacional… | no |
| [131000](https://waiaconnect.com/errores/131000) | Error genérico de Meta | Reintentar en unos minutos. | sí (a los 300 s) |
| [132018](https://waiaconnect.com/errores/132018) | Salto de línea en un parámetro | Reemplazar los saltos de línea por « · » o comas y juntar los espacios. | no |
| [131048](https://waiaconnect.com/errores/131048) | Envíos frenados por spam | Bajar el volumen, mandar sólo a quien aceptó recibir, y revisar la calidad del número en WhatsApp Manager antes de volver a subir. | sí (a los 3600 s) |
| [131056](https://waiaconnect.com/errores/131056) | Demasiados mensajes a una persona | Espaciar los mensajes a esa persona; Connect los reintenta con espera. | sí (a los 60 s) |
| [130429](https://waiaconnect.com/errores/130429) | Demasiados mensajes por segundo | Reintentá en un momento y enviá más despacio. | sí (a los 60 s) |
| [131051](https://waiaconnect.com/errores/131051) | Tipo de mensaje no admitido | Enviá un tipo de mensaje admitido (texto, plantilla, imagen, documento…). | no |
| [132012](https://waiaconnect.com/errores/132012) | Formato de variables incorrecto | Mandar cada parámetro con el tipo que pide la plantilla (texto, imagen, documento, moneda, fecha). | no |
| [131021](https://waiaconnect.com/errores/131021) | Envío a tu propio número | Enviá a otro número; para probar, usá un teléfono distinto del conectado. | no |
| [190](https://waiaconnect.com/errores/190) | Permiso de acceso vencido | Volvé a conectar tu número desde el panel: eso genera un permiso nuevo. | no |

## Cómo usarlo

```js
const { explainMetaError } = require("./explain.js");
const e = explainMetaError(131047, "es");
// { code: '131047', title, explanation, action, retryable: false, retryAfterSeconds: null, url, ... } — null if unknown
```

```python
from explain import explain_meta_error
e = explain_meta_error(131047, "es")
```

```bash
node --test whatsapp-error-codes/            # Node tests
python -m unittest discover -s whatsapp-error-codes   # Python tests
```

Cada entrada tiene `code`, `family`, `official` (false = no está en las páginas de Meta, lo observamos nosotros), `scope`, `category`, `retryable`, `retryAfterSeconds`, `responsible`, `title` / `explanation` / `action` / `url` por idioma (`en`, `es`, `pt`, `it`), `sourceUrls`, `verifiedOn` y `origen` (`oficial` = en las páginas de Meta, `observado` = lo vimos nosotros; va al final de cada entrada y como última columna del CSV, sin cambiar los campos de antes).

Los mismos archivos se sirven en https://waiaconnect.com/data/whatsapp-error-codes.json · https://waiaconnect.com/data/whatsapp-error-codes.csv

## Fuentes

Los códigos y sus familias salen de las páginas oficiales de Meta, leídas el 2026-11-30:

- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes
- https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/errors
- https://developers.facebook.com/documentation/business-messaging/whatsapp/support/health-status

Las explicaciones, qué hacer, si reintentar y quién actúa son nuestras (WAIA Connect), escritas a partir de esas páginas y de lo que vemos al enviar mensajes y dar de alta números; no son texto de Meta. Los códigos con `official: false` no figuran en las páginas de Meta. Ante la duda, manda la documentación de Meta.

## Licencia

Los datos (`whatsapp-error-codes.json`, `.csv`) tienen licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) — ver [LICENSE-DATA](LICENSE-DATA). Atribución: **WAIA Connect — waiaconnect.com**. El código (`explain.*`, `examples/`, `n8n/`) es MIT, como el resto del repo.

<sub>Generado desde el catálogo de WAIA Connect; no se edita a mano (los cambios se pisan).</sub>
