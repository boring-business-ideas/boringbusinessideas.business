const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const logo = document.getElementById('logo');
if (logo) {
  const blink = () => {
    logo.classList.add('blink');
    setTimeout(() => logo.classList.remove('blink'), 130);
  };
  logo.addEventListener('click', blink);

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const schedule = () => {
      setTimeout(() => {
        // Nobody sees a blink in a background tab, so skip it.
        if (!document.hidden) {
          blink();
          // Now and then, a double blink.
          if (Math.random() < 0.2) setTimeout(blink, 260);
        }
        schedule();
      }, 2500 + Math.random() * 4500);
    };
    schedule();
  }
}
