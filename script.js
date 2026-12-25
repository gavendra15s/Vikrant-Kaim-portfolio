const menu = document.querySelector('#menuBtn');
const nav = document.querySelector('#topnav');
const groups = nav.querySelectorAll('.hasdrop');
const dialog = document.querySelector('dialog');
const search = dialog.querySelector('input');
const results = document.querySelector('#results');

function expand(item) {
  for (const group of groups) {
    group.classList.toggle('expanded', group === item);
    group.querySelector('button').setAttribute('aria-expanded', group === item);
  }
}
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  expand(null);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
for (const group of groups) {
  let hovered = false;
  group.querySelector('button').onclick = () => {
    expand(hovered || !group.classList.contains('expanded') ? group : null);
    hovered = false;
  };
  group.onpointerenter = e => {
    if (e.pointerType === 'mouse' && !menu.offsetWidth) {
      hovered = true;
      expand(group);
    }
  };
  group.onpointerleave = e => {
    hovered = false;
    if (e.pointerType === 'mouse' && !menu.offsetWidth && !group.matches(':has(:focus-visible)')) expand(null);
  };
}
document.addEventListener('click', e => {
  if (!e.target.closest('.topbar')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || dialog.open) return;
  const open = nav.querySelector('.expanded');
  if (open) {
    expand(null);
    open.querySelector('button').focus();
  } else if (nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.querySelector('#searchBtn').onclick = () => {
  toggleMenu(false);
  dialog.showModal();
  search.select();
};
search.oninput = () => {
  const query = search.value.trim().toLowerCase();
  results.replaceChildren();
  if (!query) return;
  for (const [url, title, text] of pages) {
    if (!(title + ' ' + text).toLowerCase().includes(query)) continue;
    const link = document.createElement('a');
    link.href = url;
    link.textContent = title;
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = 'No matching pages.';
};
dialog.querySelector('button').onclick = () => dialog.close();
dialog.querySelector('form').onsubmit = e => {
  e.preventDefault();
  results.firstElementChild?.click();
};

const currentMonthYear = document.querySelector('[data-current-month-year]');
if (currentMonthYear) {
  currentMonthYear.textContent = new Intl.DateTimeFormat(undefined, {
    month: 'long',
    year: 'numeric'
  }).format(new Date());
}

const publicationSearch = document.querySelector('#publicationSearch');
const publicationCards = [...document.querySelectorAll('.publication-card')];
const publicationFilters = [...document.querySelectorAll('.publication-filter')];
const publicationResult = document.querySelector('.publication-result');
let publicationCategory = 'all';
function filterPublications() {
  const query = publicationSearch?.value.trim().toLowerCase() || '';
  let visible = 0;
  for (const card of publicationCards) {
    const categoryMatch = publicationCategory === 'all' || card.dataset.publicationCategory === publicationCategory;
    const textMatch = !query || card.dataset.publicationText.toLowerCase().includes(query);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible += 1;
  }
  if (publicationResult) publicationResult.textContent = `${visible} ${visible === 1 ? 'result' : 'results'}`;
}
if (publicationCards.length) {
  publicationSearch?.addEventListener('input', filterPublications);
  for (const filter of publicationFilters) filter.addEventListener('click', () => {
    publicationCategory = filter.dataset.publicationFilter;
    publicationFilters.forEach(button => button.classList.toggle('active', button === filter));
    filterPublications();
  });
  filterPublications();
}
