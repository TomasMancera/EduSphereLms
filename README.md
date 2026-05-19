# EduSphere LMS — Documentación del Proyecto

## Descripción general

EduSphere LMS es una plataforma de aprendizaje en línea (Learning Management System) desarrollada como proyecto universitario de semestre 8. Es un MVP (Producto Mínimo Viable) orientado a usuarios con baja experiencia digital, que permite a estudiantes explorar cursos, avanzar módulo a módulo, registrar su progreso y obtener un certificado tras aprobar una evaluación. Los docentes cuentan con un panel para revisar el avance de los estudiantes y gestionar contenido.

---

## Condiciones de desarrollo

El proyecto fue desarrollado íntegramente con tecnologías web nativas, sin frameworks ni herramientas de compilación:

| Capa | Tecnología | Razón |
|------|-----------|-------|
| Markup | HTML5 | Requisito del proyecto |
| Estilos | Tailwind CSS Play CDN + tokens CSS | Diseño fiel a mockups sin paso de build |
| Lógica | JavaScript ES Modules (navegador) | Requisito del proyecto |
| Iconos | Material Symbols Outlined (Google CDN) | Sistema de diseño del mockup |
| Tipografía | Inter (Google Fonts CDN) | Sistema de diseño del mockup |
| Tests | Jest 29 + babel-jest + jsdom | Estándar de industria, compatible con Node.js |

**Restricciones aplicadas:**
- Sin React, Vue, Angular ni ningún framework de JS
- Sin backend ni base de datos — toda la persistencia usa `localStorage`
- Sin bundler (Vite, Webpack, etc.) — el código corre directamente en el navegador
- Babel se usa únicamente para que Jest pueda consumir los ES modules durante los tests

---

## Arquitectura de la aplicación

La app sigue el patrón SPA (Single Page Application) con enrutamiento por hash:

```
index.html  →  js/app.js  →  router.js  →  pages/
                                             ├── LoginPage.js
                                             ├── RegisterPage.js
                                             ├── CatalogPage.js
                                             ├── CoursePage.js
                                             ├── EvaluationPage.js
                                             ├── CertificatePage.js
                                             └── TeacherPanel.js
```

**Separación de responsabilidades:**

```
Services   → Lógica de negocio pura (sin DOM, 100% unit-testeable)
Components → Generadores de nodos DOM reutilizables (sin estado propio)
Pages      → Orquestación: llama servicios, monta componentes, maneja eventos
Router     → Determina qué página renderizar según el hash de la URL
```

**Rutas disponibles:**

| Hash | Página | Acceso |
|------|--------|--------|
| `#/login` | Inicio de sesión | Público |
| `#/register` | Registro (estudiante / docente) | Público |
| `#/catalog` | Catálogo de cursos | Autenticado |
| `#/course/:id` | Vista de módulos del curso | Autenticado |
| `#/evaluation/:courseId` | Evaluación con timer | Autenticado |
| `#/certificate/:courseId` | Certificado de finalización | Autenticado |
| `#/teacher` | Panel docente | Autenticado (rol docente) |

---

## Funcionamiento de la aplicación

### Flujo del estudiante

1. **Registro / Login** — El usuario crea una cuenta seleccionando su rol (Estudiante o Docente). La sesión se persiste en `localStorage`.

2. **Catálogo** — Lista de cursos con filtros por categoría y búsqueda en tiempo real (debounce de 300 ms). Cada tarjeta muestra el progreso acumulado del usuario.

3. **Vista de curso** — Layout de dos columnas: sidebar con la lista de módulos (completados, activo, pendientes) y contenido del módulo seleccionado. El botón "Marcar como completado" registra el avance; la barra de progreso se actualiza en tiempo real. Al llegar al 100% aparece un banner para ir directamente a la evaluación.

4. **Evaluación** — Quiz de 5 preguntas con timer de 10 minutos. Las opciones se seleccionan con tarjetas de radio estilizadas. Al finalizar (por tiempo o al responder todas), se muestra la pantalla de resultados con: puntaje obtenido, preguntas correctas e incorrectas, y acciones según si aprobó (≥ 60%) o no.

5. **Certificado** — Pantalla visual con nombre del estudiante, nombre del curso, instructor, puntaje, módulos completados y fecha de emisión.

### Flujo del docente

