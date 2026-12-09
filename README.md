# bs-r1-sempere

Portfolio personal de una página hecho con **React** (Vite) y **Bootstrap 5**. Ejercicio BS-R1 de la tarea 1 (nivel fácil) de Desarrollo de Interfaces.

Muestra una presentación, la sección "Sobre mí", las habilidades con barras de progreso, tres proyectos en tarjetas y los datos de contacto. Es responsive (móvil, tablet y escritorio) y tiene un botón para cambiar entre modo claro y modo oscuro.

## Instalación y ejecución

El proyecto está dentro de la carpeta `app/`.

1. Para instalar las dependencias hay que ejecutar el comando `npm install` dentro de la carpeta `app/`.

2. Para ponerlo en marcha hay que ejecutar el comando `npm run dev` dentro de la carpeta `app/` y abrir la dirección que indica la terminal (normalmente http://localhost:5173).

Otros comandos útiles: `npm run build` (compila para producción) y `npm run lint` (revisa el código).

## Tecnologías

- React 19 y Vite
- Bootstrap 5.3 (CSS y JS `bundle`) y Bootstrap Icons
- No hay CSS propio: solo clases y utilidades de Bootstrap. La única excepción es el `style` con el ancho de cada barra de progreso, porque depende del dato de cada habilidad.

## Estructura de componentes

```
app/src/
├── main.jsx            Punto de entrada; importa Bootstrap y Bootstrap Icons
├── App.jsx             Monta la página: Navbar, secciones y Footer
├── assets/avatar.svg   Foto de perfil (provisional)
└── components/
    ├── Navbar.jsx      Barra fija con enlaces a las secciones; se colapsa en móvil
    │                   y contiene el botón de modo claro/oscuro
    ├── Hero.jsx        Cabecera con foto, nombre y frase de presentación
    ├── About.jsx       Sección "Sobre mí"
    ├── Skills.jsx      Barras de progreso generadas con .map() desde un array
    ├── Projects.jsx    Array de proyectos; genera una ProjectCard por proyecto
    ├── ProjectCard.jsx Tarjeta de un proyecto (recibe `project` por props)
    ├── Contact.jsx     Datos de contacto
    └── Footer.jsx      Enlaces a redes y año actual calculado con JavaScript
```

- **Paso de datos:** `Projects` recorre el array `projects` con `.map()` y pasa cada objeto a `ProjectCard` mediante la prop `project`.
- **Rejilla:** se usan `container`, `row` y `col-12 col-md-6 col-lg-4` para que las tarjetas pasen de 1 a 2 y a 3 por fila.
- **Modo oscuro:** `Navbar` guarda el tema en un `useState` y lo escribe en el atributo `data-bs-theme` de `<html>`, que es como Bootstrap 5.3 cambia los colores.

## Uso de inteligencia artificial

Parte del código se ha desarrollado con ayuda de **Claude Code** (Anthropic), revisándolo y probándolo paso a paso:

- Estructura inicial del proyecto y limpieza de la plantilla de Vite (`main.jsx`, `App.jsx` y componentes vacíos).
- `Navbar.jsx`: navbar fija que se colapsa en móvil y botón de modo oscuro con `data-bs-theme`.
- `Hero.jsx` y el avatar SVG provisional.
- `Skills.jsx`: barras de progreso generadas desde un array.
- `Projects.jsx` y `ProjectCard.jsx`: tarjetas generadas con `.map()` y props. Los tres proyectos son de ejemplo.
- Este README.

El resto, incluidos los textos de `About` y `Contact`, el Footer y los datos personales, lo ha escrito el autor.

## Ampliaciones realizadas

- Botón para cambiar a modo oscuro usando `data-bs-theme`.
- Iconos de Bootstrap Icons (icono de luna y sol en el botón de tema).
