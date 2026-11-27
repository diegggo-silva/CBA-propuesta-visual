/* =========================================================
   CBA · Maqueta visual
   Navegación, datos de ejemplo y preferencias
   ========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     Utilidades
     ------------------------------------------------------- */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const slugify = (value) =>
    value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const store = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* file:// o modo privado pueden bloquear localStorage. */
    }
  };

  const readStore = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  };

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     Datos: 66 libros
     ------------------------------------------------------- */

  const BOOKS = [
    ['Génesis', 50, 'AT'],
    ['Éxodo', 40, 'AT'],
    ['Levítico', 27, 'AT'],
    ['Números', 36, 'AT'],
    ['Deuteronomio', 34, 'AT'],
    ['Josué', 24, 'AT'],
    ['Jueces', 21, 'AT'],
    ['Rut', 4, 'AT'],
    ['1 Samuel', 31, 'AT'],
    ['2 Samuel', 24, 'AT'],
    ['1 Reyes', 22, 'AT'],
    ['2 Reyes', 25, 'AT'],
    ['1 Crónicas', 29, 'AT'],
    ['2 Crónicas', 36, 'AT'],
    ['Esdras', 10, 'AT'],
    ['Nehemías', 13, 'AT'],
    ['Ester', 10, 'AT'],
    ['Job', 42, 'AT'],
    ['Salmos', 150, 'AT'],
    ['Proverbios', 31, 'AT'],
    ['Eclesiastés', 12, 'AT'],
    ['Cantares', 8, 'AT'],
    ['Isaías', 66, 'AT'],
    ['Jeremías', 52, 'AT'],
    ['Lamentaciones', 5, 'AT'],
    ['Ezequiel', 48, 'AT'],
    ['Daniel', 12, 'AT'],
    ['Oseas', 14, 'AT'],
    ['Joel', 3, 'AT'],
    ['Amós', 9, 'AT'],
    ['Abdías', 1, 'AT'],
    ['Jonás', 4, 'AT'],
    ['Miqueas', 7, 'AT'],
    ['Nahúm', 3, 'AT'],
    ['Habacuc', 3, 'AT'],
    ['Sofonías', 3, 'AT'],
    ['Hageo', 2, 'AT'],
    ['Zacarías', 14, 'AT'],
    ['Malaquías', 4, 'AT'],
    ['Mateo', 28, 'NT'],
    ['Marcos', 16, 'NT'],
    ['Lucas', 24, 'NT'],
    ['Juan', 21, 'NT'],
    ['Hechos', 28, 'NT'],
    ['Romanos', 16, 'NT'],
    ['1 Corintios', 16, 'NT'],
    ['2 Corintios', 13, 'NT'],
    ['Gálatas', 6, 'NT'],
    ['Efesios', 6, 'NT'],
    ['Filipenses', 4, 'NT'],
    ['Colosenses', 4, 'NT'],
    ['1 Tesalonicenses', 5, 'NT'],
    ['2 Tesalonicenses', 3, 'NT'],
    ['1 Timoteo', 6, 'NT'],
    ['2 Timoteo', 4, 'NT'],
    ['Tito', 3, 'NT'],
    ['Filemón', 1, 'NT'],
    ['Hebreos', 13, 'NT'],
    ['Santiago', 5, 'NT'],
    ['1 Pedro', 5, 'NT'],
    ['2 Pedro', 3, 'NT'],
    ['1 Juan', 5, 'NT'],
    ['2 Juan', 1, 'NT'],
    ['3 Juan', 1, 'NT'],
    ['Judas', 1, 'NT'],
    ['Apocalipsis', 22, 'NT'],
  ].map(([name, chapters, testament]) => ({
    name,
    chapters,
    testament,
    slug: slugify(name),
  }));

  const VERSE_COUNTS = window.CBA_VERSE_COUNTS || [];

  BOOKS.forEach((book, index) => {
    const counts = VERSE_COUNTS[index];
    if (!Array.isArray(counts) || counts.length !== book.chapters) {
      console.error(`CBA: conteo de versículos inválido para ${book.name}.`);
      book.verseCounts = [];
      return;
    }
    book.verseCounts = counts;
  });

  const verseCountFor = (book, chapter) => {
    if (!book || !Array.isArray(book.verseCounts)) return 0;
    const count = book.verseCounts[chapter - 1];
    return Number.isInteger(count) && count > 0 ? count : 0;
  };

  const bookBySlug = new Map(BOOKS.map((book) => [book.slug, book]));
  const bookByName = new Map(BOOKS.map((book) => [book.name, book]));

  /* -------------------------------------------------------
     Datos: temas
     ------------------------------------------------------- */

  const THEMES = [
    {
      id: 'fe',
      name: 'Fe',
      description: 'Confiar en Dios en lo cotidiano.',
      refs: [
        ['Hebreos', 11, 1],
        ['Marcos', 9, 23],
        ['Romanos', 10, 17],
      ],
    },
    {
      id: 'esperanza',
      name: 'Esperanza',
      description: 'Mirar el futuro con confianza.',
      refs: [
        ['Romanos', 15, 13],
        ['Jeremías', 29, 11],
        ['Apocalipsis', 21, 4],
      ],
    },
    {
      id: 'amor-de-dios',
      name: 'Amor de Dios',
      description: 'El centro del evangelio.',
      refs: [
        ['Juan', 3, 16],
        ['Romanos', 5, 8],
        ['1 Juan', 4, 9],
      ],
    },
    {
      id: 'salvacion',
      name: 'Salvación',
      description: 'El regalo que se recibe por fe.',
      refs: [
        ['Efesios', 2, 8],
        ['Hechos', 4, 12],
        ['Romanos', 6, 23],
      ],
    },
    {
      id: 'oracion',
      name: 'Oración',
      description: 'Hablar con Dios con confianza.',
      refs: [
        ['Filipenses', 4, 6],
        ['Mateo', 6, 9],
        ['1 Tesalonicenses', 5, 17],
      ],
    },
    {
      id: 'sabiduria',
      name: 'Sabiduría',
      description: 'Decisiones que honran a Dios.',
      refs: [
        ['Proverbios', 3, 5],
        ['Santiago', 1, 5],
        ['Salmos', 119, 105],
      ],
    },
    {
      id: 'consuelo',
      name: 'Consuelo',
      description: 'Descanso para el corazón herido.',
      refs: [
        ['Salmos', 23, 1],
        ['Isaías', 41, 10],
        ['Mateo', 11, 28],
      ],
    },
    {
      id: 'segunda-venida',
      name: 'Segunda venida',
      description: 'La promesa que sostiene la esperanza.',
      refs: [
        ['Juan', 14, 3],
        ['Hechos', 1, 11],
        ['1 Tesalonicenses', 4, 16],
      ],
    },
    {
      id: 'bautismo',
      name: 'Bautismo',
      description: 'Una vida nueva en Cristo.',
      refs: [
        ['Mateo', 28, 19],
        ['Hechos', 2, 38],
        ['Romanos', 6, 4],
      ],
    },
    {
      id: 'familia',
      name: 'Familia',
      description: 'Un espacio para amar y servir.',
      refs: [
        ['Deuteronomio', 6, 6],
        ['Efesios', 5, 25],
        ['Proverbios', 22, 6],
      ],
    },
  ];

  /* -------------------------------------------------------
     Datos: comentario de ejemplo
     ------------------------------------------------------- */

  function getCommentary(book, chapter, verse) {
    if (book.name === 'Juan' && chapter === 3) {
      const sections = [
        {
          verse: 16,
          heading: 'Juan 3:16',
          text:
            'El amor de Dios no es una idea abstracta. Se expresa en una entrega concreta: dar lo más valioso para rescatar a quienes no podían rescatarse a sí mismos. La cruz no es un accidente de la historia; es la medida del amor divino.',
        },
        {
          verse: 17,
          heading: 'Juan 3:17',
          text:
            'Jesús no vino a condenar, sino a salvar. La misión del Hijo revela el deseo de Dios de restaurar, no de descartar. El juicio comienza cuando rechazamos la luz que se nos ofrece.',
        },
        {
          verse: 18,
          heading: 'Juan 3:18',
          text:
            'Creer no es solo aceptar un dato; es confiar la vida a Aquel que se entregó por nosotros. La fe abre la puerta a una relación, y esa relación transforma la manera de mirar a Dios, a los demás y a uno mismo.',
        },
      ];

      if (verse && !sections.some((section) => section.verse === verse)) {
        sections.unshift({
          verse,
          heading: `${book.name} ${chapter}:${verse}`,
          text:
            'Este versículo invita a detenerse en el contexto de la conversación con Nicodemo. La salvación no nace del mérito humano, sino de la iniciativa amorosa de Dios.',
        });
      }

      return {
        title: 'El amor que se entrega',
        intro:
          'Nicodemo, un maestro de Israel, busca a Jesús de noche. Lo que comienza como una conversación sobre el nuevo nacimiento termina revelando el corazón del evangelio: el amor de Dios entregado por el mundo.',
        sections,
        quote:
          'El amor que se entrega no busca primero ser correspondido; busca primero rescatar.',
      };
    }

    const sections = [];

    if (verse) {
      sections.push({
        verse,
        heading: `${book.name} ${chapter}:${verse}`,
        text:
          'Este versículo invita a detenerse en el texto, observar su contexto y escuchar lo que Dios quiere decirnos hoy. Antes de aplicar una frase, conviene preguntar: ¿quién habla, a quién habla y qué situación está enfrentando?',
      });
    } else {
      sections.push({
        verse: null,
        heading: `Panorama de ${book.name} ${chapter}`,
        text:
          'Este capítulo se desarrolla en un momento concreto de la historia bíblica. Leerlo con calma ayuda a descubrir el hilo del pasaje y a evitar conclusiones apresuradas.',
      });
    }

    sections.push({
      verse: null,
      heading: 'Aplicación',
      text:
        'La lectura se vuelve provechosa cuando pasa de la página a la vida. Anota una idea, una pregunta y un paso concreto que puedas dar hoy.',
    });

    return {
      title: `Estudio de ${book.name} ${chapter}`,
      intro:
        'Este capítulo invita a detenerse en el texto, observar su contexto y escuchar lo que Dios quiere decirnos hoy.',
      sections,
      quote: 'La Palabra no solo informa; también forma.',
    };
  }

  /* -------------------------------------------------------
     Estado y preferencias
     ------------------------------------------------------- */

  const STORAGE = {
    theme: 'cba.theme',
    text: 'cba.textScale',
    lastRead: 'cba.lastRead',
  };

  const state = {
    testament: 'AT',
    theme: 'light',
    textScale: 1,
    lastRead: null,
  };

  let toastTimer = null;

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    store(STORAGE.theme, state.theme);

    const meta = $('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', state.theme === 'dark' ? '#0B1220' : '#1E3A8A');
    }

    const statusBar = $('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (statusBar) {
      statusBar.setAttribute(
        'content',
        state.theme === 'dark' ? 'black-translucent' : 'default',
      );
    }

    updateThemeButtons();
  }

  function applyTextScale(scale) {
    state.textScale = clamp(Math.round(scale * 100) / 100, 0.9, 1.25);
    document.documentElement.style.setProperty('--font-scale', String(state.textScale));
    store(STORAGE.text, String(state.textScale));

    const percent = `${Math.round(state.textScale * 100)}%`;
    const label = $('#text-scale-label');
    if (label) {
      label.textContent = percent;
    }

    const resetButton = $('[data-action="text-reset"]');
    if (resetButton) {
      resetButton.setAttribute('aria-label', `${percent}, restablecer tamaño de texto`);
    }
  }

  function updateThemeButtons() {
    $$('[data-theme-option]').forEach((button) => {
      const active = button.dataset.themeOption === state.theme;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function loadPreferences() {
    const storedTheme = readStore(STORAGE.theme);
    if (storedTheme === 'dark' || storedTheme === 'light') {
      state.theme = storedTheme;
    }

    const storedText = Number(readStore(STORAGE.text));
    if (Number.isFinite(storedText) && storedText > 0) {
      state.textScale = clamp(storedText, 0.9, 1.25);
    }

    const storedLastRead = readStore(STORAGE.lastRead);
    if (storedLastRead) {
      try {
        const parsed = JSON.parse(storedLastRead);
        const book =
          parsed && typeof parsed.slug === 'string'
            ? bookBySlug.get(parsed.slug)
            : null;
        if (
          book &&
          Number.isInteger(parsed.chapter) &&
          parsed.chapter >= 1 &&
          parsed.chapter <= book.chapters
        ) {
          const maxVerse = verseCountFor(book, parsed.chapter);
          const verse =
            Number.isInteger(parsed.verse) &&
            parsed.verse > 0 &&
            parsed.verse <= maxVerse
              ? parsed.verse
              : null;

          state.lastRead = {
            slug: book.slug,
            book: book.name,
            chapter: parsed.chapter,
            verse,
          };
        }
      } catch (error) {
        /* Ignorar historial corrupto. */
      }
    }

    applyTheme(state.theme);
    applyTextScale(state.textScale);
  }

  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  /* -------------------------------------------------------
     Render: Inicio
     ------------------------------------------------------- */

  function renderHome() {
    const slot = $('#continue-slot');
    const title = $('#continue-title');
    if (!slot || !title) return;

    let item;

    if (state.lastRead) {
      const book = bookBySlug.get(state.lastRead.slug);
      if (book) {
        const verse = state.lastRead.verse ? `:${state.lastRead.verse}` : '';
        item = {
          slug: book.slug,
          chapter: state.lastRead.chapter,
          verse: state.lastRead.verse || null,
          label: `${book.name} ${state.lastRead.chapter}${verse}`,
          snippet: `Retoma la lectura en ${book.name} ${state.lastRead.chapter}.`,
        };
        title.textContent = 'Continuar estudio';
      }
    }

    if (!item) {
      item = {
        slug: 'juan',
        chapter: 3,
        verse: 16,
        label: 'Juan 3:16',
        snippet: 'El amor de Dios en una sola frase.',
      };
      title.textContent = 'Sugerencia';
    }

    const href = `#leer/${item.slug}/${item.chapter}${item.verse ? `/${item.verse}` : ''}`;

    slot.innerHTML = `
      <a class="continue-card" href="${href}">
        <span class="continue-icon" aria-hidden="true">
          <svg class="icon"><use href="#i-book"></use></svg>
        </span>
        <span class="continue-text">
          <span class="continue-ref">${item.label}</span>
          <span class="continue-snippet">${item.snippet}</span>
        </span>
        <svg class="icon continue-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
      </a>
    `;
  }

  /* -------------------------------------------------------
     Render: Libros
     ------------------------------------------------------- */

  function renderBooks() {
    const list = $('#books-list');
    if (!list) return;

    const books = BOOKS.filter((book) => book.testament === state.testament);

    list.innerHTML = books
      .map(
        (book) => `
        <a class="list-row" href="#libro/${book.slug}">
          <span class="list-row-main">
            <span class="list-row-title">${book.name}</span>
            <span class="list-row-meta">${book.chapters} ${
              book.chapters === 1 ? 'capítulo' : 'capítulos'
            }</span>
          </span>
          <svg class="icon list-row-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
        </a>
      `,
      )
      .join('');

    $$('[data-testament]').forEach((button) => {
      const active = button.dataset.testament === state.testament;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderBook(book) {
    const title = $('#book-title');
    const subtitle = $('#book-subtitle');
    const grid = $('#chapters-grid');
    if (!title || !subtitle || !grid) return;

    const testamentLabel =
      book.testament === 'AT' ? 'Antiguo Testamento' : 'Nuevo Testamento';

    title.textContent = book.name;
    subtitle.textContent = `${book.chapters} ${
      book.chapters === 1 ? 'capítulo' : 'capítulos'
    } · ${testamentLabel}`;

    grid.innerHTML = Array.from({ length: book.chapters }, (_, index) => {
      const chapter = index + 1;
      return `
        <a class="chapter-link" href="#capitulo/${book.slug}/${chapter}" aria-label="Capítulo ${chapter} de ${book.name}">
          ${chapter}
        </a>
      `;
    }).join('');
  }

  function renderChapter(book, chapter) {
    const eyebrow = $('#chapter-eyebrow');
    const title = $('#chapter-title');
    const subtitle = $('#chapter-subtitle');
    const list = $('#verses-list');
    const back = $('#chapter-back');
    const commentary = $('#chapter-commentary');
    if (!eyebrow || !title || !subtitle || !list || !back || !commentary) return;

    const count = verseCountFor(book, chapter);
    const countLabel = `${count} ${count === 1 ? 'versículo' : 'versículos'}`;

    eyebrow.textContent = `${book.name} · Capítulo ${chapter}`;
    title.textContent = 'Versículos';
    subtitle.textContent = `${countLabel} · Elige uno para leer su comentario.`;
    back.href = `#libro/${book.slug}`;
    back.setAttribute('aria-label', `Volver a ${book.name}`);
    commentary.href = `#leer/${book.slug}/${chapter}`;
    commentary.setAttribute(
      'aria-label',
      `Comentario del capítulo de ${book.name} ${chapter}`,
    );
    list.setAttribute('aria-label', `Versículos de ${book.name} ${chapter}`);

    if (count === 0) {
      list.hidden = true;
      list.innerHTML = '';
      subtitle.textContent = 'No hay versículos disponibles para este capítulo.';
      return;
    }

    list.hidden = false;
    list.innerHTML = Array.from({ length: count }, (_, index) => {
      const verse = index + 1;
      return `
        <a class="list-row verse-row" href="#leer/${book.slug}/${chapter}/${verse}" aria-label="Versículo ${verse} de ${book.name} ${chapter}">
          <span class="list-row-main">
            <span class="verse-number">${verse}</span>
          </span>
          <svg class="icon list-row-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
        </a>
      `;
    }).join('');
  }

  /* -------------------------------------------------------
     Render: Temas
     ------------------------------------------------------- */

  function renderThemes() {
    const list = $('#themes-list');
    if (!list) return;

    list.innerHTML = THEMES.map((theme) => {
      const initial = theme.name.charAt(0).toUpperCase();
      return `
        <a class="list-row" href="#tema/${theme.id}">
          <span class="theme-initial" aria-hidden="true">${initial}</span>
          <span class="list-row-main">
            <span class="list-row-title">${theme.name}</span>
            <span class="list-row-meta">${theme.description}</span>
          </span>
          <svg class="icon list-row-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
        </a>
      `;
    }).join('');
  }

  function renderTheme(theme) {
    const title = $('#theme-title');
    const subtitle = $('#theme-subtitle');
    const list = $('#theme-refs');
    if (!title || !subtitle || !list) return;

    const refs = theme.refs
      .map(([bookName, chapter, verse]) => {
        const book = bookByName.get(bookName);
        if (!book) return null;
        return { book, chapter, verse };
      })
      .filter(Boolean);

    title.textContent = theme.name;
    subtitle.textContent = `${theme.description} · ${refs.length} ${
      refs.length === 1 ? 'referencia' : 'referencias'
    }`;

    list.innerHTML = refs
      .map(
        ({ book, chapter, verse }) => `
        <a class="list-row" href="#leer/${book.slug}/${chapter}/${verse}">
          <span class="theme-initial" aria-hidden="true">
            <svg class="icon"><use href="#i-book"></use></svg>
          </span>
          <span class="list-row-main">
            <span class="list-row-title">${book.name} ${chapter}:${verse}</span>
            <span class="list-row-meta">${theme.name}</span>
          </span>
          <svg class="icon list-row-chevron" aria-hidden="true"><use href="#i-chevron"></use></svg>
        </a>
      `,
      )
      .join('');
  }

  /* -------------------------------------------------------
     Render: Lector
     ------------------------------------------------------- */

  function disableVerseNav(link, direction) {
    if (!link) return;
    const text = link.querySelector('span');
    const label = direction === 'prev' ? 'Ant.' : 'Sig.';

    link.removeAttribute('href');
    link.classList.add('is-disabled');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute(
      'aria-label',
      `${label}, no hay versículo ${direction === 'prev' ? 'anterior' : 'siguiente'}`,
    );
    if (text) text.textContent = label;
  }

  function setVerseNav(link, book, chapter, verse, direction) {
    if (!link) return;
    const text = link.querySelector('span');
    if (!text) return;

    const maxVerses = verseCountFor(book, chapter);
    let targetChapter = chapter;
    let targetVerse = verse;

    if (direction === 'prev') {
      if (verse > 1) {
        targetVerse = verse - 1;
      } else if (chapter > 1) {
        targetChapter = chapter - 1;
        targetVerse = verseCountFor(book, targetChapter);
      } else {
        disableVerseNav(link, direction);
        return;
      }
    } else if (direction === 'next') {
      if (verse < maxVerses) {
        targetVerse = verse + 1;
      } else if (chapter < book.chapters) {
        targetChapter = chapter + 1;
        targetVerse = 1;
      } else {
        disableVerseNav(link, direction);
        return;
      }
    }

    if (!Number.isInteger(targetVerse) || targetVerse < 1) {
      disableVerseNav(link, direction);
      return;
    }

    const label = direction === 'prev' ? 'Ant.' : 'Sig.';
    link.href = `#leer/${book.slug}/${targetChapter}/${targetVerse}`;
    link.classList.remove('is-disabled');
    link.removeAttribute('aria-disabled');
    link.setAttribute(
      'aria-label',
      `${label} · ${book.name} ${targetChapter}:${targetVerse}`,
    );
    text.textContent = label;
  }

  function renderReader(book, chapter, verse) {
    const reference = $('#reader-reference');
    const title = $('#reader-title');
    const body = $('#reader-body');
    const chips = $('#reader-verses');
    const back = $('#reader-back');
    const btnPrev = $('#reader-prev');
    const btnNext = $('#reader-next');
    const btnEgw = $('#reader-egw');
    const btnNotes = $('#reader-notes');

    if (!reference || !title || !body || !chips || !back) return;

    const commentary = getCommentary(book, chapter, verse);

    reference.textContent = `${book.name} ${chapter}${verse ? `:${verse}` : ''}`;
    title.textContent = commentary.title;
    back.href = `#capitulo/${book.slug}/${chapter}`;
    back.setAttribute('aria-label', `Volver a ${book.name} ${chapter}`);

    body.innerHTML = `
      <p>${commentary.intro}</p>
      ${commentary.sections
        .map(
          (section) => `
          <h2${section.verse ? ` id="v${section.verse}"` : ''}>${section.heading}</h2>
          <p>${section.text}</p>
        `,
        )
        .join('')}
      <blockquote>${commentary.quote}</blockquote>
    `;

    // Configurar chips (si los hay)
    const verseSections = commentary.sections.filter((section) => section.verse);
    if (verseSections.length > 0) {
      chips.hidden = false;
      chips.innerHTML = verseSections
        .map(
          (section) => `
          <a class="chip${section.verse === verse ? ' is-active' : ''}" href="#leer/${book.slug}/${chapter}/${section.verse}">
            ${book.name} ${chapter}:${section.verse}
          </a>
        `,
        )
        .join('');
    } else {
      chips.hidden = true;
      chips.innerHTML = '';
    }

    // Navegación por versículos
    if (verse) {
      setVerseNav(btnPrev, book, chapter, verse, 'prev');
      setVerseNav(btnNext, book, chapter, verse, 'next');
    } else {
      disableVerseNav(btnPrev, 'prev');
      disableVerseNav(btnNext, 'next');
    }

    // Botones preparados para un futuro panel de notas por cita.
    const referenceLabel = `${book.name} ${chapter}${verse ? `:${verse}` : ''}`;
    if (btnEgw) {
      btnEgw.dataset.reference = referenceLabel;
      btnEgw.setAttribute(
        'aria-label',
        `EGW, notas de Elena G. de White para ${referenceLabel}`,
      );
    }
    if (btnNotes) {
      btnNotes.dataset.reference = referenceLabel;
      btnNotes.setAttribute(
        'aria-label',
        `Notas adicionales para ${referenceLabel}`,
      );
    }

    state.lastRead = {
      slug: book.slug,
      book: book.name,
      chapter,
      verse: verse || null,
    };
    store(STORAGE.lastRead, JSON.stringify(state.lastRead));
  }

  /* -------------------------------------------------------
     Navegación
     ------------------------------------------------------- */

  function parseRoute() {
    const raw = window.location.hash.replace(/^#\/?/, '') || 'inicio';
    const parts = raw.split('/').filter(Boolean);
    return { name: parts[0] || 'inicio', parts: parts.slice(1) };
  }

  function showView(name) {
    $$('.view').forEach((view) => {
      view.hidden = view.dataset.view !== name;
    });
  }

  function updateNav(key) {
    $$('[data-nav]').forEach((link) => {
      const active = link.dataset.nav === key;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function replaceRoute(hash) {
    history.replaceState(null, '', hash);
    route();
  }

  function route() {
    const current = parseRoute();

    if (current.name === 'contenido') {
      const main = $('#contenido');
      if (main) main.focus({ preventScroll: false });
      return;
    }

    let view = 'inicio';
    let navKey = 'inicio';
    let pageTitle = 'Comentario Bíblico Adventista';
    let heading = null;
    let scrollToVerse = null;

    switch (current.name) {
      case 'inicio':
        view = 'inicio';
        navKey = 'inicio';
        pageTitle = 'Inicio · CBA';
        renderHome();
        heading = $('#home-title');
        break;

      case 'libros':
        view = 'libros';
        navKey = 'libros';
        pageTitle = 'Libros · CBA';
        renderBooks();
        heading = $('#libros-title');
        break;

      case 'libro': {
        const book = bookBySlug.get(current.parts[0]);
        if (!book) {
          replaceRoute('#libros');
          return;
        }
        view = 'libro';
        navKey = 'libros';
        pageTitle = `${book.name} · CBA`;
        renderBook(book);
        heading = $('#book-title');
        break;
      }

      case 'capitulo': {
        const book = bookBySlug.get(current.parts[0]);
        const chapter = Number.parseInt(current.parts[1], 10);

        if (
          !book ||
          !Number.isInteger(chapter) ||
          chapter < 1 ||
          chapter > book.chapters
        ) {
          replaceRoute(book ? `#libro/${book.slug}` : '#libros');
          return;
        }

        view = 'capitulo';
        navKey = 'libros';
        pageTitle = `${book.name} ${chapter} · CBA`;
        renderChapter(book, chapter);
        heading = $('#chapter-title');
        break;
      }

      case 'leer': {
        const book = bookBySlug.get(current.parts[0]);
        const chapter = Number.parseInt(current.parts[1], 10);

        if (
          !book ||
          !Number.isInteger(chapter) ||
          chapter < 1 ||
          chapter > book.chapters
        ) {
          replaceRoute(book ? `#libro/${book.slug}` : '#libros');
          return;
        }

        const verseCount = verseCountFor(book, chapter);
        const rawVerse = current.parts[2] ? Number.parseInt(current.parts[2], 10) : null;
        const verse = Number.isInteger(rawVerse) && rawVerse > 0 ? rawVerse : null;

        if (verse !== null && verse > verseCount) {
          replaceRoute(`#capitulo/${book.slug}/${chapter}`);
          return;
        }

        view = 'lector';
        navKey = 'libros';
        pageTitle = `${book.name} ${chapter}${verse ? `:${verse}` : ''} · CBA`;
        renderReader(book, chapter, verse);
        heading = $('#reader-reference');
        scrollToVerse = verse;
        break;
      }

      case 'temas':
        view = 'temas';
        navKey = 'temas';
        pageTitle = 'Temas · CBA';
        renderThemes();
        heading = $('#temas-title');
        break;

      case 'tema': {
        const theme = THEMES.find((item) => item.id === current.parts[0]);
        if (!theme) {
          replaceRoute('#temas');
          return;
        }
        view = 'tema';
        navKey = 'temas';
        pageTitle = `${theme.name} · CBA`;
        renderTheme(theme);
        heading = $('#theme-title');
        break;
      }

      case 'ajustes':
        view = 'ajustes';
        navKey = 'ajustes';
        pageTitle = 'Ajustes · CBA';
        updateThemeButtons();
        const scaleLabel = $('#text-scale-label');
        if (scaleLabel) {
          scaleLabel.textContent = `${Math.round(state.textScale * 100)}%`;
        }
        heading = $('#ajustes-title');
        break;

      default:
        replaceRoute('#inicio');
        return;
    }

    document.title = pageTitle;
    showView(view);
    updateNav(navKey);
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (heading) {
      heading.focus({ preventScroll: true });
    }

    if (scrollToVerse) {
      const target = document.getElementById(`v${scrollToVerse}`);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 80);
      }
    }
  }

  /* -------------------------------------------------------
     Eventos
     ------------------------------------------------------- */

  function handleAction(action, source) {
    switch (action) {
      case 'text-minus':
        applyTextScale(state.textScale - 0.05);
        break;
      case 'text-plus':
        applyTextScale(state.textScale + 0.05);
        break;
      case 'text-reset':
        applyTextScale(1);
        break;
      case 'reset':
        applyTheme('light');
        applyTextScale(1);
        showToast('Preferencias restablecidas.');
        break;
      case 'open-notes': {
        const type = source ? source.dataset.notesType : '';
        const reference =
          source && source.dataset.reference
            ? source.dataset.reference
            : 'esta referencia';
        showToast(
          type === 'egw'
            ? `Notas de Elena G. de White para ${reference} (maqueta)`
            : `Notas adicionales para ${reference} (maqueta)`,
        );
        break;
      }
      default:
        break;
    }
  }

  function handleClick(event) {
    const target = event.target instanceof Element ? event.target : event.target.parentElement;
    if (!target) return;

    const testamentButton = target.closest('[data-testament]');
    if (testamentButton) {
      state.testament = testamentButton.dataset.testament;
      renderBooks();
      return;
    }

    const themeButton = target.closest('[data-theme-option]');
    if (themeButton) {
      applyTheme(themeButton.dataset.themeOption);
      return;
    }

    const actionButton = target.closest('[data-action]');
    if (actionButton) {
      handleAction(actionButton.dataset.action, actionButton);
    }
  }

  function handleKeydown(event) {
    if (event.key !== 'Escape') return;

    const current = parseRoute();

    if (current.name === 'libro') {
      window.location.hash = '#libros';
    } else if (current.name === 'capitulo') {
      const book = bookBySlug.get(current.parts[0]);
      if (book) window.location.hash = `#libro/${book.slug}`;
    } else if (current.name === 'leer') {
      const book = bookBySlug.get(current.parts[0]);
      const chapter = Number.parseInt(current.parts[1], 10);
      if (
        book &&
        Number.isInteger(chapter) &&
        chapter >= 1 &&
        chapter <= book.chapters
      ) {
        window.location.hash = `#capitulo/${book.slug}/${chapter}`;
      } else if (book) {
        window.location.hash = `#libro/${book.slug}`;
      }
    } else if (current.name === 'tema') {
      window.location.hash = '#temas';
    }
  }

  function init() {
    loadPreferences();

    if (!window.location.hash) {
      history.replaceState(null, '', '#inicio');
    }

    route();
    window.addEventListener('hashchange', route);
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeydown);

    const skipLink = $('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', (event) => {
        event.preventDefault();
        const main = $('#contenido');
        if (main) {
          main.focus({ preventScroll: true });
          main.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
    }
  }

  init();
})();
