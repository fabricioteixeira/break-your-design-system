(() => {
  const talk = document.getElementById('group-talk');
  const balance = document.getElementById('group-balance');
  const unmute = document.getElementById('group-unmute');
  const arrow = document.querySelector('.scroll-arrow');
  const phone = matchMedia('(max-width: 767px)');
  const tablet = matchMedia('(min-width: 768px) and (max-width: 1439px) and (pointer: coarse)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2);

  const top = (el) => Number(getComputedStyle(el).getPropertyValue('--y'));
  const talkY = top(talk);
  const balanceY = top(balance);
  const unmuteY = top(unmute);

  function update() {
    if (phone.matches) return;
    // Work in design pixels, so the numbers also hold when the page is scaled
    const k = tablet.matches ? window.innerWidth / 1440 : 1;
    const y = window.scrollY / k;
    const vh = window.innerHeight / k;

    // Fades in and slides 30px, once it is 100px below the middle of the screen
    const a = ease(clamp((y - (talkY - vh / 2 - 100)) / 100));
    talk.style.opacity = a;
    talk.style.transform = `translateX(${30 * a}px)`;

    // Fades in over 300px of scroll
    balance.style.opacity = clamp((y - (balanceY - vh + 100)) / 300);

    // Slides 98px to the left, waits 260px, slides back
    const d = y - (unmuteY - vh / 2 - 400);
    const x = Math.min(98, Math.max(0, d)) - Math.min(98, Math.max(0, d - 358));
    unmute.style.transform = `translateX(${-x}px)`;
  }

  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();

  // The arrow shows after a second and leaves for good on the first scroll
  const timer = setTimeout(() => arrow.classList.remove('is-hidden'), 1000);
  addEventListener('scroll', () => {
    clearTimeout(timer);
    arrow.classList.add('is-hidden');
  }, { passive: true, once: true });
  arrow.addEventListener('click', () => scrollBy({ top: innerHeight / 2, behavior: 'smooth' }));

  // Start the muted soccer video from here: starting it from its URL adds an "Unmute" button
  const soccer = document.querySelector('#video-soccer iframe');
  addEventListener('message', (e) => {
    if (e.origin !== 'https://player.vimeo.com' || e.source !== soccer.contentWindow) return;
    const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
    if (data.event === 'ready') soccer.contentWindow.postMessage({ method: 'play' }, e.origin);
  });
})();
