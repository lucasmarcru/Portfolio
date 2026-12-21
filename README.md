# Portfolio de Lucas

Portfolio personal maquetado con HTML semántico y CSS en la PEC 4. En la PEC 5 se le añade interacción con JavaScript nativo, sin librerías externas. La web presenta el perfil, los proyectos, las habilidades y las vías de contacto de Lucas.

**Diseño Figma (PEC 3):** https://www.figma.com/design/avva5ykfP4RSgHWoudrkx9/PEC-03?node-id=0-1&t=eHXquPn5I2xdRLUe-1

## Páginas

- **Inicio** (`index.html`): presentación, resumen sobre mí, proyectos destacados, habilidades y llamada a contacto.
- **Sobre mí** (`sobremi.html`): perfil, áreas de enfoque y proceso de trabajo.
- **Proyectos** (`proyectos.html`): selección de proyectos y enlaces de contacto.
- **Habilidades** (`habilidades.html`): tecnologías y herramientas.
- **Contacto** (`contacto.html`): redes, mapa y formulario de contacto.

## Interacciones con JavaScript (PEC 5)

Todo el código está en `js/index.js`, enlazado con `defer` en todas las páginas. Antes de añadir cada evento se comprueba con un `if` que los elementos existen, para que el script no falle en las páginas donde no aparece ese componente.

### 1. Menú desplegable para móvil

- **Página:** todas (forma parte del header).
- **Cómo funciona:** en pantallas de menos de 756px se oculta la navegación y aparece el botón de menú. Al pulsarlo (evento `click`), el JavaScript añade la clase `active` al popup y este se muestra. Al pulsar el botón de cerrar, se quita la clase y el popup se oculta. El estilo de la clase `.active` está definido en el CSS.

```mermaid
flowchart TD
    A[El usuario pulsa el botón de menú] --> B[JS añade la clase active al popup]
    B --> C[El popup se muestra]
    C --> D[El usuario pulsa el botón de cerrar]
    D --> E[JS quita la clase active]
    E --> F[El popup se oculta]
```

### 2. Pantalla de bienvenida

- **Página:** Inicio.
- **Cómo funciona:** al cargar la página aparece una pantalla de bienvenida que cubre toda la web. Al hacer clic en ella (evento `click`), el JavaScript le añade la clase `hide`. Esa clase la desplaza hacia arriba y la desvanece con una transición de CSS, dejando ver la página.
- **Solo la primera vez:** al hacer clic, se guarda en `sessionStorage` que el usuario ya la ha visto. Si vuelve a Inicio desde otra página, el JavaScript lo comprueba y quita la pantalla directamente con `remove()`, para no repetirla en cada visita. Al cerrar la pestaña, `sessionStorage` se borra y la bienvenida vuelve a aparecer.

```mermaid
flowchart TD
    A[Se carga Inicio] --> B{¿Ya la ha visto en esta sesión?}
    B -- Sí --> C[JS quita la pantalla de bienvenida]
    B -- No --> D[Se muestra la bienvenida]
    D --> E[El usuario hace clic]
    E --> F[JS añade la clase hide y la apunta como vista]
```

### 3. Brillo que sigue al cursor en el CTA

- **Página:** Inicio (bloque final "¿Creamos algo extraordinario juntos?").
- **Cómo funciona:** dentro del bloque hay un círculo con un degradado terracota, invisible por defecto, que aparece al pasar el ratón por encima (`:hover` en CSS). Con el evento `mousemove`, el JavaScript calcula la posición del ratón dentro del bloque (la posición en pantalla menos el inicio del bloque, obtenido con `getBoundingClientRect()`) y coloca ahí el círculo cambiando sus propiedades `left` y `top`.

```mermaid
flowchart TD
    A[El ratón se mueve sobre el CTA] --> B[JS mide dónde está el CTA en la pantalla]
    B --> C[Calcula la posición del ratón dentro del CTA]
    C --> D[Coloca el círculo en esa posición]
```

## Bloques pendientes de la PEC 4

- **Menú desplegable para móvil:** en la PEC 4 estaba maquetado, pero no se abría. Completado en esta PEC (interacción 1).
- **Formulario de contacto:** sin cambios. Mantiene la validación de HTML de la PEC 4 y no envía mensajes. El envío real queda para el proyecto final.

## Organización

- `index.html`, `sobremi.html`, `proyectos.html`, `habilidades.html`, `contacto.html`: páginas del sitio.
- `css/index.css`: estilos y componentes compartidos, incluidos los estados que activa el JavaScript (`.active`, `.hide`).
- `js/index.js`: interacciones con JavaScript, separadas por bloques comentados.
- `media/`: fotografías e imágenes en formatos AVIF, WebP y JPG.

## Componentes reutilizables

- **Header y navegación:** marca, enlaces a las páginas, menú móvil y acceso a Contacto, en todas las páginas.
- **Footer:** navegación secundaria, correo y enlaces sociales, compartido por todas las páginas.
- **Botones y etiquetas:** estilos comunes para acciones, estados y categorías.
- **Tarjetas:** patrones reutilizados para proyectos, habilidades, proceso y contacto.

## Decisiones de maquetación

La estructura sigue las secciones y la jerarquía visual del diseño de referencia. Los estilos están organizados por componentes y páginas, y las imágenes tienen versiones alternativas mediante `<picture>`. El CSS usa anidamiento nativo para agrupar reglas relacionadas.

## Navegación entre páginas

Todas las páginas están enlazadas entre sí desde el header y el footer.

```mermaid
flowchart TD
    Inicio[Inicio · index.html]
    Sobre[Sobre mí · sobremi.html]
    Proyectos[Proyectos · proyectos.html]
    Habilidades[Habilidades · habilidades.html]
    Contacto[Contacto · contacto.html]

    Inicio <--> Sobre
    Inicio <--> Proyectos
    Inicio <--> Habilidades
    Inicio <--> Contacto
    Sobre <--> Proyectos
    Sobre <--> Habilidades
    Sobre <--> Contacto
    Proyectos <--> Habilidades
    Proyectos <--> Contacto
    Habilidades <--> Contacto
```
## Uso de la AI en el proyecto.

La AI se utilizado en este proyecto para preguntas como funciones olvidadas de ciertos elementos o para como realizar ciertas acciones en el proyecto. Las anotaciones en el proyecto indican dónde se ha utilizado.  

