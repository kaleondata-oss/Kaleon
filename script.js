// header shadow on scroll
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // hero diagnostic panel: animate bars + counter when in view
  const panel = document.querySelector('.diag-panel');
  let panelAnimated = false;
  const kpiCounter = document.getElementById('kpiCounter');
  const panelIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !panelAnimated) {
        panelAnimated = true;
        document.querySelectorAll('.mod-bar i').forEach(bar => {
          const w = bar.getAttribute('data-w');
          requestAnimationFrame(() => { bar.style.width = w + '%'; });
        });
        let val = 0;
        const target = 68;
        const step = () => {
          val += 2;
          if (val >= target) { kpiCounter.textContent = target + '%'; return; }
          kpiCounter.textContent = val + '%';
          requestAnimationFrame(step);
        };
        setTimeout(step, 300);
      }
    });
  }, { threshold: 0.4 });
  if (panel) panelIO.observe(panel);

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (item.classList.contains('open')) a.style.maxHeight = a.scrollHeight + 'px';
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        a.style.maxHeight = null;
      } else {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  window.addEventListener('resize', () => {
    document.querySelectorAll('.faq-item.open .faq-a').forEach(a => {
      a.style.maxHeight = a.scrollHeight + 'px';
    });
  });
