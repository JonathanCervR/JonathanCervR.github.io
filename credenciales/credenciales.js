(() => {
  const records = [
    {
      "file": "menlo-research",
      "ratio": 0.773158,
      "issuer": "Menlo Research · 2026",
      "es": {
        "title": "Carta de recomendación",
        "description": "Reconocimiento de Nicole Zhu, cofundadora de Menlo Research, por mi desempeño como ingeniero mecatrónico en investigación, diseño y desarrollo de sistemas robóticos."
      },
      "en": {
        "title": "Letter of recommendation",
        "description": "Nicole Zhu, co-founder of Menlo Research, recognized my work as a mechatronics engineer researching, designing and developing robotic systems."
      }
    },
    {
      "file": "solidworks-cswp",
      "ratio": 1.41315,
      "issuer": "Dassault Systèmes · 2026",
      "es": {
        "title": "SOLIDWORKS Design Professional (CSWP)",
        "description": "Certificación profesional en diseño mecánico avanzado, modelado paramétrico, configuraciones y desarrollo de ensambles complejos."
      },
      "en": {
        "title": "SOLIDWORKS Design Professional (CSWP)",
        "description": "Professional certification in advanced mechanical design, parametric modeling, configurations and the development of complex assemblies."
      }
    },
    {
      "file": "white-belt",
      "ratio": 1.293801,
      "issuer": "International Lean Six Sigma",
      "es": {
        "title": "Lean Six Sigma White Belt",
        "description": "Formación en metodologías de mejora continua, identificación de desperdicios y optimización de procesos industriales."
      },
      "en": {
        "title": "Lean Six Sigma White Belt",
        "description": "Training in continuous improvement methods, waste identification and industrial process optimization."
      }
    },
    {
      "file": "matrices-simetria",
      "ratio": 1.293801,
      "issuer": "XpertMe · 2025",
      "es": {
        "title": "Matrices y simetría en ensambles",
        "description": "Aplicación de patrones y simetrías para optimizar el diseño de ensambles mecánicos y reducir tiempos de modelado."
      },
      "en": {
        "title": "Assembly patterns and mirrors",
        "description": "Using component patterns and mirroring to streamline mechanical assembly design and reduce modeling time."
      }
    },
    {
      "file": "robot-sumo-japon",
      "ratio": 0.708333,
      "issuer": "Artemis Robotics · 2025",
      "es": {
        "title": "All Japan Robot-Sumo Tournament",
        "description": "Representé a México como operador de Mercury en la gran final internacional de robótica de sumo, celebrada en Tokio, Japón."
      },
      "en": {
        "title": "All Japan Robot-Sumo Tournament",
        "description": "I represented Mexico as Mercury’s operator in the grand final of the All Japan Robot-Sumo Tournament in Tokyo, Japan."
      }
    },
    {
      "file": "solidworks-cswa",
      "ratio": 1.41315,
      "issuer": "Dassault Systèmes · 2026",
      "es": {
        "title": "SOLIDWORKS Design Associate (CSWA)",
        "description": "Certificación internacional en fundamentos de diseño mecánico, modelado tridimensional, propiedades físicas y ensambles."
      },
      "en": {
        "title": "SOLIDWORKS Design Associate (CSWA)",
        "description": "International certification in mechanical design fundamentals, 3D modeling, physical properties and assemblies."
      }
    },
    {
      "file": "python",
      "ratio": 0.773611,
      "issuer": "Tecnológico de Monterrey · 2025",
      "es": {
        "title": "Programación y visualización en Python",
        "description": "Desarrollo de competencias en programación, procesamiento y visualización de datos mediante Python para aplicaciones de ingeniería."
      },
      "en": {
        "title": "Python programming and visualization",
        "description": "Training in Python programming, data processing and visualization for engineering applications."
      }
    },
    {
      "file": "configuraciones",
      "ratio": 1.293801,
      "issuer": "XpertMe · 2025",
      "es": {
        "title": "Configuraciones en SOLIDWORKS",
        "description": "Gestión de variantes de diseño y configuraciones paramétricas para desarrollar múltiples versiones de un ensamble mecánico."
      },
      "en": {
        "title": "SOLIDWORKS assembly configurations",
        "description": "Managing design variants and parametric configurations to create multiple versions of a mechanical assembly."
      }
    },
    {
      "file": "first-houston",
      "ratio": 0.772917,
      "issuer": "FIRST · 2024",
      "es": {
        "title": "FIRST Championship en Houston",
        "description": "Invitación oficial al campeonato mundial de robótica en Houston, Texas, como mentor del equipo mexicano Abtomat 3480."
      },
      "en": {
        "title": "FIRST Championship in Houston",
        "description": "Official invitation to the FIRST Championship in Houston, Texas, as a mentor for Mexico’s Abtomat 3480 robotics team."
      }
    },
    {
      "file": "solidos-multicuerpo",
      "ratio": 1.293801,
      "issuer": "XpertMe · 2025",
      "es": {
        "title": "Sólidos multicuerpo",
        "description": "Diseño y manipulación de múltiples cuerpos sólidos dentro de una misma pieza para el desarrollo de geometrías mecánicas complejas."
      },
      "en": {
        "title": "Multibody parts",
        "description": "Designing and manipulating multiple solid bodies within a single part to create complex mechanical geometries."
      }
    },
    {
      "file": "tableau",
      "ratio": 0.773611,
      "issuer": "Tecnológico de Monterrey · 2025",
      "es": {
        "title": "Análisis de datos con Tableau",
        "description": "Análisis y visualización de datos para identificar tendencias y respaldar la toma de decisiones basada en información."
      },
      "en": {
        "title": "Data analysis with Tableau",
        "description": "Analyzing and visualizing data to identify trends and support informed decisions."
      }
    },
    {
      "file": "sumo-autonomo",
      "ratio": 1.545064,
      "issuer": "XpertMe · Guerra de Robots",
      "es": {
        "title": "Tercer lugar en Sumo Autónomo Pro",
        "description": "Tercer lugar en Guerra de Robots, categoría Sumo Autónomo Pro."
      },
      "en": {
        "title": "Third place in Autonomous Sumo Pro",
        "description": "Third place in the Autonomous Sumo Pro category at Guerra de Robots."
      }
    },
    {
      "file": "sps-challenge",
      "ratio": 1.293801,
      "issuer": "Schaeffler · 2024",
      "es": {
        "title": "SPS Challenge",
        "description": "Primer lugar por la reducción del 30 % en el tiempo de ciclo de una línea de producción, con una solución replicada en Alemania y China."
      },
      "en": {
        "title": "SPS Challenge",
        "description": "First place for reducing production line cycle time by 30% with a solution later adopted in Germany and China."
      }
    }
  ];

  const section = document.getElementById('logros');
  const stage = section.querySelector('.credential-stage');
  const dots = section.querySelector('.credential-dots');
  const player = section.querySelector('.credential-play');
  const info = section.querySelector('.credential-info');
  const viewer = section.querySelector('dialog');
  const zoom = viewer.querySelector('.credential-document button');
  let current = 0;
  let timer = null;
  let language = document.documentElement.lang;
  const wrap = index => (index + records.length) % records.length;
  section.querySelector('.credential-counter span').textContent = records.length;

  const cards = records.map((record, index) => {
    const sheet = document.createElement('button');
    sheet.type = 'button';
    sheet.className = 'credential-sheet';
    sheet.style.aspectRatio = record.ratio;
    const image = new Image();
    image.draggable = false;
    image.alt = '';
    image.loading = 'lazy';
    image.src = 'credenciales/' + record.file + '.jpg';
    sheet.append(image);
    sheet.addEventListener('click', () => {
      if (swiped) return;
      pause();
      if (index === current) openDocument();
      else select(index);
    });
    stage.append(sheet);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.addEventListener('click', () => {
      pause();
      select(index);
    });
    dots.append(dot);
    return {sheet, dot};
  });

  function layout() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const compact = width < 590;
    const visiblePerSide = compact ? 1 : 2;
    const maxWidths = compact ? [.78, .48] : [.35, .203, .147];
    const maxScales = [1, .76, .55];
    const angles = [0, 27, 39];

    // Use the actual proportions of each PDF to place portrait and landscape pages together.
    function measure(offset) {
      const distance = Math.abs(offset);
      const ratio = records[wrap(current + offset)].ratio;
      const scale = Math.min(maxScales[distance], width * maxWidths[distance] / (height * ratio));
      const angle = angles[distance];
      const projected = height * scale * ratio * Math.cos(angle * Math.PI / 180);
      return {scale, projected, angle};
    }

    const center = measure(0);
    const positions = new Map([[0, {scale: center.scale, x: 0, tilt: 0}]]);
    for (const sign of [-1, 1]) {
      const side = Array.from({length: visiblePerSide}, (_, i) => measure(sign * (i + 1)));
      const extent = side.reduce((sum, page) => sum + page.projected, center.projected / 2);
      const gap = compact ? .035 * width : Math.max(.018 * width, (.47 * width - extent) * .4);
      let edge = center.projected / 2;
      for (const [index, page] of side.entries()) {
        const x = edge + gap + page.projected / 2;
        positions.set(sign * (index + 1), {x: sign * x, tilt: sign * page.angle, scale: page.scale});
        edge += gap + page.projected;
      }
    }

    cards.forEach(({sheet}, index) => {
      let delta = wrap(index - current);
      if (delta > cards.length / 2) delta -= cards.length;
      const direction = Math.sign(delta);
      const position = positions.get(delta);
      sheet.style.setProperty('--offset', (position?.x ?? direction * width * .49) + 'px');
      sheet.style.setProperty('--scale', position?.scale ?? .35);
      sheet.style.setProperty('--tilt', (position?.tilt ?? direction * 47) + 'deg');
      sheet.style.zIndex = 10 - Math.abs(delta);
      sheet.dataset.distance = Math.abs(delta);
      sheet.tabIndex = delta === 0 ? 0 : -1;
      sheet.setAttribute('aria-hidden', String(!position));
    });
    stage.classList.add('ready');
  }

  function select(index) {
    current = wrap(index);
    const record = records[current];
    section.querySelector('.credential-counter b').textContent = String(current + 1).padStart(2, '0');
    info.querySelector('.credential-issuer').textContent = record.issuer;
    info.querySelector('h3').textContent = record[language].title;
    info.querySelector('p').textContent = record[language].description;
    cards.forEach(({dot}, i) => dot.setAttribute('aria-current', String(i === current)));
    layout();
    if (stage.contains(document.activeElement)) cards[current].sheet.focus({preventScroll: true});
  }

  function openDocument() {
    const record = records[current];
    const label = record[language].title + ' · ' + record.issuer;
    const image = viewer.querySelector('img');
    image.src = 'credenciales/' + record.file + '.jpg';
    image.alt = label;
    viewer.setAttribute('aria-label', label);
    viewer.querySelector('a').href = 'credenciales/' + record.file + '.pdf';
    zoom.setAttribute('aria-pressed', 'false');
    viewer.showModal();
    zoom.parentElement.scrollTo(0, 0);
  }

  zoom.addEventListener('click', () => {
    zoom.setAttribute('aria-pressed', String(zoom.getAttribute('aria-pressed') !== 'true'));
    zoom.parentElement.scrollTo(0, 0);
  });
  viewer.querySelector('.credential-control').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  function updatePlayer() {
    const label = language === 'es' ? ['Reproducir', 'Pausar'] : ['Play', 'Pause'];
    player.setAttribute('aria-pressed', String(timer !== null));
    player.title = label[timer === null ? 0 : 1];
    player.setAttribute('aria-label', player.title);
    info.setAttribute('aria-live', timer === null ? 'polite' : 'off');
  }

  function pause() {
    clearInterval(timer);
    timer = null;
    updatePlayer();
  }

  player.addEventListener('click', () => {
    if (timer !== null) return pause();
    timer = setInterval(() => {
      if (!document.hidden && !viewer.open) select(current + 1);
    }, 6500);
    updatePlayer();
  });

  function move(step) {
    pause();
    select(current + step);
  }

  section.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => move(Number(button.dataset.step)));
  });
  section.addEventListener('keydown', event => {
    if (viewer.open || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });

  let startX = null;
  let swiped = false;
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    startX = event.clientX;
    swiped = false;
    event.target.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointercancel', () => { startX = null; });
  stage.addEventListener('pointerup', event => {
    if (!event.isPrimary || startX === null) return;
    const delta = event.clientX - startX;
    startX = null;
    if (Math.abs(delta) > 35) {
      swiped = true;
      move(delta < 0 ? 1 : -1);
      setTimeout(() => { swiped = false; }, 250);
    }
  });

  function refreshLanguage() {
    language = document.documentElement.lang;
    cards.forEach(({dot, sheet}, index) => {
      const record = records[index];
      const label = record[language].title + ' · ' + record.issuer;
      sheet.setAttribute('aria-label', label);
      dot.setAttribute('aria-label', label);
      dot.title = label;
    });
    updatePlayer();
    select(current);
  }

  new ResizeObserver(layout).observe(stage);
  new MutationObserver(refreshLanguage).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });
  refreshLanguage();
})();
