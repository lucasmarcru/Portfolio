# Portfolio de Lucas

Maqueta web de portfolio personal para la PEC 4, creada con HTML semántico y CSS. La propuesta presenta el perfil, proyectos, habilidades y vías de contacto de Lucas.

## Páginas maquetadas

- **Inicio** (`index.html`): presentación, resumen sobre mí, proyectos destacados, habilidades y llamada a contacto.
- **Sobre mí** (`sobremi.html`): perfil, áreas de enfoque y proceso de trabajo.
- **Proyectos** (`proyectos.html`): selección de proyectos y enlaces de contacto.
- **Habilidades** (`habilidades.html`): tecnologías y herramientas.
- **Contacto** (`contacto.html`): redes, datos de contacto y formulario visual.

## Componentes reutilizables

- **Header y navegación:** marca, enlaces a las páginas y acceso a Contacto, repetidos en todas las páginas.
- **Footer:** navegación secundaria, correo y enlaces sociales, compartido por todas las páginas.
- **Botones y etiquetas:** estilos comunes para acciones, estados y categorías.
- **Tarjetas:** patrones reutilizados para proyectos, habilidades, proceso y contacto.

## Organización

- `index.html`, `sobremi.html`, `proyectos.html`, `habilidades.html`, `contacto.html`: páginas del sitio.
- `css/index.css`: estilos y componentes compartidos.
- `media/`: fotografías e imágenes en formatos AVIF, WebP y JPG.
- `js/index.js`: punto de partida para las interacciones que se completarán en la PEC 5.

## Bloques previstos para la PEC 5

- Menú desplegable para navegación móvil. En esta entrega se conserva la estructura del menú y su botón; la apertura y cierre se implementarán con JavaScript.
- Envío real del formulario de contacto: aquí se presenta la estructura y la validación HTML; falta conectarlo a un servicio o backend.
- Las tarjetas y enlaces que aparecen como llamadas a la acción son navegación normal entre páginas, no requieren JavaScript.

## Cambios y decisiones de maquetación

La estructura sigue las secciones y jerarquía visual del diseño de referencia. Se han organizado los estilos por componentes y páginas, y se han preparado imágenes alternativas mediante `<picture>`. El CSS aprovecha anidamiento nativo para agrupar reglas relacionadas. El formulario es una maqueta y todavía no envía mensajes.

**Diseño Figma PEC 3:** https://www.figma.com/design/avva5ykfP4RSgHWoudrkx9/PEC-03?node-id=0-1&t=eHXquPn5I2xdRLUe-1

## Navegación entre páginas

```mermaid
flowchart TD
    Inicio[Inicio · index.html]
    Sobre[Sobre mí · sobremi.html]
    Proyectos[Proyectos · proyectos.html]
    Habilidades[Habilidades · habilidades.html]
    Contacto[Contacto · contacto.html]

    Inicio --> Sobre
    Inicio --> Proyectos
    Inicio --> Habilidades
    Inicio --> Contacto
    Sobre --> Inicio
    Sobre --> Proyectos
    Sobre --> Habilidades
    Sobre --> Contacto
    Proyectos --> Inicio
    Proyectos --> Sobre
    Proyectos --> Habilidades
    Proyectos --> Contacto
    Habilidades --> Inicio
    Habilidades --> Sobre
    Habilidades --> Proyectos
    Habilidades --> Contacto
    Contacto --> Inicio
    Contacto --> Sobre
    Contacto --> Proyectos
    Contacto --> Habilidades
```
