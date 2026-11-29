# EURASIAM — sitio web corporativo

Proyecto multipágina estático preparado para publicar en GitHub o en un hosting con dominio propio.

## Estructura
- `index.html`: portal principal EURASIAM.
- `freight-forwarder.html`: página independiente Freight Forwarder.
- `express.html`: página independiente Express.
- `warehouse.html`: página independiente Warehouse.
- `css/styles.css`: estilos responsive, componentes y animaciones.
- `js/app.js`: navegación, footer, animaciones al hacer scroll y formulario.
- `datos/site-data.js`: datos de contacto, teléfono y redes.
- `img/`: favicon y notas de recursos visuales.

## Publicación
Sube todo el contenido de esta carpeta al directorio público del hosting (por ejemplo `public_html`) o a la raíz de un repositorio GitHub Pages. Mantén la estructura de carpetas.

## Contacto y formulario
El número configurado es `+51 937 148 353` (formato internacional `51937148353`).
Los formularios preparan una solicitud y abren WhatsApp con los datos rellenados. No guardan registros en una base de datos ni envían correos automáticamente. Para almacenar leads, enviar notificaciones o administrar solicitudes, conectar un backend/form service y configurar su endpoint.

## Datos pendientes de validar antes de producción
1. Confirmar el correo público principal: se proporcionó `ealva@eurasiamworld.com`; en material anterior también aparece `info@eurasiam.com`.
2. Incorporar los logotipos maestros oficiales en SVG/PNG de cada submarca. El lockup actual es una representación tipográfica provisional, no sustituye los artes originales.
3. Confirmar dirección, horarios, servicios específicos y redes oficiales de EURASIAM Warehouse.
4. Validar textos comerciales, políticas de privacidad y tratamiento de datos del formulario.
5. Reemplazar o descargar localmente las fotografías remotas si se desea independencia total de terceros.

## Importante
El contenido de Freight Forwarder incorpora servicios indicados en el material comercial compartido. Las descripciones de Express y Warehouse se limitan a la información suministrada en la conversación y las referencias visuales; ampliar únicamente después de validar los datos operativos.


## Actualización visual
- Se integraron los archivos de marca proporcionados: `img/logo-eurasiam-worldwide.png`, `img/logo-eurasiam-freight-forwarder.png` y `img/logo-eurasiam-warehouse.png`. El logotipo del grupo se muestra sin reconstruir ni estirar.
- Se añadieron la franja de servicios, propósito y visión de trabajo, tiendas internacionales en Express, beneficios y microinteracciones.
- El formulario prepara la solicitud y abre WhatsApp al número principal configurado. No almacena datos en una base de datos.
- Las fotografías editoriales se cargan desde URLs de Unsplash; para producción se recomienda reemplazarlas por fotografías corporativas propias/autorizadas dentro de `img/`.
- El contenido de propósito y visión es una redacción propuesta basada en los pilares corporativos compartidos; validar el texto institucional antes de publicarlo.
