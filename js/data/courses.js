/**
 * Datos mock de cursos.
 * Estructura: id, título, descripción, categoría, duración, instructor, imagen, módulos, quiz.
 */
export const COURSES = [
  {
    id: 1,
    title: 'Introducción al Diseño UX',
    description: 'Aprende los fundamentos del diseño de experiencia de usuario: investigación, prototipado y evaluación de interfaces.',
    category: 'Diseño',
    duration: '8 horas',
    instructor: 'Dra. Laura Martínez',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&q=80',
    modules: [
      {
        id: 1,
        title: '¿Qué es la Experiencia de Usuario?',
        duration: '45 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">¿Qué es la Experiencia de Usuario?</h2>
          <p class="font-body-md text-on-surface mb-4">
            La Experiencia de Usuario (UX) es el conjunto de factores y elementos que influyen en cómo
            una persona interactúa con un producto digital. Va más allá del aspecto visual: incluye
            la facilidad de uso, la accesibilidad y las emociones que genera en el usuario.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Pilares del UX</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Usabilidad:</strong> El sistema debe ser fácil de aprender y usar.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Accesibilidad:</strong> Debe funcionar para personas con distintas capacidades.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Desabilidad:</strong> Que el producto sea atractivo y genere satisfacción.</span>
            </li>
          </ul>
          <div class="bg-surface-container-low border-l-4 border-secondary rounded-r-lg p-4 mt-6">
            <p class="font-body-md text-on-surface italic">
              "El diseño no es solo cómo se ve, sino cómo funciona." — Steve Jobs
            </p>
          </div>
        `,
      },
      {
        id: 2,
        title: 'Investigación con Usuarios',
        duration: '60 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Investigación con Usuarios</h2>
          <p class="font-body-md text-on-surface mb-4">
            Antes de diseñar, es fundamental entender a los usuarios. La investigación nos ayuda a
            descubrir sus necesidades, frustraciones y objetivos reales.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Métodos principales</h3>
          <ul class="space-y-3 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Entrevistas:</strong> Conversaciones en profundidad con usuarios reales.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Encuestas:</strong> Recolección de datos cuantitativos a escala.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Pruebas de usabilidad:</strong> Observar cómo los usuarios usan el producto.</span>
            </li>
          </ul>
          <div class="bg-surface-container-low border-l-4 border-secondary rounded-r-lg p-4 mt-6">
            <p class="font-body-md text-on-surface">
              <strong>Consejo:</strong> Habla con al menos 5 usuarios antes de comenzar a diseñar.
              Esto es suficiente para identificar los patrones más comunes.
            </p>
          </div>
        `,
      },
      {
        id: 3,
        title: 'Wireframing y Prototipado',
        duration: '75 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Wireframing y Prototipado</h2>
          <p class="font-body-md text-on-surface mb-4">
            Un wireframe es un esquema básico de una interfaz que define la estructura y distribución
            de los elementos sin detalles visuales. Los prototipos llevan esto un paso más allá,
            simulando la interacción real.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Niveles de fidelidad</h3>
          <ul class="space-y-3 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Baja fidelidad:</strong> Bocetos en papel, rápidos y económicos.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Media fidelidad:</strong> Wireframes digitales sin estilo visual definido.</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Alta fidelidad:</strong> Prototipos interactivos con el diseño final.</span>
            </li>
          </ul>
        `,
      },
      {
        id: 4,
        title: 'Evaluación de Usabilidad',
        duration: '50 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Evaluación de Usabilidad</h2>
          <p class="font-body-md text-on-surface mb-4">
            Evaluar la usabilidad significa comprobar si el diseño realmente funciona para los
            usuarios. Se puede hacer con expertos (evaluación heurística) o con usuarios reales
            (pruebas de usabilidad).
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Heurísticas de Nielsen</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span>Visibilidad del estado del sistema</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span>Control y libertad del usuario</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span>Prevención de errores</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span>Ayuda y documentación</span>
            </li>
          </ul>
        `,
      },
    ],
    quiz: [
      {
        question: '¿Cuál de los siguientes NO es un pilar de la Experiencia de Usuario?',
        options: ['Usabilidad', 'Accesibilidad', 'Velocidad de compilación', 'Desabilidad'],
        correct: 2,
      },
      {
        question: '¿Cuántos usuarios se recomienda entrevistar para identificar los patrones más comunes?',
        options: ['Al menos 2', 'Al menos 5', 'Al menos 20', 'Al menos 50'],
        correct: 1,
      },
      {
        question: '¿Qué es un wireframe de baja fidelidad?',
        options: [
          'Un prototipo interactivo con diseño final',
          'Un boceto en papel rápido y económico',
          'Un código HTML funcional',
          'Una encuesta a usuarios',
        ],
        correct: 1,
      },
      {
        question: '¿Qué evalúan las heurísticas de Nielsen?',
        options: [
          'La velocidad de carga del sistema',
          'El rendimiento del servidor',
          'La usabilidad del diseño',
          'El costo de desarrollo',
        ],
        correct: 2,
      },
      {
        question: 'Según Steve Jobs, el diseño no es solo cómo se ve, sino:',
        options: ['Cómo se vende', 'Cómo funciona', 'Cómo se programa', 'Cómo se imprime'],
        correct: 1,
      },
    ],
  },
  {
    id: 2,
    title: 'Desarrollo Web con HTML y CSS',
    description: 'Domina los fundamentos del desarrollo web: estructura HTML semántica, estilos CSS modernos y diseño responsive.',
    category: 'Desarrollo',
    duration: '12 horas',
    instructor: 'Ing. Carlos Rodríguez',
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=640&q=80',
    modules: [
      {
        id: 1,
        title: 'HTML Semántico',
        duration: '60 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">HTML Semántico</h2>
          <p class="font-body-md text-on-surface mb-4">
            El HTML semántico utiliza etiquetas con significado propio, facilitando la lectura
            por parte de navegadores, buscadores y tecnologías de asistencia.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Etiquetas semánticas clave</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">&lt;header&gt;</code> — Encabezado de la página o sección</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">&lt;main&gt;</code> — Contenido principal del documento</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">&lt;article&gt;</code> — Contenido independiente y reutilizable</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">&lt;nav&gt;</code> — Bloque de navegación</span>
            </li>
          </ul>
        `,
      },
      {
        id: 2,
        title: 'CSS: El Modelo de Caja',
        duration: '50 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">CSS: El Modelo de Caja</h2>
          <p class="font-body-md text-on-surface mb-4">
            Todo elemento HTML es una caja rectangular. El modelo de caja de CSS define cómo
            se calculan las dimensiones: contenido, padding, border y margin.
          </p>
          <div class="bg-surface-container-low border-l-4 border-secondary rounded-r-lg p-4 my-4">
            <p class="font-body-md text-on-surface">
              <strong>Tip:</strong> Usa <code class="bg-surface-container px-1 rounded">box-sizing: border-box</code>
              para que el padding y border no aumenten el tamaño total del elemento.
            </p>
          </div>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Content:</strong> El área donde va el contenido (texto, imágenes)</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Padding:</strong> Espacio interno entre el contenido y el borde</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Border:</strong> El borde del elemento</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Margin:</strong> Espacio externo entre elementos</span>
            </li>
          </ul>
        `,
      },
      {
        id: 3,
        title: 'Flexbox y Grid',
        duration: '70 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Flexbox y Grid</h2>
          <p class="font-body-md text-on-surface mb-4">
            CSS Flexbox y Grid son los sistemas de layout modernos que reemplazaron a las
            técnicas antiguas basadas en floats y tablas.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">¿Cuándo usar cada uno?</h3>
          <ul class="space-y-3 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Flexbox:</strong> Distribución en una dimensión (fila o columna)</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Grid:</strong> Distribución en dos dimensiones (filas y columnas simultáneamente)</span>
            </li>
          </ul>
        `,
      },
      {
        id: 4,
        title: 'Diseño Responsive',
        duration: '55 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Diseño Responsive</h2>
          <p class="font-body-md text-on-surface mb-4">
            El diseño responsive adapta la interfaz a distintos tamaños de pantalla usando
            media queries, unidades flexibles y un enfoque mobile-first.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Breakpoints comunes</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Mobile:</strong> hasta 767px</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Tablet:</strong> 768px - 1023px</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Desktop:</strong> 1024px en adelante</span>
            </li>
          </ul>
        `,
      },
      {
        id: 5,
        title: 'Accesibilidad Web (a11y)',
        duration: '40 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Accesibilidad Web (a11y)</h2>
          <p class="font-body-md text-on-surface mb-4">
            La accesibilidad web garantiza que todas las personas, incluyendo aquellas con
            discapacidades, puedan usar los sitios web de forma efectiva.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Principios WCAG</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Perceptible:</strong> La información debe presentarse de forma que todos puedan percibirla</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Operable:</strong> Los componentes deben ser operables por todos</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Comprensible:</strong> El contenido debe ser fácil de entender</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Robusto:</strong> Compatible con tecnologías de asistencia actuales y futuras</span>
            </li>
          </ul>
        `,
      },
    ],
    quiz: [
      {
        question: '¿Qué etiqueta HTML define el contenido principal del documento?',
        options: ['<section>', '<article>', '<main>', '<div>'],
        correct: 2,
      },
      {
        question: '¿Qué propiedad CSS hace que el padding no aumente el tamaño total del elemento?',
        options: ['box-sizing: content-box', 'box-sizing: border-box', 'display: flex', 'overflow: hidden'],
        correct: 1,
      },
      {
        question: '¿Para qué se usa CSS Flexbox principalmente?',
        options: [
          'Layout en dos dimensiones',
          'Animaciones CSS',
          'Layout en una dimensión',
          'Definir colores',
        ],
        correct: 2,
      },
      {
        question: '¿Cuál es el enfoque correcto para diseño responsive?',
        options: ['Desktop-first', 'Tablet-first', 'Mobile-first', 'Print-first'],
        correct: 2,
      },
      {
        question: '¿Qué significan las siglas WCAG?',
        options: [
          'Web Content Animation Guidelines',
          'Web Content Accessibility Guidelines',
          'Web Component Application Guide',
          'Web Code and CSS Guide',
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 3,
    title: 'Fundamentos de JavaScript',
    description: 'Aprende JavaScript desde cero: variables, funciones, eventos del DOM y manejo de datos para crear páginas web interactivas.',
    category: 'Desarrollo',
    duration: '10 horas',
    instructor: 'Ing. Ana Gómez',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=640&q=80',
    modules: [
      {
        id: 1,
        title: 'Variables y Tipos de Datos',
        duration: '40 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Variables y Tipos de Datos</h2>
          <p class="font-body-md text-on-surface mb-4">
            Las variables son contenedores que almacenan información. En JavaScript moderno
            usamos <code class="bg-surface-container px-1 rounded">const</code> y
            <code class="bg-surface-container px-1 rounded">let</code> para declararlas.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Tipos primitivos</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>string:</strong> Texto — <code class="bg-surface-container px-1 rounded">"Hola mundo"</code></span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>number:</strong> Números — <code class="bg-surface-container px-1 rounded">42</code>, <code class="bg-surface-container px-1 rounded">3.14</code></span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>boolean:</strong> Verdadero o falso — <code class="bg-surface-container px-1 rounded">true</code>, <code class="bg-surface-container px-1 rounded">false</code></span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>null / undefined:</strong> Ausencia de valor</span>
            </li>
          </ul>
          <div class="bg-surface-container-low border-l-4 border-secondary rounded-r-lg p-4 mt-4">
            <p class="font-body-md text-on-surface">
              <strong>Regla:</strong> Usa <code class="bg-surface-container px-1 rounded">const</code> siempre que el valor no cambie,
              y <code class="bg-surface-container px-1 rounded">let</code> solo cuando necesites reasignar.
            </p>
          </div>
        `,
      },
      {
        id: 2,
        title: 'Funciones y Alcance',
        duration: '50 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Funciones y Alcance</h2>
          <p class="font-body-md text-on-surface mb-4">
            Las funciones son bloques de código reutilizables. En JavaScript moderno se usan
            funciones flecha (arrow functions) para escribir código más conciso.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Formas de declarar funciones</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Declaración:</strong> <code class="bg-surface-container px-1 rounded">function saludar() {}</code></span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Expresión:</strong> <code class="bg-surface-container px-1 rounded">const saludar = function() {}</code></span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><strong>Arrow function:</strong> <code class="bg-surface-container px-1 rounded">const saludar = () => {}</code></span>
            </li>
          </ul>
        `,
      },
      {
        id: 3,
        title: 'Manipulación del DOM',
        duration: '65 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Manipulación del DOM</h2>
          <p class="font-body-md text-on-surface mb-4">
            El DOM (Document Object Model) es la representación en árbol de los elementos HTML.
            JavaScript nos permite leerlo y modificarlo en tiempo real.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Métodos esenciales</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">document.querySelector()</code> — Selecciona un elemento</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">element.textContent</code> — Cambia el texto</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">element.classList.add()</code> — Agrega clases CSS</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">addEventListener()</code> — Escucha eventos</span>
            </li>
          </ul>
        `,
      },
      {
        id: 4,
        title: 'Eventos y Manejo de Errores',
        duration: '45 min',
        content: `
          <h2 class="font-headline-md text-on-surface mb-4">Eventos y Manejo de Errores</h2>
          <p class="font-body-md text-on-surface mb-4">
            Los eventos permiten reaccionar a acciones del usuario como clics, teclas pulsadas
            o formularios enviados. El manejo de errores evita que la aplicación se rompa.
          </p>
          <h3 class="font-headline-md text-on-surface mb-3 mt-6">Eventos comunes</h3>
          <ul class="space-y-2 mb-4">
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">click</code> — Clic del ratón o toque</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">submit</code> — Envío de formulario</span>
            </li>
            <li class="flex items-start gap-2 font-body-md text-on-surface">
              <span class="material-symbols-outlined text-secondary mt-0.5" style="font-size:18px">fiber_manual_record</span>
              <span><code class="bg-surface-container px-1 rounded">input</code> / <code class="bg-surface-container px-1 rounded">change</code> — Cambio en campos</span>
            </li>
          </ul>
          <div class="bg-surface-container-low border-l-4 border-secondary rounded-r-lg p-4 mt-4">
            <p class="font-body-md text-on-surface">
              Usa <code class="bg-surface-container px-1 rounded">try/catch</code> para capturar errores sin
              detener la ejecución del programa.
            </p>
          </div>
        `,
      },
    ],
    quiz: [
      {
        question: '¿Qué palabra clave debes usar para declarar una variable que NO cambiará?',
        options: ['var', 'let', 'const', 'define'],
        correct: 2,
      },
      {
        question: '¿Cuál es la forma correcta de una arrow function?',
        options: [
          'function() => {}',
          'const fn = () => {}',
          'arrow fn() {}',
          'const fn = function => {}',
        ],
        correct: 1,
      },
      {
        question: '¿Qué significa DOM?',
        options: [
          'Digital Object Model',
          'Document Object Management',
          'Document Object Model',
          'Data Object Module',
        ],
        correct: 2,
      },
      {
        question: '¿Qué método selecciona el primer elemento que coincide con un selector CSS?',
        options: [
          'getElementById()',
          'querySelector()',
          'findElement()',
          'selectElement()',
        ],
        correct: 1,
      },
      {
        question: '¿Qué evento se dispara cuando el usuario hace clic en un botón?',
        options: ['submit', 'keydown', 'click', 'focus'],
        correct: 2,
      },
    ],
  },
];
