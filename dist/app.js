const videoPage = document.body.dataset.page === 'videos';
const entries = videoPage ? videos : questions;
const search = document.querySelector('#search');
const member = document.querySelector('#member');
const theme = document.querySelector('#theme');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/\s/g, '');

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function link([label, url]) {
  const node = element('a', label);
  node.href = url;
  return node;
}

function options(select, label, values) {
  select.add(new Option(label, ''));
  for (const value of values) select.add(new Option(value, value));
}

options(member, videoPage ? 'すべての公開区分' : 'すべての議員',
  [...new Set(entries.map(entry => videoPage ? entry.type : entry.member))]);
options(theme, videoPage ? 'すべての委員会' : 'すべてのテーマ',
  videoPage ? [...new Set(entries.map(entry => entry.committee))] : themes);
document.querySelector('#source-links').append(...sources.map(link));

function card(entry) {
  const article = element('article', '', 'card');
  if (entry.id) article.id = entry.id;
  const date = element('time', entry.date.replaceAll('-', '.'));
  date.dateTime = entry.date;
  const meta = element('p', '', 'meta');
  meta.append(date, ' ｜ ' + entry.committee + (entry.duration ? ' ｜ ' + entry.duration : ''));
  article.append(meta, element('p', [entry.member, entry.type].filter(Boolean).join(' ｜ '), 'member'), element('h3', entry.title));
  if (entry.summary) article.append(element('p', entry.summary, 'summary'));
  if (entry.themes?.length) {
    const tags = element('div', '', 'tags');
    tags.append(...entry.themes.map(index => element('span', themes[index], 'tag')));
    article.append(tags);
  }
  if (entry.note) article.append(element('p', entry.note, 'note'));
  const links = element('div', '', 'links');
  links.append(...entry.links.map(link));
  article.append(links);
  return article;
}

function render() {
  const terms = search.value.trim().split(/\s+/).map(normalize);
  const matches = entries.filter(entry => {
    const entryThemes = entry.themes?.map(index => themes[index]) || [];
    const searchable = normalize([entry.date, entry.title, entry.committee, entry.member,
      entry.summary, entry.note, entry.type, ...entryThemes].join(' '));
    return terms.every(term => searchable.includes(term)) &&
      (!member.value || member.value === (videoPage ? entry.type : entry.member)) &&
      (!theme.value || (videoPage ? theme.value === entry.committee : entryThemes.includes(theme.value)));
  });
  count.textContent = matches.length + '件';
  results.replaceChildren(...(matches.length ? matches.map(card) :
    [element('p', '条件に一致する項目がありません。検索語や絞り込み条件を変更してください。', 'empty')]));
}

function reset() {
  search.value = member.value = theme.value = '';
  render();
}

search.addEventListener('input', render);
member.addEventListener('change', render);
theme.addEventListener('change', render);
document.querySelector('#reset').addEventListener('click', reset);
document.querySelector('.spot-links a').addEventListener('click', () => {
  if (!videoPage) reset();
});
render();
if (location.hash === '#castleman') document.getElementById('castleman')?.scrollIntoView();
