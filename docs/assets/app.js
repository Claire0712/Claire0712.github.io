import { academicWorks, awards, education, profile, projects, research, recentWork } from './data.js?v=20261213-11';

const copy = {
  en: {
    about: 'About', intro: 'About me', recent: 'Recent work', interests: 'Interests', experience: 'Experience', researchExperience: 'Research experience',
    projects: 'Projects', projectsHeading: 'Projects and coursework', education: 'Education',
    awards: 'Awards', awardsHeading: 'Awards and honors', papers: 'Course papers and reports',
    top: 'Back to top ↑', skip: 'Skip to content', nav: 'Main navigation', language: 'Language', advised: 'Supervised by',
    website: 'Project website', code: 'Code', codeIndex: 'Code index', pdf: 'View PDF', abstract: 'Abstract',
    supervisor: 'Supervisor', previous: 'Previous figure', next: 'Next figure', figure: 'Figure',
    title: 'Shizhuo Zhang | Urban Computing'
  },
  zh: {
    about: '简介', intro: '个人简介', recent: '近期工作', interests: '研究兴趣', experience: '科研经历', researchExperience: '科研经历',
    projects: '项目', projectsHeading: '项目与课程作业', education: '教育背景',
    awards: '荣誉', awardsHeading: '获奖与荣誉', papers: '课程作业与报告',
    top: '回到顶部 ↑', skip: '跳到正文', nav: '主导航', language: '语言', advised: '指导老师',
    website: '项目网页', code: '源代码', codeIndex: '代码索引', pdf: '查看 PDF', abstract: '摘要',
    supervisor: '导师', previous: '上一张图', next: '下一张图', figure: '图',
    title: '张诗卓｜城市计算'
  }
};

