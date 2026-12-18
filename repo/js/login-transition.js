/* Existing artwork, split into lightweight motion layers; no replacement media. */
(function () {
  let running = null;
  window.LoginTransition = {
    run(gate, reveal) {
      if (running) return running;
      const controls = [...gate.querySelectorAll('button, input')];
      const disabled = controls.map(control => control.disabled);
      controls.forEach(control => { control.disabled = true; });
      gate.setAttribute('aria-busy', 'true');
      running = (async () => {
        let overlay, originalArt, originalSrc;
        try {
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            reveal();
            gate.hidden = true;
            return;
          }
          const art = gate.querySelector('.cover-art');
          let rect = art?.getBoundingClientRect();
          if (art && rect && (rect.bottom < 80 || rect.top > innerHeight - 80)) {
            art.scrollIntoView({ block: 'center', behavior: 'instant' });
            rect = art.getBoundingClientRect();
          }
          overlay = document.createElement('div');
          overlay.id = 'dashboard-transition';
          overlay.setAttribute('aria-hidden', 'true');
          const x = rect ? rect.left + rect.width * .647 : innerWidth * .45;
          const y = rect ? rect.top + rect.height * .455 : innerHeight * .45;
          const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
          overlay.style.setProperty('--touch-x', x + 'px');
          overlay.style.setProperty('--touch-y', y + 'px');
          overlay.style.setProperty('--wave-size', radius * 2.2 + 'px');
          if (art && rect) {
            const layers = document.createElement('div');
            layers.className = 'dt-artwork';
            Object.assign(layers.style, { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px' });
            for (const kind of ['hand']) {
              const layer = art.cloneNode();
              layer.removeAttribute('class');
              layer.removeAttribute('id');
              layer.alt = '';
              layer.className = 'dt-' + kind;
              layers.appendChild(layer);
            }
            overlay.appendChild(layers);
            originalArt = art; originalSrc = art.src;
            art.src = 'assets/images/dashboard-transition-art.webp';
          }
          for (const kind of ['wave', 'ripple', 'ripple dt-ripple-second', 'trails', 'contact', 'scan']) {
            const effect = document.createElement('div');
            effect.className = 'dt-' + kind;
            overlay.appendChild(effect);
          }
          const particles = document.createElement('div');
          particles.className = 'dt-particles';
          for (let i = 0; i < 36; i++) {
            const particle = document.createElement('i');
            particle.style.setProperty('--angle', (i * 10) + 'deg');
            particle.style.setProperty('--distance', (95 + (i % 4) * 45) + 'px');
            particles.appendChild(particle);
          }
          overlay.appendChild(particles);
          document.body.appendChild(overlay);
          // Animation completion, not a loading timer, drives the continuous reveal.
          const finished = (element, name, limit) => new Promise(resolve => {
            let timeout;
            const done = event => {
              if (event && (event.target !== element || event.animationName !== name)) return;
              clearTimeout(timeout);
              element.removeEventListener('animationend', done);
              resolve();
            };
            element.addEventListener('animationend', done);
            timeout = setTimeout(() => done(), limit); // cleanup if animations are interrupted
          });
          const covered = finished(overlay.querySelector('.dt-wave'), 'systemWave', 3000);
          const clickSound = new Audio('assets/audio/click.mp3');
          clickSound.preload = 'auto';
          overlay.querySelector('.dt-contact').addEventListener('animationstart', () => {
            clickSound.play().catch(() => {});
          }, {once:true});
          overlay.classList.add('active');
          await covered;
          overlay.dataset.phase = 'reveal';
          reveal();
          gate.hidden = true;
          const revealed = finished(overlay, 'systemReveal', 1400);
          overlay.classList.add('leave');
          await revealed;
        } finally {
          overlay?.remove();
          if(originalArt) originalArt.src = originalSrc;
          gate.removeAttribute('aria-busy');
          controls.forEach((control, i) => { control.disabled = disabled[i]; });
        }
      })();
      running.finally(() => { running = null; });
      return running;
    }
  };
})();
