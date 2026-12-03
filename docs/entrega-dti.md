# Entrega a DTI: sitio de referencia del sistema de diseño

Cómo compilar, publicar y actualizar el sitio de referencia del sistema de diseño del INAP en un servidor de DTI.

## 1. Qué es

- Un **sitio estático**: solo archivos HTML, CSS, JavaScript, imágenes y fuentes. No tiene servidor de aplicaciones, base de datos, variables de entorno ni inicio de sesión.
- Cada página ya viene generada como HTML (prerenderizado), así que se ve aunque JavaScript tarde en cargar.
- No hace llamadas a servicios externos. Los únicos enlaces externos son a Figma y a GitHub, y se abren en otra pestaña.
- Tamaño publicado: unos 30 MB (la mayor parte son las capturas de pantallas de Figma).

## 2. Requisitos para compilar

| Herramienta | Versión |
|---|---|
| Node.js | 24.x (ver `.nvmrc`; con `nvm use` se selecciona sola) |
| npm | La que trae Node 24 |
| Git | Cualquiera reciente |

El servidor que publica el sitio no necesita Node: solo sirve los archivos ya compilados.

## 3. Compilar

```bash
git clone https://github.com/joshunhappy/inap-angular-reference.git
cd inap-angular-reference
nvm use            # o instalar Node 24
npm ci             # instala exactamente las versiones de package-lock.json
npm run build
```

- El sitio queda en **`dist/inap/browser/`**. Esa carpeta completa es lo que se publica.
- `npm run build` también genera `dist/wordpress/inap.css`, que es para el tema de WordPress y **no** se publica con este sitio.
- Antes de compilar, se generan automáticamente los datos de tokens e íconos (`src/app/generated/`). No se editan a mano.
- Para revisar que todo está bien: `npm test` (pruebas unitarias).

## 4. Dónde se publica

### En la raíz de un dominio o subdominio

Por ejemplo `https://sistema-de-diseno.inap.gob.gt/`. Con `npm run build` basta.

### En una carpeta de un dominio existente

Por ejemplo `https://inap.gob.gt/sistema-de-diseno/`. Hay que indicar la carpeta al compilar, con barra al inicio y al final:

```bash
npx ng build --base-href /sistema-de-diseno/
```

Todos los enlaces, imágenes, íconos y descargas del sitio son relativos a esa carpeta (probado con `/sistema-de-diseno/`).

## 5. Configuración del servidor web

Cada página es una carpeta con su `index.html`: `/patrones/anclas` se sirve desde `patrones/anclas/index.html`. El servidor debe:

1. Buscar `index.html` dentro de la carpeta pedida.
2. Para direcciones que no existen, responder **404** con el archivo `index.csr.html`, que muestra la página «Página no encontrada» del sitio.
3. Permitir que el sitio se muestre en un `iframe` **de su mismo origen**. Las plantillas (Home, Catálogo, Detalle de curso) se ven dentro de un `iframe` del propio sitio. Si el servidor envía `X-Frame-Options: DENY` o `frame-ancestors 'none'`, esas vistas quedan en blanco. Usar `SAMEORIGIN` / `frame-ancestors 'self'`.

### Nginx

```nginx
server {
  server_name sistema-de-diseno.inap.gob.gt;
  root /var/www/sistema-de-diseno;   # contenido de dist/inap/browser

  # Páginas, imágenes y descargas: siempre revisar si hay versión nueva.
  location / {
    try_files $uri $uri/index.html $uri/ =404;
    add_header Cache-Control "no-cache";
    add_header X-Frame-Options SAMEORIGIN always;
  }
  error_page 404 /index.csr.html;

  # Archivos con huella en el nombre (main-XXXX.js, chunk-XXXX.js, styles-XXXX.css): caché larga.
  location ~* ^/(main|chunk|styles)-[A-Za-z0-9_-]+\.(js|css)$ {
    add_header Cache-Control "public, max-age=31536000, immutable";
    add_header X-Frame-Options SAMEORIGIN always;
  }
}
```

En Nginx, un `add_header` dentro de un `location` reemplaza los del `server`: por eso `X-Frame-Options` va en cada bloque.

En una carpeta (`/sistema-de-diseno/`), usar `location /sistema-de-diseno/ { … }` con `alias` y `error_page 404 /sistema-de-diseno/index.csr.html;`.

### Apache

```apache
DirectoryIndex index.html
ErrorDocument 404 /index.csr.html
Header always set X-Frame-Options "SAMEORIGIN"

<FilesMatch "^(main|chunk|styles)-[A-Za-z0-9_-]+\.(js|css)$">
  Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\.html$">
  Header set Cache-Control "no-cache"
</FilesMatch>
```

### Política de seguridad de contenido (CSP), si se usa

- Cada página incluye scripts en línea cortos: el tema claro u oscuro antes de que cargue Angular (evita un parpadeo), la hidratación de Angular y la carga del CSS. Requiere `script-src 'self' 'unsafe-inline'`.
- Angular aplica estilos en línea: `style-src 'self' 'unsafe-inline'`.
- Todo lo demás es del mismo origen: `default-src 'self'; img-src 'self' data:; font-src 'self'; frame-src 'self'`.

## 6. Actualizar

Cada cambio llega al repositorio. Para publicarlo:

```bash
git pull
npm ci
npm run build          # o con --base-href si va en una carpeta
```

Después, reemplazar el contenido publicado por la nueva carpeta `dist/inap/browser/` **completa**, no solo los archivos cambiados: los nombres de los archivos JavaScript y CSS cambian en cada compilación. Lo más seguro es copiar a una carpeta nueva y cambiar el enlace o la ruta del servidor a esa carpeta, para que no haya un momento con archivos mezclados.

Qué cambió en cada versión: página Recursos › Registro de cambios del sitio.

## 7. Revisión después de publicar

- [ ] La portada carga y el botón de tema cambia entre claro y oscuro.
- [ ] Entrar directo a una página interna, por ejemplo `/patrones/anclas`, la muestra (no da 404).
- [ ] Una dirección inventada muestra «Página no encontrada» con código 404.
- [ ] Plantillas › Home muestra la página dentro del recuadro (si sale en blanco, revisar `X-Frame-Options`).
- [ ] Recursos › Descargas: los archivos CSS y los logos se descargan.
- [ ] La búsqueda (Ctrl K o ⌘ K) encuentra páginas.
- [ ] La consola del navegador no muestra errores de archivos que no cargan.

## 8. Contacto

Dudas sobre el contenido o el diseño:

Josh De La Cruz
Diseñador UX/UI
asesor.ucosip@inap.gob.gt