1. Se registra seleccionando el rol "Docente" y accede directamente al panel docente (`#/teacher`).
2. Visualiza el progreso promedio de los estudiantes por curso.
3. Puede agregar borradores de módulos y preguntas de quiz (se guardan en `localStorage`).
4. Cuenta con una zona de carga de archivos simulada (drag-and-drop visual).

### Persistencia en localStorage

```
edu_user       → usuario actualmente autenticado
edu_users      → lista de todos los usuarios registrados
edu_progress   → { "{userId}_{courseId}": { completedModules, quizScore, enrolledAt } }
edu_module_drafts → borradores de módulos creados por el docente
edu_quiz_bank  → preguntas de quiz agregadas por el docente
```

---

## Prompts utilizados durante el desarrollo

A continuación se transcriben los mensajes clave enviados al asistente de IA (Claude) que guiaron la construcción del proyecto:

---

**Prompt 1 — Contexto inicial:**
> "eres experto desarrollando aplicaciones web de cursos, te voy a pasar unos requisitos funcionales, no funcionales, historias de usuario y la estructura del MVP para que me ayudes a crear el plan completo para ejecutarlo. debemos desarrollarlo usando HTML, CSS, JAVASCRIPT, debemos hacer pruebas unitarias tambien. recuerda hacer codigo limpio y eficiente, separando responsabilidades y clean code. no supongas nada, lo que no sepas me lo preguntas."

---

**Prompt 2 — Requisitos y estructura:**
> [Se adjuntaron los requisitos funcionales RF01–RF06, no funcionales RNF01–RNF07, historias de usuario HU01–HU05 y la tabla de estructura del MVP]
> "ya te paso la estructura del mvp. no hagas nada aun hasta tener todo, cuando este todo ya podemos empezar a hacer la planeacion"

---

**Prompt 3 — Diseños:**
> "los diseños estan dentro de la carpeta @stitch_edulearning_mvp_platform/ ahi los puedes ver todos, esta hasta el html respectivo que podemos usar para guiarnos, ya podemos empezar a planear"

---

**Prompt 4 — Aplicar guía de UI/UX:**
> "usa la skill de ui-ux tambien"

(El plan se enriqueció con directrices de accesibilidad, formularios, animaciones y responsive design extraídas del skill UI/UX Pro Max antes de ser aprobado.)

---

**Prompt 5 — Bug de navegación entre módulos:**
> [Se adjuntó captura de pantalla mostrando dos tarjetas de módulo apiladas]
> "hay un error al pasar de modulo, se queda el modulo anterior y el siguiente en la misma pantalla, no se cambia, revisa que esta pasando"

---

**Prompt 6 — Pantalla de resultados del examen:**
> "al finalizar un examen deberia decirme si pase o no, cuantas buenas tuve y mostrarme un mensaje sencillo de felicitaciones o volver a intentarlo"

---

**Prompt 7 — Opciones del quiz sin texto:**
> [Se adjuntó captura mostrando las opciones A/B/C/D vacías]
> "no aparecen preguntas para este examen"

---

**Prompt 8 — Reintentar examen ya aprobado:**
> "coloca un boton que me permita volver hacer el examen asi ya lo haya completado"

---

**Prompt 9 — Acceso a evaluación desde el curso:**
> [Se adjuntó captura del curso al 100%]
> "muestralo en el catalogo principal tambien para poder entrar y presentarlo de nuevo"

---

## Errores cometidos y soluciones

### Error 1 — Incompatibilidad de módulos ES / CommonJS

**Descripción:** Los servicios (`AuthService`, `CourseService`, etc.) se escribieron inicialmente con `module.exports` (CommonJS), pero el navegador solo entiende `import/export` (ES modules). Esto hacía que el sitio fallara al cargar.

**Causa raíz:** Confusión entre el entorno de Node.js (donde corre Jest) y el entorno del navegador (donde corre la aplicación).

**Solución:** Se reescribieron todos los servicios como ES modules usando `export const`. Babel (`@babel/preset-env`) se encarga de transformarlos a CommonJS automáticamente cuando Jest los importa, por lo que funcionan en ambos entornos sin duplicar código.

```js
// ❌ Antes (solo funciona en Node.js)
module.exports = { getAll() { ... } }

// ✅ Después (funciona en navegador y Jest via Babel)
export const CourseService = { getAll() { ... } }
```

---

### Error 2 — Módulos duplicados al navegar entre ellos

**Descripción:** Al hacer clic en "Continuar" para pasar al siguiente módulo, el contenido del módulo anterior y el nuevo aparecían apilados en pantalla simultáneamente.

