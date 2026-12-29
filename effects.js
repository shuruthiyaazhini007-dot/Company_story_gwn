// Look and movement only. It runs each time app.js draws the story, and changes no data.
const story = document.getElementById('story');
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); e.target.querySelector('.bar')?.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: 0.1 });

new MutationObserver(() => {
  if (!story.querySelector(':scope > h2')) return;
  // put each heading and its content in its own coloured block
  let block, n = 0;
  for (const el of [...story.children]) {
    if (el.tagName === 'H2') { block = document.createElement('section'); block.className = 's' + n++; story.insertBefore(block, el); }
    block.appendChild(el);
  }
  // menu that stays on top, to jump between parts
  story.querySelector('nav.top')?.remove();
  const menu = document.createElement('nav'); menu.className = 'top';
  ['Money', 'Years', 'Problems', 'Summary'].forEach((label, i) => {
    const part = story.querySelector('section.s' + i); if (!part) return;
    part.id = 'part-' + i;
    const link = document.createElement('a'); link.href = '#part-' + i; link.textContent = label; menu.appendChild(link);
  });
  story.prepend(menu);
  // year cards become a side-sliding row
  const years = [...story.querySelectorAll('.year')];
  if (years.length) {
    const slider = document.createElement('div'); slider.className = 'slider'; slider.tabIndex = 0;
    years[0].before(slider); slider.append(...years);
    const nav = document.createElement('div'); nav.className = 'nav';
    for (const [label, name, dir] of [['←', 'Previous year', -1], ['→', 'Next year', 1]]) {
      const b = document.createElement('button'); b.textContent = label; b.setAttribute('aria-label', name);
      b.onclick = () => slider.scrollBy({ left: dir * (years[0].offsetWidth + 12) });
      nav.appendChild(b);
    }
    slider.after(nav);
  }
  story.querySelectorAll('.bar').forEach(b => { if (b.style.backgroundColor.includes('--bad')) b.classList.add('loss'); seen.observe(b.closest('.track')); });
  story.querySelectorAll('.card:not(.year)').forEach(c => { c.classList.add('anim'); seen.observe(c); });
}).observe(story, { childList: true });
