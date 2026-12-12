const translations = document.querySelectorAll('[data-zh]');
for (const element of translations) element.dataset.en = element.textContent;
const languageButton = document.querySelector('#language');
const list = document.querySelector('#papers-list');
const categoryButtons = document.querySelectorAll('[data-filter]');
let english = new URLSearchParams(location.search).get('lang') !== 'zh';
let category = 'selected';

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function publicationRow(paper) {
  const row = document.createElement('article');
  const year = element('span', paper.year ?? '—');
  year.className = 'year';
  const body = document.createElement('div');
  const heading = document.createElement('h3');
  heading.lang = paper.teaching ? 'zh-CN' : 'en';
  if (paper.doi) {
    const link = element('a', paper.title + ' ↗');
    link.href = 'https://doi.org/' + paper.doi;
    heading.append(link);
  } else {
    heading.textContent = paper.title;
  }
  body.append(heading);
  if (paper.authors) {
    const authors = document.createElement('p');
    for (const part of paper.authors.split(/(B K Zhang)/)) {
      authors.append(part === 'B K Zhang' ? element('strong', part) : part);
    }
    body.append(authors);
  }
  const labels = {accepted: english ? 'Accepted' : '已接收', submitted: english ? 'Submitted' : '已投稿'};
  body.append(element('p', [paper.journal, labels[paper.status]].filter(Boolean).join(' · ')));
  if (paper.pdf) {
    const pdf = element('a', 'PDF');
    pdf.href = paper.pdf;
    body.append(pdf);
  }
  row.append(year, body);
  return row;
}

function render() {
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  for (const node of translations) node.textContent = english ? node.dataset.en : node.dataset.zh;
  languageButton.textContent = english ? '中文' : 'English';
  languageButton.lang = english ? 'zh-CN' : 'en';
  document.querySelector('#filters').setAttribute('aria-label', english ? 'Publication categories' : '论文类别');
  document.querySelector('.legend').hidden = category === 'teaching';
  for (const button of categoryButtons) button.setAttribute('aria-pressed', String(category === button.dataset.filter));
  const visible = publications.filter(paper => {
    if (category === 'selected') return paper.selected;
    return category === 'teaching' ? paper.teaching : !paper.teaching;
  });
  list.replaceChildren(...visible.map(publicationRow));
}

languageButton.addEventListener('click', () => {
  english = !english;
  render();
});
for (const button of categoryButtons) button.addEventListener('click', () => {
  category = button.dataset.filter;
  render();
});
render();

// Decorative streamlines, drawn in fixed design coordinates.
function drawFlow() {
  const canvas = document.querySelector('#flow');
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(canvas.width / 480, canvas.height / 320);
  const colors = ['#8ab9a1', '#bdd5ad', '#69a698', '#d6b483'];
  for (let band = -80; band < 120; band++) {
    ctx.beginPath();
    for (let x = -260; x <= 740; x += 3) {
      const y = band * 4.1;
      const dx = x - 276, dy = y - 152;
      const angle = 3.15 * Math.exp(-(dx * dx + dy * dy) / 15800);
      const px = 276 + dx * Math.cos(angle) - dy * Math.sin(angle);
      const py = 152 + dx * Math.sin(angle) + dy * Math.cos(angle);
      const cy = py + 14 * Math.sin(px / 78 + band / 22);
      if (x === -260) ctx.moveTo(px, cy);
      else ctx.lineTo(px, cy);
    }
    ctx.strokeStyle = colors[Math.abs(Math.floor(band / 11)) % colors.length];
    ctx.lineWidth = band % 13 === 0 ? 1.65 : 0.75;
    ctx.stroke();
  }
}
drawFlow();
window.addEventListener('resize', drawFlow);
