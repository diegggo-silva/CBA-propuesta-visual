# CBA · Comentario Bíblico Adventista

Maqueta visual mobile-first para una app de estudio bíblico. Esta primera parte incluye la estructura completa, la pantalla de Inicio, la biblioteca de 66 libros, la navegación libro → capítulo → versículo, el índice de temas, el lector de comentarios y los ajustes.

## Cómo verla

1. Abre `index.html` directamente en el navegador.
2. O levanta un servidor local desde esta carpeta:

```bash
npx serve .
```

La maqueta no necesita instalación, build ni dependencias.

## Qué incluye

- **Inicio:** logo institucional grande, título de la app y `Continuar estudio` (o una sugerencia si todavía no hay historial).
- **Libros:** 66 libros agrupados por Antiguo y Nuevo Testamento, con capítulos navegables.
- **Capítulos y versículos:** los 1189 capítulos muestran todos sus versículos, uno por uno, en una lista; cada versículo abre su comentario.
- **Temas:** 10 temas con 30 referencias de ejemplo.
- **Lector:** comentario de ejemplo, navegación entre versículos —incluido el salto al capítulo anterior o siguiente— y selector de versículos; el botón Atrás vuelve a la lista de versículos del capítulo.
- **Notas:** botones EGW y Notas con aviso de maqueta y atributos `data-*` preparados para un futuro panel por cita.
- **Ajustes:** tamaño de texto, tema claro/oscuro y sección “Acerca de”.
- **Modo oscuro completo:** el hero, la barra lateral y el logo cambian a una variante clara con buen contraste.
- **Navegación:** 4 pestañas en móvil (`Inicio`, `Libros`, `Temas`, `Ajustes`) y barra lateral en escritorio.
- **Sin buscador:** la navegación se resuelve por libros y temas, tal como se definió.

## Decisiones de diseño

### Jerarquía de estudio

La navegación respeta la secuencia **libro → capítulo → versículo**, como en la app original. Al elegir un capítulo se abre una pantalla titulada “Versículos” con una fila por versículo; cada fila conduce al comentario de ese versículo. El enlace “Comentario del capítulo” abre la introducción general del capítulo, sin sustituir la lista de versículos.

Dentro del comentario, **Ant.** y **Sig.** avanzan al versículo anterior o siguiente. Si se llega al final de un capítulo, el salto continúa en el primer versículo del capítulo siguiente, y viceversa. En el comentario general del capítulo ambas flechas quedan deshabilitadas.

### Logo

Se usa el **logo azul monocromático** (`assets/logos/cba-logo-blue.png`) en el hero y en la barra lateral porque dialoga mejor con el azul marino de la interfaz y evita introducir una tercera familia de color. El **logo a color** (`assets/logos/cba-logo-color.png`) se reserva para “Acerca de” en modo claro.

En modo oscuro, el hero y la barra lateral pasan a superficie oscura y el logo cambia a `assets/logos/cba-logo-light.png`, una versión clara generada a partir de la silueta monocromática oficial. El cambio se hace por CSS, sin filtros ni recoloreo en tiempo de ejecución, y el tema se aplica antes del primer pintado para evitar destellos.

Los archivos originales quedan en `assets/logos/source/` y las variantes no usadas en `assets/logos/alternativas/`.

### Paleta

| Token | Hex | Uso |
|---|---|---|
| Primario | `#1E3A8A` | Marca, pestaña activa, enlaces |
| Fondo | `#F8F9FA` | Fondo general |
| Superficie | `#FFFFFF` | Filas, tarjetas y barra inferior |
| Texto | `#1F2937` | Texto principal |
| Texto secundario | `#6B7280` | Subtítulos y metadatos |
| Dorado | `#D4AF37` | Detalle decorativo y logo |
| Borde | `#E5E7EB` | Bordes y divisores |

Contrastes verificados en modo claro: azul marino sobre blanco `10.36:1`; texto principal sobre fondo `13.93:1`; texto secundario sobre fondo `4.59:1`; dorado sobre azul marino `4.93:1`. El dorado **no** se usa como texto sobre fondo claro porque su contraste es `2.10:1`.

En modo oscuro: logo claro sobre superficie `#111827` `16.96:1`; título sobre superficie `16.12:1`; enlaces laterales `11.95:1`; texto secundario `6.99:1`; dorado sobre superficie oscura `8.44:1`.

### Tipografía y medidas

- Fuente del sistema: SF Pro en iOS, Roboto en Android, Segoe UI en Windows.
- Escala base de 8 px, márgenes laterales de 20 px en móvil y 32 px en escritorio.
- Radio de 16 px para superficies y 12 px para controles.
- Área táctil mínima de 44–48 px.
- Soporte de `safe-area-inset` para iOS y `100dvh`.
- Punto de quiebre principal: `1024 px` para pasar de tab bar a barra lateral.

### Accesibilidad

- Navegación por teclado y foco visible.
- Enlace “Saltar al contenido”.
- Etiquetas accesibles en controles de texto y navegación.
- Modo oscuro completo con logo adaptado y contraste revisado.
- Respeto por `prefers-reduced-motion`.
- Auditoría WCAG A/AA sin violaciones en las pantallas principales, incluidas la lista de versículos y la barra lateral de escritorio en modo oscuro.

## Estructura

```text
.
├── index.html
├── manifest.webmanifest
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── verse-counts.js
├── assets/
│   └── logos/
│       ├── cba-logo-blue.png
│       ├── cba-logo-color.png
│       ├── cba-logo-light.png
│       ├── favicon-64.png
│       ├── apple-touch-icon.png
│       ├── icon-512.png
│       ├── source/
│       └── alternativas/
└── preview/
    ├── mobile-inicio.png
    ├── mobile-inicio-continuar.png
    ├── mobile-inicio-oscuro.png
    ├── mobile-libros.png
    ├── mobile-libro-juan.png
    ├── mobile-capitulo.png
    ├── mobile-capitulo-oscuro.png
    ├── mobile-lector.png
    ├── mobile-lector-acciones.png
    ├── mobile-temas.png
    ├── mobile-ajustes.png
    ├── mobile-ajustes-oscuro.png
    ├── desktop-inicio.png
    ├── desktop-inicio-oscuro.png
    ├── desktop-libros.png
    ├── desktop-capitulo.png
    ├── desktop-lector.png
    └── desktop-lector-acciones.png
```

## Rutas de la maqueta

- `#inicio`
- `#libros`
- `#libro/juan`
- `#capitulo/juan/3`
- `#leer/juan/3/16`
- `#temas`
- `#tema/amor-de-dios`
- `#ajustes`

Las rutas funcionan con el botón Atrás del navegador y permiten enlaces directos.

## Contenido de ejemplo

Los comentarios, referencias y textos de la maqueta son de ejemplo. No sustituyen el contenido oficial del Comentario Bíblico Adventista. La sección “Acerca de” lo indica explícitamente.

Los conteos de versículos en `js/verse-counts.js` se basan en la división de la Reina-Valera 1960. Solo se usa la cantidad de versículos por capítulo; no se incluye texto bíblico. Si la edición oficial del CBA difiere en algún capítulo, ese archivo es el único que debe ajustarse.

## Siguiente parte

1. Revisar esta primera maqueta y ajustar detalles visuales.
2. Definir el contenido real y la estructura editorial del comentario por versículo.
3. Convertir la maqueta en una app funcional (datos, persistencia, descargas offline y empaquetado Android/iOS).
