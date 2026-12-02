# Consideraciones de desarrollo: plataforma de cursos (Angular) y sitio institucional (WordPress)

Documento de referencia para el equipo de desarrollo. Reúne las reglas que aplican a todo el rediseño y no a una sola pantalla. Se actualiza a medida que se toman decisiones.

Estado de cada punto:

- **Decidido:** acordado, se implementa así.
- **Propuesta:** recomendación de diseño, pendiente de confirmar.
- **Pendiente:** falta información o una decisión.

## Índice

1. [Plataformas y alcance](#1-plataformas-y-alcance)
2. [Encabezado y pie de página](#2-encabezado-y-pie-de-página)
3. [Inicio de sesión y registro](#3-inicio-de-sesión-y-registro)
4. [Búsqueda](#4-búsqueda)
5. [Tema claro y oscuro](#5-tema-claro-y-oscuro)
6. [Enlaces entre sitios y Aula Virtual](#6-enlaces-entre-sitios-y-aula-virtual)
7. [Breadcrumb](#7-breadcrumb)
8. [Tokens y estilos compartidos](#8-tokens-y-estilos-compartidos)
9. [Contenido editable](#9-contenido-editable)
10. [Accesibilidad común](#10-accesibilidad-común)
11. [Notas por pantalla](#11-notas-por-pantalla)

---

## 1. Plataformas y alcance

**Decidido**

| Plataforma | Contenido | Implementa |
|---|---|---|
| **Angular** (plataforma de cursos) | Home, catálogo, búsqueda, detalle de curso, inicio de sesión y registro, cuenta y perfil, módulos de administración, perfil institucional | Equipo de desarrollo |
| **WordPress** (sitio institucional) | Fortalecimiento institucional, Recursos, Institución, Noticias, Eventos, Transparencia, Contacto. Una landing propia se diseñará más adelante | Josh De La Cruz |
| **Moodle** (Aula Virtual) | Aula virtual de los cursos | Sin cambios |

- Todo lo diseñado hasta ahora en Figma corresponde a Angular.
- Los cursos se sirven desde Angular. Si WordPress muestra cursos, enlaza a Angular.

## 2. Encabezado y pie de página

**Decidido**

- Cada plataforma implementa su propio encabezado y pie. No hay un componente compartido entre ambas.
- **El diseño es el mismo en las dos:** colores, tipografía, medidas, espaciado y comportamiento. El usuario no debe notar el cambio de plataforma.
- **El contenido del menú es propio de cada plataforma.** Fortalecimiento, Recursos e Institución pertenecen a WordPress y no van en el menú de Angular. El menú de WordPress se administra desde WordPress, sin tocar Angular.
- Solo Angular tiene la versión con sesión iniciada: botón de usuario y menú desplegable de cuenta.
- En Figma, los componentes Navbar y Mobile Menu tienen la propiedad **Platform** (`WordPress` / `Angular`). Las pantallas de Home, Curso y Cuenta usan `Angular`.

**Contenido del menú de Angular** (sigue la oferta actual de https://inap.gob.gt/app/)

| Zona | Opciones |
|---|---|
| Barra superior | Portal institucional (enlace a WordPress), Ayuda · Aula virtual, Modo oscuro |
| Barra principal | **Cursos** (desplegable), Áreas de formación, Programas, Cómo inscribirse · buscador · Iniciar sesión / Regístrate o botón de usuario |
| Desplegable «Cursos» (Mega Menu `Menu=Cursos`) | Agenda académica: Cursos con opción a certificación, Cursos y diplomados, Estudios de posgrado, Investigación y asesoría técnica. Empieza aquí: Para servidores públicos, Para gobiernos locales. Destacado: Oferta Académica (PDF) |
| Celular | Cursos (se expande con las mismas opciones), Áreas de formación, Programas, Cómo inscribirse. Bloque azul oscuro: Aula Virtual, Portal institucional, Ayuda. Al final: Modo oscuro e Iniciar sesión / Regístrate o «Mi cuenta» |

**Barra y menú en celular, con sesión iniciada** (Decidido)

- La barra muestra tres botones: lupa, avatar y menú.
  - **Lupa:** abre la búsqueda a pantalla completa con búsquedas recientes, populares y tipos de curso. Al escribir, muestra sugerencias de cursos.
  - **Avatar:** abre «Mi cuenta» a pantalla completa, con las opciones que corresponden al rol del usuario.
  - **Menú:** abre el menú principal.
- **Barra superior siempre visible:** al abrir cualquiera de los tres (búsqueda, «Mi cuenta» o menú), la barra con el logo de INAP y el botón de cerrar se queda arriba. El usuario siempre sabe dónde está y cómo salir.
- **Búsqueda:** el campo de búsqueda va debajo de esa barra, con el mismo patrón que «Mi cuenta» y el menú.
- **Menú principal:** el encabezado (logo y cerrar) queda fijo arriba y el pie (Modo oscuro y la fila de cuenta) queda fijo abajo. Solo la lista del medio se desplaza. La lista lleva un relleno inferior igual a la altura del pie, para que al llegar al final ninguna opción quede detrás del pie.
**Barra y menú en celular, sin sesión iniciada** (Decidido)

- La barra muestra la lupa, el botón **«Regístrate»** y el menú. Es el patrón de la mayoría de sitios y deja a la vista la acción principal para un usuario nuevo. En pantallas de menos de 360 px no cabe (a 320 px la página se desplazaría de lado): la barra muestra solo la lupa y el menú, y «Regístrate» queda en el pie del menú. Aplica a Angular y WordPress (`max-[359px]:hidden`).
- En el menú principal, «Iniciar sesión» y «Regístrate» van en el pie fijo, con el mismo comportamiento de encabezado y pie fijos que con sesión iniciada.

**«Mi cuenta» con sesión iniciada**

- **«Mi cuenta» del administrador:** la sección «Administración» empieza cerrada. Es un botón con `aria-expanded` que muestra u oculta los módulos. Mi aprendizaje, Aula Virtual, Configuración y Cerrar sesión siempre están visibles.

## 3. Inicio de sesión y registro

**Decidido**

- La sesión existe solo en Angular. WordPress no sabe si el usuario inició sesión.
- WordPress muestra siempre «Iniciar sesión» y «Regístrate». Enlazan a las páginas de inicio de sesión y registro de Angular (`/login` y `/registro`).
- **Usuario con sesión ya iniciada:** si entra a `/login` o `/registro` (por ejemplo, desde WordPress), Angular no muestra el formulario. Lo lleva directamente a la plataforma con su sesión. Así el usuario no cree que perdió la sesión al ver «Iniciar sesión» en WordPress.

- El destino de esa redirección es el **Home** de Angular, igual que después de iniciar sesión. El sistema ya lo valida (confirmado por Pablo, 29 oct 2026).

**Propuesta** (Figma: pantallas «Login • …», «Registro • …» y «Recuperar • …» en Desktop y Mobile, Light y Dark; usan `Auth / Desktop` y `Auth / Mobile`)

- **Páginas:** `/login`, `/registro` y `/recuperar-contrasena`. Misma plantilla, sin encabezado ni pie de página: la página ocupa toda la pantalla. En escritorio, un panel con el logo de INAP, el mensaje y las ondas de fondo a la izquierda, y el formulario a la derecha (400 px); en celular, el logo arriba del formulario. El logo (160 px de ancho) es un enlace al inicio con `aria-label="INAP, ir al inicio"`. Sin breadcrumb.
- **Etiquetas visibles arriba de cada campo** (componente Field). No se usan etiquetas flotantes ni solo placeholder: el placeholder desaparece al escribir y no pasa el contraste mínimo.
- **Iniciar sesión:** correo y contraseña. «¿Olvidaste tu contraseña?» va junto a la etiqueta de la contraseña. Si los datos no coinciden, un solo mensaje arriba del formulario: «El correo o la contraseña no son correctos…». No se dice cuál de los dos falló. El correo se conserva y la contraseña se borra.
- **Contraseña con botón para mostrarla** (ícono de ojo dentro del campo): `<button type="button" aria-label="Mostrar contraseña" aria-pressed="false">`. Cambia a «Ocultar contraseña» y al ícono `eye-off`.
- **Registro:** DPI, correo y contraseña. Sin «Confirmar contraseña» (**Decidido**, 17 nov. 2026): el botón de mostrar cumple esa función y es un campo menos. El servicio no exige el campo `confirm` (Pablo, 13 nov. 2026), así que el registro deja de enviarlo. Pablo recomendaba mantenerlo; se quita porque el usuario puede revisar lo que escribió con el botón de mostrar y, si se equivoca, recuperar la contraseña.
  - DPI: solo números, se muestra agrupado «0000 00000 0000» mientras se escribe; se envía sin espacios. `inputmode="numeric"`, `autocomplete="off"`.
  - «¿No tienes DPI? Regístrate con tu pasaporte» cambia el DPI por «Número de pasaporte»: letras y números, hasta 9 caracteres, sin país (igual que el registro actual).
  - Requisitos de la contraseña visibles desde el inicio y marcados mientras se escribe (componente Password Rule). Son los que valida hoy la plataforma: al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo. Cada requisito anuncia su estado con texto `sr-only`, no solo con color.
  - Atributos `autocomplete`: `email`/`username` en el correo, `current-password` al iniciar sesión, `new-password` al registrarse y al crear una nueva contraseña.
- **Errores del formulario:** se validan al enviar. Arriba aparece un resumen («Revisa los 2 campos marcados…») con `role="alert"`, y cada campo muestra su mensaje con `aria-invalid="true"` y `aria-describedby`. El foco va al primer campo con error. Los mensajes dicen cómo corregir («El DPI debe tener 13 dígitos. Escribiste 9.»).
- **Cuenta deshabilitada:** si el servicio responde 403 «Usuario deshabilitado.», el aviso dice «Tu cuenta está deshabilitada. Para reactivarla, escríbenos desde la página de contacto.» con el botón «Contactar a INAP».
- **Correo ya registrado:** el mensaje ofrece iniciar sesión o recuperar la contraseña.
- **Recuperar contraseña:** se pide el correo y se envía un enlace. La confirmación no dice si el correo existe («Si hay una cuenta con…»), para no revelar quién está registrado. Desde el enlace se crea la nueva contraseña con los mismos requisitos; al guardarla, regresa a iniciar sesión con un aviso de éxito (`role="status"`).
- **«Recuperar usuario»** se presenta como «¿No recuerdas con qué correo te registraste? Recupéralo con tu DPI o pasaporte». Hoy muestra el correo completo; se mostrará parcialmente oculto (por ejemplo «a•••@correo.com»), porque el DPI no es un dato secreto. El sistema lo permite (Pablo, 13 nov. 2026).
- **Pendiente:** cuánto tiempo es válido el enlace de recuperación y si la validación del correo puede aceptar mayúsculas y dominios de más de 4 letras (consulta enviada a Pablo: «Rediseño: inicio de sesión y registro», correo del 4 nov. 2026).

### Completar perfil

**Propuesta** (Figma: pantallas «Perfil • …» en Desktop y Mobile, Light y Dark; flujo de prototipo «Perfil • Completar»)

- **Ya no bloquea después del registro.** Al registrarse, el usuario llega a su inicio (`/perfil`) con un aviso: «Completa tu perfil para inscribirte en cursos», con el botón «Completar perfil». Puede navegar y explorar cursos sin completarlo.
- **Se pide al inscribirse.** Si el perfil está incompleto, «Inscribirme» abre el formulario con la miniatura y el nombre del curso arriba («Te estás inscribiendo en…»), en los dos pasos, para que el usuario reconozca el curso. Si entra desde el aviso del inicio, ese recuadro no aparece. Al guardar, regresa a ese curso con un aviso (`role="status"`): «Tu perfil está completo. Ahora confirma tu inscripción en este curso.» La dirección conserva el curso (por ejemplo `/perfil/completar?curso=…`).
- **Dos pasos en lugar de cinco:**
  - Paso 1, «Tus datos»: nombres, apellidos, fecha de nacimiento, celular y nacionalidad. Aparte, «Datos para estadísticas»: género, identidad cultural y comunidad lingüística, con una línea que explica para qué se usan.
  - Paso 2, «Estudios y trabajo»: grado académico, profesión u oficio, colegio profesional (opcional), sector, institución o empresa, departamento y municipio donde vive, y la casilla «Trabajo en el mismo departamento y municipio» marcada por defecto (si se desmarca, aparecen los campos del trabajo).
- **No se vuelven a mostrar** el DPI, el pasaporte ni el correo: ya se pidieron en el registro.
- **Centro de capacitación (delegación):** se recomienda el más cercano según el departamento donde vive, con «Elegir otro centro». Ya no es el primer paso ni aparece el aviso «no podrás editarla de nuevo».
- **Progreso:** «Paso 1 de 2 · Tus datos» con una barra de dos segmentos. En código, una lista ordenada con `aria-current="step"` en el paso actual.
- **Errores:** los mismos criterios de Acceso: resumen arriba con `role="alert"`, mensaje en cada campo con `aria-invalid` y `aria-describedby`, foco al primer error. El botón «Continuar» nunca está deshabilitado.
- **Fecha de nacimiento** en formato DD/MM/AAAA, con ejemplo debajo; no se usa el selector de fecha en formato mm/dd/yyyy.
- **Sin ventanas de confirmación.** Se quitan «¿Completar perfil?» y «Gracias por actualizar tu perfil».
- **Revisión cada 6 meses:** en lugar de repetir el formulario, una página «Revisa tus datos» que explica para qué se usan (diplomas y reportes de capacitación) y muestra los datos en dos secciones, «Tus datos» y «Estudios y trabajo», cada una con su enlace «Editar» (`aria-label` «Editar tus datos» / «Editar estudios y trabajo»), que abre el paso correspondiente del formulario. Para confirmar, la casilla «Revisé cada dato y está correcto» y el botón «Confirmar mis datos» (actualiza la fecha de revisión). El botón no se deshabilita: si la casilla no está marcada, muestra el error en la casilla (`aria-invalid`, mensaje con `aria-describedby`) y le pasa el foco. No bloquea el inicio. Se pidió así para que no se pueda descartar con un solo clic, porque DIFOGI usa estos datos en sus reportes (comentario de Pablo, 13 nov. 2026).
- La inscripción puede guardar el perfil y regresar al curso (Pablo, 13 nov. 2026).
- **Pendiente:** confirmar con el equipo de desarrollo y con la Licda. Eluvia Morales si la delegación se puede cambiar, qué datos son obligatorios por ley o por reportes, si se puede agregar «Prefiero no decir» y si la revisión de 6 meses es necesaria (consulta enviada a Pablo y a la Licda. Eluvia: «Rediseño: completar el perfil al inscribirse», correo del 5 nov. 2026).

## 4. Búsqueda

**Decidido**

- Cada plataforma tiene su propia búsqueda, con el mismo diseño del buscador.
- **Angular:** busca cursos. Muestra sugerencias mientras se escribe y lleva a `/busqueda`.
- **WordPress:** busca noticias y páginas del sitio institucional, como se muestra en el diseño.
- **Sugerencias:** ninguna plataforma muestra resultados de la otra. Las dos usan la misma estructura (componente Search Suggest, propiedad `Platform`):
  - **Sin escribir:** búsquedas recientes, populares (chips) y un grupo para explorar.
  - **Al escribir:** sugerencias de texto con la coincidencia en negrita, resultados agrupados por tipo (ícono, título y una línea de detalle) y «Ver todos los resultados para “…”».

| Grupo | Angular | WordPress |
|---|---|---|
| Explorar (sin escribir) | Explora por tipo: tipos de curso | Explora por sección: Noticias, Transparencia |
| Resultados (al escribir) | Cursos y programas · Área de formación | Noticias y eventos · Páginas |
| Línea de detalle | Tipo · área · edición | Tipo · fecha, o sección · tipo de documento |
- **Enlace a la plataforma de cursos (solo WordPress):** al final de las sugerencias, en los dos estados, va «¿Buscas cursos? Ir a la plataforma de cursos». Lleva a la búsqueda de Angular (`/busqueda`); si ya hay texto escrito, lo envía como `?q=…`. Es un enlace entre sitios: abre en la misma pestaña y no lleva ícono de enlace externo (ver punto 6). No muestra resultados de Angular.
- **Buscador de la barra en el inicio (Angular y WordPress):** en el Home de Angular y en el inicio del sitio institucional empieza oculto, porque la página ya tiene el buscador principal en el hero. Aparece cuando el buscador del hero sale de la vista al desplazarse, y se oculta de nuevo al regresar arriba (por ejemplo, con `IntersectionObserver`). En celular aplica igual a la lupa de la barra. Mientras está oculto no recibe foco ni lo anuncian los lectores de pantalla (`inert` o `visibility: hidden`, no solo opacidad). En las demás páginas de los dos sitios, el buscador de la barra siempre está visible. En los diseños, las pantallas de inicio muestran el buscador de la barra oculto (opacidad 0 %); el resto de pantallas lo muestran visible.
- **Placeholder del buscador:** Angular «Busca cursos, diplomados o temas»; WordPress «Busca noticias, eventos o páginas».

## 5. Tema claro y oscuro

**Propuesta**

- Ambas plataformas siguen por defecto la preferencia del dispositivo (`prefers-color-scheme`).
- El botón «Modo oscuro» guarda la elección del usuario en cada plataforma por separado (por ejemplo, en `localStorage`). Un usuario que lo cambie en una puede tener que cambiarlo de nuevo en la otra.
- Los dos temas usan los tokens de `inap-theme.css` (ver punto 8).

## 6. Enlaces entre sitios y Aula Virtual

**Propuesta**

- Los enlaces entre Angular y WordPress abren en la misma pestaña y no llevan ícono de enlace externo: para el usuario es un solo sitio. Usan URL absolutas.
- **Aula Virtual (Moodle)** es el único destino externo. Abre en otra pestaña, lleva el ícono `arrow-up-right` y un texto para lectores de pantalla: `<span class="sr-only">(se abre en una pestaña nueva)</span>`.

**Decidido**

- **Escritorio:** Aula Virtual va en la barra superior, en todas las páginas, con o sin sesión. En Angular también va en el menú de usuario.
- **Celular:** en el menú principal va en el bloque azul oscuro con la apariencia de la barra superior de escritorio. En Angular también va en «Mi cuenta».
- **Inscripción a eventos:** el botón «Inscribirme» de la página de un evento (WordPress) lleva a la plataforma Angular, donde se hace la inscripción. WordPress no tiene formulario de inscripción. Como todo enlace entre sitios, abre en la misma pestaña y sin ícono de enlace externo.

## 7. Breadcrumb

**Decidido**

- Cada plataforma tiene su propio breadcrumb y nunca cruza a la otra.
- En Angular, el primer elemento del breadcrumb es «Inicio» y lleva al Home de Angular.
- En celular no se muestra el breadcrumb, solo el enlace para regresar.

**Pendiente**

- Destino del logo de INAP en WordPress: Home de Angular o la futura landing de WordPress.

## 8. Tokens y estilos compartidos

**Decidido**

- La fuente de verdad de colores, tipografía y espaciado son las variables de Figma, exportadas a `src/styles/theme/inap-theme.css`.
- Angular usa los tokens con Tailwind 4.1.4 y daisyUI 5.5.19. WordPress carga el CSS compilado de este repositorio, `dist/wordpress/inap.css` (`npm run build:css`), con los mismos tokens y ajustes.
- Cualquier cambio de token se hace en Figma y en `inap-theme.css`, y se aplica en las dos plataformas.
- Íconos: Lucide (`lucide-static` v0.469.0) en ambas.
- Ajustes de accesibilidad de componentes daisyUI: `src/styles/theme/inap-components.css`, importado al final de `tailwind.css`.
- Lista de clases que siempre se generan (colores y tamaños de daisyUI): `src/styles/theme/inap-safelist.css`. Necesaria en WordPress, donde las plantillas no las escriben todas.
- Navegación lateral (`nav-link`, `nav-active`): `src/styles/theme/inap-navigation.css`. La misma en Angular y WordPress; el enlace activo se marca con fondo, color `primary-text` y peso semibold, sin barra lateral.
- Cómo aplicar el diseño en Angular (instalación, tokens, componentes y patrones): `docs/guia-implementacion-angular.md`.

## 9. Contenido editable

**Decidido**

- Por ahora, lo único editable del diseño son los cursos, que se administran en Angular.
- El Home solo muestra contenido de la plataforma, no contenido de WordPress (noticias o eventos).

**Propuesta**

- El carrusel del Home se alimenta de los cursos, con una opción «Destacado» en la administración de cursos. Así no se necesita un desarrollador para cambiarlo.

**Pendiente**

- Estadísticas y testimonios del Home: son contenido provisional hasta que Comunicación Social lo entregue. Se definirá entonces si son editables o fijos.

## 10. Accesibilidad común

**Decidido.** Requisito: WCAG 2.1 AA en ambas plataformas.

- **Contraste:** 4.5:1 para texto y 3:1 para bordes, íconos y anillo de foco. Usar los tokens `-text` cuando un color de marca no alcance el contraste.
- **Enlace para saltar al contenido:** primer elemento enfocable de cada página: «Saltar al contenido principal».
- **Regiones:** `<header>`, `<nav>` con `aria-label`, `<main>` y `<footer>`.
- **Títulos:** un solo `<h1>` por página. El tamaño visual no cambia el nivel del encabezado.
- **Foco:** anillo de foco visible en todos los elementos interactivos (`focus-visible`).
- **Áreas táctiles:** mínimo 44 × 44 px en celular.
- **Movimiento:** respetar `prefers-reduced-motion` en carruseles, desplazamientos y animaciones.
- **Enlaces que abren otra pestaña:** se anuncian a los lectores de pantalla (ver punto 6).
- **Badges y alertas:** en soft, outline y dash, el texto usa el token `-text` del color. El fondo soft es opaco (el color al 8 % mezclado con `base-100`), no translúcido, para que el contraste no cambie dentro de tarjetas. Los colores de categoría (garbo, royal, deep, danger) solo se usan en soft. El texto del badge o el título de la alerta dice el significado; el color no basta por sí solo.
- **Alertas:** `role="status"` para confirmaciones y avisos; `role="alert"` solo para errores urgentes. Icono con `aria-hidden="true"`. El botón de cerrar lleva `aria-label="Cerrar aviso"`. Una alerta con acciones no se oculta sola.

## 11. Notas por pantalla

- Home: correo «Home — título oculto (H1), carrusel destacado y colores de marca fijos» (correo del 26 oct. 2026)
- Home en celular (Figma: `Home / Mobile`, pantallas `Mobile • Light • Person` e `Institution`):
  - **Lupa de la barra:** sigue la regla del punto 4. Empieza oculta y aparece cuando el buscador del hero sale de la vista.
  - **Carrusel, Cursos destacados, filtros y testimonios:** se desplazan en horizontal con el dedo y dejan ver parte de la siguiente tarjeta. El carrusel no lleva flechas, pero conserva los indicadores y el botón de pausa.
  - **Populares:** mismos enlaces de texto subrayados que en escritorio, no chips. La etiqueta «Populares:» va arriba y los enlaces pasan a la siguiente línea cuando no caben.
  - **Áreas táctiles:** indicadores, pausa, chips y enlaces de texto tienen 44 px de alto o de área táctil.
  - **Botones:** todos usan el tamaño `lg` (48 px) en celular, incluido «Regístrate» de la barra.
  - **Placeholder del buscador del Home (celular y escritorio):** cambia con el selector. «Para ti»: «¿Qué quieres aprender hoy?». «Para tu institución»: «¿Qué necesita aprender tu equipo?».
  - **Tipos de curso, áreas de formación y pasos:** se apilan en una columna. Los tipos de curso quedan apilados por decisión de diseño.
- Detalle de curso: correo «Detalle de curso: tabs fijas con scroll spy, tarjeta de inscripción y barra inferior» (correo del 27 oct. 2026)
  - **Imagen del curso:** es el fondo del encabezado del curso (etiquetas, título, resumen y edición), como en las diapositivas del carrusel del Home: imagen con `object-fit: cover`, capa de degradado con los mismos tokens del carrusel, las ondas de marca (`background-waves`, 10 % de opacidad, detrás del texto y decorativas) y texto en `primary-content`. En escritorio el degradado va de izquierda (más oscuro, detrás del texto) a derecha, con el texto limitado a ~560 px; en celular va de arriba hacia abajo y el texto queda abajo. Todo el texto queda sobre la parte del degradado con opacidad de 0.65 o más (contraste mínimo 4.5:1). Altura mínima 380 px en escritorio y 360 px en celular. La foto debe medir al menos 1600 × 760 px (el doble del encabezado de escritorio), con el motivo principal a la derecha, donde el degradado es más claro. La imagen es decorativa (`alt=""` o fondo CSS): el título ya nombra el curso. Reemplaza la imagen de ancho completo entre el encabezado y las tabs, para que la información quede en la primera vista junto a la tarjeta de inscripción (comentario de Pablo: «la página parece demasiado enfocada en la imagen», 13 nov. 2026).
- Catálogo de cursos (Figma: `Catalog / Desktop`, `Catalog / Mobile`, `Catalog Filters / Mobile`; pantallas «Catálogo • …» en Desktop Light y Mobile Light). **Decidido** (aprobado 2026-11-03):
  - **Una sola página de catálogo con filtros.** Hoy hay una página por tipo (`/categoria/...`) y otra por área (`/area-formacion/...`). Esos enlaces abren el catálogo con el filtro ya aplicado; el título y la descripción cambian al del tipo o área, y el breadcrumb muestra «Catálogo de cursos › {tipo o área}».
  - **Filtros en la URL** (por ejemplo `?tipo=certificacion&inscripcion=abierta`), para que se puedan compartir y el botón Atrás funcione.
  - **Grupos de filtros:** Tipo de formación, Nivel de certificación, Área de formación, Modalidad e Inscripción (Abierta / Próximamente). Las opciones y los conteos vienen de los datos, nunca fijos en el código. Área muestra 5 y «Ver las N áreas».
  - **Escritorio:** los filtros se aplican al marcarlos. Los filtros activos aparecen como etiquetas con «Quitar filtro: {nombre}» y un enlace «Limpiar filtros». El conteo de resultados se anuncia con `aria-live="polite"`.
  - **Celular:** el botón «Filtros (N)» abre una hoja a pantalla completa (`role="dialog"`, `aria-modal="true"`) con pie fijo «Limpiar» / «Ver N cursos». Los cambios se aplican al tocar «Ver N cursos»; al cerrar, el foco regresa al botón «Filtros». Las etiquetas activas se desplazan en horizontal.
  - **Orden:** «Próximos a iniciar» por defecto. En celular la etiqueta «Ordenar por» queda oculta visualmente (`sr-only`), pero el control la conserva.
  - **Paginación:** `<nav aria-label="Paginación">`, página actual con `aria-current="page"`, áreas táctiles de 44 px. 9 cursos por página en escritorio.
  - **Sin resultados:** mensaje con «Limpiar filtros».
  - **Datos de los filtros** (respuesta de Pablo a «Seguimiento: consultas del rediseño de la plataforma de cursos», 13 nov. 2026):
    - **Nivel:** es dato del curso, no de la edición. Los niveles los define DIFOGI, varían según el tipo de formación y pueden cambiar: las opciones del filtro se leen de los datos.
    - **Inscripción (Abierta / Próximamente):** se calcula con las fechas de la edición; no es un estado guardado.
    - **Conteos por opción:** el servicio puede devolverlos. Se quedan los números.
  - **Pendiente:** si la modalidad es dato del curso o de la edición (no se respondió en ese correo).
- Resultados de búsqueda (Figma: pantallas «Búsqueda • …» en Desktop y Mobile, Light y Dark; usan `Catalog / Desktop` y `Catalog / Mobile`). **Propuesta**:
  - **Misma página y mismos componentes que el catálogo.** Cambian el título («Resultados para «{búsqueda}»»), la descripción, el breadcrumb («Inicio › Resultados de búsqueda») y el orden por defecto: **«Más relevantes»**.
  - **La búsqueda va en la URL** junto con los filtros (por ejemplo `?q=gestion&tipo=certificacion`). En escritorio, el buscador de la barra muestra el texto buscado para que se pueda corregir.
  - **Qué se busca:** nombre del curso y área de formación. Sin distinguir mayúsculas ni tildes («gestion» encuentra «gestión»).
  - **Filtros con conteos de los resultados**, no de todo el catálogo. Las opciones con 0 resultados se ocultan; con pocas áreas no se muestra «Ver las N áreas».
  - **Sin resultados:** se ocultan filtros, orden y paginación. Mensaje «No encontramos cursos para «{búsqueda}»», sugerencia de revisar la ortografía o usar palabras más generales, y botón «Ver todo el catálogo». El mensaje se anuncia con `aria-live="polite"`.
  - **Pendiente:** confirmar con el equipo de desarrollo si el buscador ignora tildes y si puede ordenar por relevancia (incluido en la consulta «Rediseño: datos para los filtros del catálogo y la búsqueda de cursos», correo del 4 nov. 2026).
- Transparencia e información pública (**WordPress**; Figma: pantallas «Transparencia • …» en Desktop y Mobile, Light y Dark; componentes `Section Card`, `Numeral Row`, `Numeral Nav Item`, `Document Row` y `Request Info Card`). **Propuesta**, pendiente de validar con la Ucosip:
  - **Inicio (`/transparencia`):** introducción con la Ley de Acceso a la Información Pública (Decreto 57-2008), enlace al PDF de la ley y tres datos clave: consulta gratuita, sin registrarse y respuesta en 10 días hábiles. Debajo, una tarjeta por sección: Información pública de oficio, Solicitud de información, Transparencia presupuestaria y Rendición de cuentas. Cada tarjeta es un enlace completo (`<a>` con el título como texto) y muestra la última actualización o el plazo. Al final, los datos de la Unidad de Información Pública.
  - **Información pública de oficio (`/transparencia/informacion-publica-de-oficio`):** los 29 numerales del artículo 10 de la LAIP en el orden de la ley, cada uno con su fecha de última actualización. Selector de año (el año actual por defecto) y buscador que filtra por número o tema. Al lado, la caja «Solicita información pública» y enlaces a las otras secciones. En celular los filtros se apilan y la caja va después de la lista.
  - **Página de un numeral (`/transparencia/informacion-publica-de-oficio/{numero}-{tema}`):** breadcrumb «Inicio › Transparencia › Información pública de oficio» (el título de la página nombra el numeral), qué publica INAP en ese numeral, selector de año y períodos del más reciente al más antiguo (confirmado con la Unidad de Información Pública, 11 nov. 2026). Enlaces al numeral anterior y al siguiente. En escritorio, menú lateral con los 29 numerales (página actual con `aria-current="page"`); en celular, un select «Ir a otro numeral».
  - **Celular:** sin breadcrumb, solo el enlace para regresar (punto 7): «Inicio» en la entrada, «Transparencia» en Información pública de oficio y «Información pública de oficio» en cada numeral.
  - **Documentos:** los archivos se quedan en el OneDrive de la Unidad de Información Pública; no se suben a WordPress (acordado con la Unidad, 11 nov. 2026). Cada período es una fila que abre la carpeta del mes en OneDrive en otra pestaña («Documentos en OneDrive · actualizado el …», `Document Row` tipo «Enlace») y avisa con texto oculto que se abre en OneDrive. La carpeta contiene el PDF y el Word (o Excel) del período, que son la información pública. El botón lleva el nombre completo en `aria-label` (por ejemplo «Abrir ejecución presupuestaria, septiembre 2026, en OneDrive»); en celular el botón muestra solo el ícono, con 44 px.
  - **Enlaces de OneDrive:** el enlace compartido del año solo abre la raíz del año; no permite llegar a una subcarpeta ni a un archivo (los enlaces directos a archivos responden 401 sin ese enlace). Por eso cada carpeta de mes necesita su propio enlace «Cualquier persona con el vínculo» (en OneDrive, «Copiar vínculo»), que se pega en WordPress al publicar el mes: unas 37 carpetas al mes. Si eso no es posible, un enlace por numeral (29 al año) y todas las filas del numeral abren esa carpeta; es la última opción.
  - **Alternativas (solo sugerencias):** subir los archivos a WordPress (permite mostrar formato y tamaño y descargar desde la fila: tipos «Archivo» y «Varios formatos», PDF y Word) o sincronizar el OneDrive con Microsoft Graph. Las dos dependen de la DTI y no forman parte de la propuesta actual.
  - **Apartados:** los numerales con subcarpetas (por ejemplo, 4. Remuneraciones: dietas de Junta Directiva, nómina, contratos, viáticos al exterior y al interior, bono 14, aguinaldo e incentivos) muestran un apartado por subcarpeta con su `h2`, y la lista «En esta página» con enlaces a cada uno. Un nivel más (viáticos al exterior / al interior) usa `h3`.
  - **Períodos:** cada apartado muestra el último período publicado; los anteriores quedan detrás del botón «Meses anteriores (N)» (`<button aria-expanded="false">` que controla la lista; componente `Period Toggle`). Al abrirse, la lista muestra todos los meses del año, el botón queda al final, cambia a «Colapsar meses (N)» con la flecha hacia arriba y `aria-expanded="true"` (variante «Abierto»); al colapsar, el foco se queda en el botón. Cada mes es una sola fila aunque su carpeta tenga varios archivos (ejecución presupuestaria: informe en PDF y un Excel por fuente de financiamiento).
  - **Pendiente:** el período en curso que aún no tiene documento se muestra como fila «Aún no se ha publicado» (tipo «Pendiente»). Es distinto de «Sin movimiento en este período», que indica que no hubo información.
  - **Sin información en el año:** aviso que lo explica (por ejemplo, «INAP no tiene fideicomisos en 2026») en lugar de una lista vacía. Un mes sin movimiento se muestra como fila «Sin movimiento en este período».
  - **Búsqueda sin resultados:** mensaje con la palabra buscada, sugerencia de usar otra palabra o el número, y botón «Ver los 29 numerales». El número de resultados se anuncia con `aria-live="polite"`.
  - **Contenido:** los nombres cortos de los numerales resumen el texto del artículo 10 del Decreto 57-2008 (acordado con la Unidad de Información Pública, 11 nov. 2026); por ejemplo, 4 «Personal y remuneraciones», 10 «Cotización y licitación de bienes para beneficiarios», 12 «Viajes nacionales e internacionales» y 20 «Contrataciones por cotización y licitación». Los años 2010 a 2025 quedan como enlaces a sus carpetas. Los textos «qué publica INAP», las fechas y los tamaños de las pantallas son de ejemplo.
  - **Pendiente:** quién de la Unidad de Información Pública sube los documentos y pega los enlaces cada mes, y quién valida el módulo.
