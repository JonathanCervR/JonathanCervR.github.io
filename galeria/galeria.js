(() => {
  const photos = [
    {
      "src": "galeria/gripper-muneca.png",
      "es": "Gripper · Detalle de la pinza y la muñeca",
      "en": "Gripper and wrist detail",
      "position": "52% 75%"
    },
    {
      "src": "galeria/grippers-taller.png",
      "es": "Grippers en el taller",
      "en": "Grippers in the workshop",
      "position": "50% 23%"
    },
    {
      "src": "galeria/gripper-despiece.png",
      "es": "Gripper ASV1_350 · Vista explosionada",
      "en": "ASV1_350 gripper · Exploded view"
    },
    {
      "src": "galeria/prueba-agarre.png",
      "es": "Prueba de agarre",
      "en": "Grasp test"
    },
    {
      "src": "galeria/humanoide-simulacion.png",
      "es": "Humanoide con dos grippers · Simulación",
      "en": "Humanoid with two grippers · Simulation",
      "position": "50% 16%"
    },
    {
      "src": "galeria/torso-despiece.png",
      "es": "Torso ASV1_100 · Vista explosionada",
      "en": "ASV1_100 torso · Exploded view"
    },
    {
      "src": "galeria/cinematica-brazo.png",
      "es": "Modelo cinemático del brazo",
      "en": "Arm kinematics model",
      "position": "50% 31%"
    },
    {
      "src": "galeria/humanoide-modelo.png",
      "es": "Modelo del humanoide con grippers",
      "en": "Humanoid model with grippers",
      "position": "50% 28%"
    }
  ];
  const strip = document.querySelector('.shots');
  const slots = [...strip.querySelectorAll('.shot')];
  const viewer = document.querySelector('.viewer');
  const fullImage = viewer.querySelector('img');
  let first = 0;
  let active = 0;
  let viewerPhotos = photos;

  function wrap(index, list = photos) {
    return (index + list.length) % list.length;
  }

  function label(photo) {
    return document.documentElement.lang === 'es' ? photo.es : photo.en;
  }

  function refreshStrip() {
    slots.forEach((slot, offset) => {
      const photo = photos[wrap(first + offset)];
      const image = slot.querySelector('img');
      image.src = photo.src;
      image.alt = label(photo);
      image.style.objectPosition = photo.position || '';
    });
  }

  function showPhoto(index) {
    active = wrap(index, viewerPhotos);
    const photo = viewerPhotos[active];
    fullImage.src = photo.src;
    fullImage.alt = photo.alt || label(photo);
    viewer.setAttribute('aria-label', fullImage.alt);
  }

  slots.forEach((slot, offset) => {
    slot.addEventListener('click', () => {
      viewerPhotos = photos;
      showPhoto(first + offset);
      viewer.showModal();
    });
  });

  document.getElementById('modal-inner').addEventListener('click', event => {
    const button = event.target.closest('.project-photo');
    if (!button) return;
    const buttons = [...button.closest('.gallery').querySelectorAll('.project-photo')];
    viewerPhotos = buttons.map(item => ({
      src: item.querySelector('img').getAttribute('src'),
      alt: item.querySelector('span').textContent
    }));
    showPhoto(buttons.indexOf(button));
    viewer.showModal();
  });

  function moveStrip(delta) {
    first = wrap(first + delta);
    refreshStrip();
  }

  for (const [selector, delta] of [['.prev', -1], ['.next', 1]]) {
    strip.querySelector(selector).addEventListener('click', () => moveStrip(delta));
    viewer.querySelector(selector).addEventListener('click', () => showPhoto(active + delta));
  }
  viewer.querySelector('.exit-photo').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPhoto(active + 1);
    if (event.key === 'ArrowLeft') showPhoto(active - 1);
  });
  let startX, startY;
  strip.addEventListener('touchstart', event => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, {passive: true});
  strip.addEventListener('touchend', event => {
    const dx = startX - event.changedTouches[0].clientX;
    const dy = startY - event.changedTouches[0].clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) moveStrip(Math.sign(dx));
  }, {passive: true});
  new MutationObserver(refreshStrip).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  refreshStrip();
})();
