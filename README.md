# Kino TV Latino 1.0.2

Plugin de Kino para mostrar televisión en vivo desde una lista M3U autorizada.

## Incluye
- Canales en la pestaña **En vivo** de Kino.
- Importación de una lista M3U que aporta el usuario.
- Guía XMLTV opcional.
- Actualización cada 12 horas.
- Oculta grupos comunes para adultos.

## No incluye canales
Este plugin no contiene señales, canales, películas ni series. Para ver televisión en directo, el usuario debe introducir una URL M3U de su proveedor o de una fuente pública cuya redistribución y uso estén permitidos. La guía XMLTV es opcional y también debe proceder de una fuente autorizada.

## Instalar en Kino
1. Sube `kino-plugin.json`, `plugin.js` y `README.md` a la raíz de un repositorio público de GitHub.
2. En Kino, entra en Ajustes → Plugins → Agregar.
3. Escribe `svazouiz-wq/kino-tv-latino`.
4. Revisa el permiso de reproducción desde los servidores indicados por la lista y acéptalo solo si confías en la fuente.
5. Abre Configurar en el plugin y pega la dirección de la lista M3U. La guía XMLTV se puede dejar vacía.
6. Abre la pestaña En vivo.

## Compatibilidad
Manifest basado en la documentación oficial de Kino, canales `apiVersion: 3`, con `home`, `resolve`, `liveCategories` y `liveChannels`.