export const normalizeLocale = value => value?.startsWith('zh') ? 'zh' : 'en';
export const nextLocale = locale => locale === 'zh' ? 'en' : 'zh';
export const textFor = (record, locale) => record[normalizeLocale(locale)];
export const escapeHtml = value => String(value).replace(/[&<>'"]/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[c]);

const link = (href, label) => {
  if (!href || !/^(?:https:\/\/|\.\/)/.test(href)) return '';
  return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}<span aria-hidden="true">↗</span></a>`;
};

export function sectionsFor(locale) {
  const strings = copy[normalizeLocale(locale)];
  const t = field => escapeHtml(textFor(field, locale));
  function recentItem(item) {
    if (item.kind === 'submission') {
      return `<article class="submission">
        <time datetime="2026-10">${t(item.period)}</time>
        <div class="submission-info">
          <h3>${t(item.title)}</h3>
          <span class="badge">${t(item.status)}</span>
        </div>
      </article>`;
    }
    return `
      <article class="study">
        <p class="project-type">${t(item.status)}</p>
        <div>
          <h3>${t(item.title)}</h3>
          <p class="description">${t(item.detail)}</p>
          <p class="supervisor">${strings.advised} ${link(item.supervisor.url, textFor(item.supervisor.name, locale))}</p>
        </div>
      </article>`;
  }

  function entry(item) {
    const supervisor = item.supervisor
      ? `<p class="supervisor">${strings.supervisor} ${link(item.supervisor.url, textFor(item.supervisor.name, locale))}</p>` : '';
    const manuscript = item.manuscript
      ? `<p class="manuscript"><span class="badge">${t(item.manuscript.status)}</span></p>` : '';
    const resources = item.website
      ? `<div class="links">${link(item.website, strings.website)}${link(item.code, strings.code)}</div>` : '';
    const body = item.cardBullets ? item.cardBullets.map(t).join(locale === 'zh' ? '' : ' ') : t(item.summary);
    return `
      <article class="entry">
        <div class="emblem">
          <img class="institution-logo" width="140" height="68" loading="lazy" src="${escapeHtml(item.logo)}" alt="">
        </div>
        <div class="entry-text">
          <div class="entry-head">
            <h3>${t(item.school || item.title)}</h3>
            <p class="period">${t(item.period)}</p>
          </div>
          <p class="institute">${t(item.school ? item.title : item.organization)}</p>
          ${supervisor}
          <p class="description">${item.school ? t(item.organization) + ' · ' : ''}${body}</p>
          ${manuscript}
          ${resources}
        </div>
      </article>`;
  }

  function paper(item, index) {
    const images = item.previews || [item.preview];
    const title = t(item.title);
    const course = [item.course && escapeHtml(item.course), item.type && t(item.type)].filter(Boolean).join(' · ');
    const supervisor = item.supervisor
      ? `<p class="supervisor">${strings.advised} ${link(item.supervisor.url, textFor(item.supervisor.name, locale))}</p>` : '';
    const imageList = images.map((src, n) =>
      `<img src="${escapeHtml(src)}" loading="lazy" width="380" height="224" alt="${title} — ${strings.figure} ${n + 1}" draggable="false">`).join('');
    const controls = images.length > 1 ? `
      <div class="controls">
        <button type="button" data-step="-1" aria-controls="figures-${index}" aria-label="${strings.previous}">‹</button>
        <small aria-live="polite">1 / ${images.length}</small>
        <button type="button" data-step="1" aria-controls="figures-${index}" aria-label="${strings.next}">›</button>
      </div>` : '';
    return `
      <article class="paper" id="${escapeHtml(item.id)}">
        <div class="figures">
          <div class="track" id="figures-${index}">${imageList}</div>${controls}
        </div>
        <div class="paper-info">
          <p class="paper-course">${course}</p>
          <h4>${title}</h4>
          ${supervisor}
          <div class="links">
            ${link(item.pdf, strings.pdf)}
            ${link(item.website, strings.website)}
            ${link(item.code, item.codeIndex ? 'GitHub' : strings.code)}
            ${link(item.codeIndex, strings.codeIndex)}
          </div>
          <details><summary>${strings.abstract}</summary><p>${t(item.abstract)}</p></details>
        </div>
      </article>`;
  }

  return {
    recent: recentWork.map(recentItem).join(''),
    experience: research.map(entry).join(''),
    projects: projects.map(entry).join(''),
    papers: academicWorks.map(paper).join(''),
    education: education.map(entry).join(''),
    awards: awards.map(award => `
      <article class="award">
        <p class="period">${escapeHtml(award.period)}</p>
        <div><h3>${t(award.title)}</h3><p>${t(award.organization)}</p></div>
      </article>`).join('')
  };
}

function setupGallery(group) {
  const track = group.querySelector('.track');
  const count = track.children.length;
  if (count < 2) return;
  const counter = group.querySelector('small');
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  const show = index => track.scrollTo({left: ((index + count) % count) * track.clientWidth});
  track.addEventListener('scroll', () => {
    const marker = (current() + 1) + ' / ' + count;
    if (counter.textContent !== marker) counter.textContent = marker;
  }, {passive: true});
  group.querySelectorAll('[data-step]').forEach(button =>
    button.addEventListener('click', () => show(current() + Number(button.dataset.step))));
  let drag = null;
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {x: event.clientX, offset: track.scrollLeft};
    track.setPointerCapture(event.pointerId);
    track.classList.add('dragging');
  });
  track.addEventListener('pointermove', event => {
    if (drag) track.scrollLeft = drag.offset + drag.x - event.clientX;
  });
  track.addEventListener('lostpointercapture', () => {
    const index = current();
    drag = null;
    track.classList.remove('dragging');
    show(index);
  });
}

function initialize() {
  const $ = selector => document.querySelector(selector);
  const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
  const nav = $('#navigation');
  const header = $('.masthead');
  const sections = Array.from(nav.querySelectorAll('a'), a => [a, $(a.hash)]);
  const storageKey = 'homepage-language-v3';
  let locale = 'en';
  try { locale = normalizeLocale(localStorage.getItem(storageKey)); } catch { /* English when storage is disabled. */ }

  function updateHeader() {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    highlight();
  }

  function highlight() {
    const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const offset = header.offsetHeight;
    const active = atBottom
      ? sections.find(([a, el]) => a.hash === location.hash && el.getBoundingClientRect().top >= offset - 5) || sections.at(-1)
      : sections.findLast(([, el]) => el.getBoundingClientRect().top <= offset + 56) || sections[0];
    if (!active[0].hasAttribute('aria-current')) {
      nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
      active[0].setAttribute('aria-current', 'location');
    }
  }

  function render() {
    const strings = copy[locale];
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
    document.title = strings.title;
    each('[data-key]', el => { el.textContent = strings[el.dataset.key]; });
    each('[data-aria]', el => el.setAttribute('aria-label', strings[el.dataset.aria]));
    each('[data-locale]', el => el.setAttribute('aria-pressed', String(el.dataset.locale === locale)));
    for (const field of ['name','bio','interests','role','affiliation','location']) {
      each('[data-' + field + ']', el => { el.textContent = profile[field][locale]; });
    }
    $('[data-keywords]').innerHTML = profile.keywords.map(word => `<li>${escapeHtml(word[locale])}</li>`).join('');
    $('.photo').alt = profile.name[locale];
    $('.email').href = 'mailto:' + profile.email;
    $('.email span').textContent = profile.email;
    $('.github').href = profile.github;
    const content = sectionsFor(locale);
    each('[data-list]', el => { el.innerHTML = content[el.dataset.list]; });
    each('.figures', setupGallery);
    updateHeader();
  }

  render();
  each('[data-locale]', button => button.addEventListener('click', () => {
    if (button.dataset.locale === locale) return;
    const section = sections.find(([a]) => a.hasAttribute('aria-current'))?.[1];
    const anchor = [...document.querySelectorAll('.paper')].find(paper => {
      const rect = paper.getBoundingClientRect();
      return rect.top < header.offsetHeight + 64 && rect.bottom > header.offsetHeight;
    }) || section;
    const top = anchor?.getBoundingClientRect().top;
    locale = button.dataset.locale;
    try { localStorage.setItem(storageKey, locale); } catch { /* Session-only switch. */ }
    render();
    if (anchor && window.scrollY > 0) {
      const current = document.getElementById(anchor.id);
      window.scrollBy({top: current.getBoundingClientRect().top - top, behavior: 'instant'});
    }
  }));
  window.addEventListener('scroll', highlight, {passive: true});
  new ResizeObserver(updateHeader).observe(header);
  window.addEventListener('hashchange', highlight);
  const target = location.hash === '#research' ? 'recent-work' : location.hash.slice(1);
  if (target) document.getElementById(target)?.scrollIntoView({behavior: 'instant'});
}

if (typeof document !== 'undefined') initialize();