**Causa raíz:** La función `renderContent()` intentaba eliminar el elemento `<main>` anterior buscando `layout.querySelector('#course-main')`, pero el elemento tenía `id="main-content"`. El selector retornaba `null`, el elemento viejo nunca se eliminaba, y el nuevo se añadía junto a él.

**Solución:** Se reemplazó la búsqueda por ID con una variable de clausura `currentMain` que guarda referencia directa al nodo:

```js
// ❌ Antes — querySelector fallaba silenciosamente
const old = layout.querySelector('#course-main');
if (old) layout.removeChild(old);

// ✅ Después — referencia directa al nodo
let currentMain = null;
// ...dentro de renderContent():
if (currentMain) layout.removeChild(currentMain);
const main = document.createElement('main');
// ...
currentMain = main;
layout.appendChild(main);
```

---

### Error 3 — Opciones del quiz no visibles

**Descripción:** En el curso "Desarrollo Web con HTML y CSS", las opciones del quiz (A, B, C, D) se mostraban como tarjetas vacías sin texto.

**Causa raíz:** Las opciones del quiz contienen etiquetas HTML literales como `<section>`, `<main>`, `<div>`. Al insertarlas directamente en `innerHTML` mediante template strings, el navegador las interpretaba como elementos HTML reales (vacíos), en lugar de mostrarlas como texto.

**Solución:** Se agregó una función de escape `escHtml()` que convierte los caracteres especiales antes de insertarlos en el DOM:

```js
// ❌ Antes — el navegador parsea '<main>' como elemento HTML vacío
`<span>${opt}</span>`

// ✅ Después — se escapa a '&lt;main&gt;' para mostrarlo como texto
const escHtml = s => s
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

`<span>${escHtml(opt)}</span>`
```

---

## Pruebas unitarias

Las pruebas cubren exclusivamente la capa de servicios (lógica de negocio pura, sin DOM).

| Archivo | Casos cubiertos | Tests |
|---------|----------------|-------|
| `StorageService.test.js` | save, get, remove, clear, JSON, claves inexistentes | 8 |
| `AuthService.test.js` | registro, email duplicado, login correcto/incorrecto, logout, sesión activa | 18 |
| `CourseService.test.js` | getAll, getById, getModules, filterByCategory, search, getCategories | 24 |
| `ProgressService.test.js` | marcar módulo, porcentaje, completado, persistencia, aislamiento por usuario | 24 |
| **Total** | | **74 tests** |

**Cobertura alcanzada:** 98.16% de sentencias, 100% de funciones.

**Ejecutar tests:**
```bash
cd plataformaCursos
npm install
npm test
npm test -- --coverage   # con reporte de cobertura
```

---

## Cómo ejecutar el proyecto

1. Abrir `plataformaCursos/index.html` directamente en el navegador (no requiere servidor).
2. Registrarse como **Estudiante** para acceder al catálogo, o como **Docente** para acceder al panel de administración.
3. El progreso se guarda automáticamente en `localStorage` y persiste al recargar la página.

> **Nota:** Por tratarse de ES modules, algunos navegadores pueden bloquear la carga si se abre el archivo desde el sistema de archivos local (`file://`). En ese caso, usar un servidor local simple:
> ```bash
> npx serve plataformaCursos
> # o
> python3 -m http.server 3000 --directory plataformaCursos
> ```

---

## Estructura de archivos

```
plataformaCursos/
├── index.html
├── package.json
├── jest.config.js
├── babel.config.js
├── css/
│   └── app.css
├── js/
│   ├── app.js
│   ├── router.js
│   ├── data/
│   │   └── courses.js
│   ├── services/
│   │   ├── StorageService.js
│   │   ├── AuthService.js
│   │   ├── CourseService.js
│   │   └── ProgressService.js
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Sidebar.js
│   │   ├── CourseCard.js
│   │   ├── ProgressBar.js
│   │   ├── HelpTip.js
│   │   └── Toast.js
│   └── pages/
│       ├── LoginPage.js
│       ├── RegisterPage.js
│       ├── CatalogPage.js
│       ├── CoursePage.js
│       ├── EvaluationPage.js
│       ├── CertificatePage.js
│       └── TeacherPanel.js
└── tests/
    ├── StorageService.test.js
    ├── AuthService.test.js
    ├── CourseService.test.js
    └── ProgressService.test.js
```

---

*Desarrollado con asistencia de Claude (Anthropic) — Semestre 8, 2025.*
