// ✅ Vista enfocada: ficha de producto o banner principal
export function updateViewVistaDetallada({ refs, state, dispatch }) {
    const { imagenes, actual } = state;
    if (!refs.imagen || !imagenes.length) return;
  
    const img = imagenes[actual];
    refs.imagen.src = img.url;
    refs.imagen.alt = img.alt;
    refs.titulo.textContent = img.titulo;
    refs.descripcion.textContent = img.descripcion || '';
    refs.link.href = img.link;
    refs.link.textContent = 'Ver más';
  
    dispatch('imagen-cambiada', { actual, imagen: img });
  }
  
  // ✅ Carrusel autónomo con radios y navegación interna
  export function updateViewCarruselInteractivo({ shadowRoot, state, dispatch }) {
    const { imagenes, actual } = state;
    const slidesContainer = shadowRoot.querySelector('.slides');
    const navContainer = shadowRoot.querySelector('.nav');
  
    if (!slidesContainer || !navContainer || imagenes.length === 0) return;
  
    slidesContainer.innerHTML = '';
    navContainer.innerHTML = '';
  
    imagenes.forEach((img, index) => {
      // Slide
      const slide = document.createElement('div');
      slide.className = 'slide';
      slide.style.backgroundImage = `url(${img.url})`;
      slide.style.backgroundSize = 'cover';
      slide.style.backgroundPosition = 'center';
      slide.style.display = index === actual ? 'block' : 'none'; // visibilidad por índice
      slidesContainer.appendChild(slide);
    });
  
    imagenes.forEach((img, index) => {
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `carousel-${shadowRoot.host.id || 'anon'}`;
      radio.id = `slide${index + 1}`;
      radio.checked = index === actual;
  
      radio.addEventListener('change', () => {
        if (radio.checked) {
          state.actual = index;
          updateViewCarruselInteractivo({ shadowRoot, state, dispatch }); // forzar actualización
          dispatch('imagen-cambiada', { actual: index, imagen: img });
        }
      });
  
      const label = document.createElement('label');
      label.setAttribute('for', radio.id);
      label.className = 'dot'; // para estilo visual
  
      navContainer.appendChild(radio);
      navContainer.appendChild(label);
    });
  }
  
  
  // ✅ Galería simple en slots ya definidos (estáticos)
  export function updateViewPorSlotsPredefinidos({ shadowRoot, state, dispatch }) {
    const { imagenes } = state;
    if (!imagenes.length) return;
  
    imagenes.forEach((img, i) => {
      const contenedor = shadowRoot.querySelector(`#slide-${i + 1}`);
      if (!contenedor) return;
  
      contenedor.innerHTML = '';
  
      const imagen = document.createElement('img');
      imagen.src = img.url;
      imagen.alt = img.alt || '';
      contenedor.appendChild(imagen);
    });
  
    dispatch('imagen-cambiada', { actual: 0, imagen: imagenes[0] || null });
  }
  