import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { escapeHtml, nextLocale, normalizeLocale, sectionsFor, textFor } from '../assets/app.js';
import { academicWorks, awards, education, profile, projects, research, recentWork } from '../assets/data.js';

const root = new URL('../', import.meta.url);
const source = path => readFile(new URL(path, root), 'utf8');
const html = await source('index.html');
const locales = ['en', 'zh'];
const groups = { recent: recentWork, experience: research, projects, papers: academicWorks, education, awards };
const valuesOf = (text, pattern) => Array.from(text.matchAll(pattern), match => match[1]);
const hrefs = text => valuesOf(text, /\bhref=["']([^"']+)["']/g);

test('locale selection handles language regions and round trips', () => {
  for (const fallback of [undefined, null, '', 'fr']) assert.equal(normalizeLocale(fallback), 'en');
  assert.deepEqual(sectionsFor(), sectionsFor('en'));
  for (const [tag, language] of [['zh-CN', 'zh'], ['en-US', 'en']]) {
    assert.equal(normalizeLocale(tag), language);
    assert.equal(nextLocale(language), language === 'en' ? 'zh' : 'en');
    assert.equal(textFor(profile.name, tag), profile.name[language]);
  }
});

test('HTML escaping protects text and quoted attributes', () => {
  const encoded = escapeHtml(`<a title="'">&</a>`);
  assert.doesNotMatch(encoded, /[<>"']/);
  for (const entity of ['&lt;', '&gt;', '&amp;', '&quot;']) assert.ok(encoded.includes(entity));
});

test('all localized records, including nested bullets and supervisors, have both languages', () => {
  function check(value, path) {
    if (!value || typeof value !== 'object') return;
    if ('zh' in value || 'en' in value) {
      for (const lang of locales) {
        assert.equal(typeof value[lang], 'string', path + '.' + lang);
        assert.ok(value[lang].trim(), path + '.' + lang);
      }
    }
    for (const [key, child] of Object.entries(value)) check(child, path + '.' + key);
  }
  check({ profile, ...groups }, 'data');
});

test('the static fallback shows the right identity, contact links and English introduction', () => {
  assert.match(html, /<html lang="en"/);
  assert.deepEqual(profile.name, { en: 'Shizhuo Zhang', zh: '张诗卓' });
  for (const field of ['name', 'role', 'affiliation', 'location', 'bio', 'interests']) {
    assert.ok(html.includes(escapeHtml(profile[field].en)), field);
    assert.ok(html.includes('data-' + field), field);
  }
  assert.match(html, /<button[^>]*data-locale="en"[^>]*aria-pressed="true"/);
  assert.match(html, /<button[^>]*data-locale="zh"[^>]*aria-pressed="false"/);
  assert.ok(hrefs(html).includes('mailto:' + profile.email));
  assert.ok(hrefs(html).includes(profile.github));
  assert.ok(html.includes('profile-photo.jpg'));
  assert.match(html, /<button[^>]*lang="zh-CN"/);
});

test('the blue-violet page theme has a matching browser tint and a dedicated interests list', () => {
  const tint = html.match(/<meta name="theme-color" content="#([\da-f]{6})"/i)?.[1];
  assert.ok(tint);
  const [r, g, b] = tint.match(/../g).map(channel => parseInt(channel, 16));
  assert.ok(b > Math.max(r, g));
  assert.match(html, /data-keywords/);
  assert.match(profile.interests.en, /urban computing/i);
  assert.match(profile.interests.zh, /城市计算/);
  assert.ok(profile.keywords.some(word => /remote sensing/i.test(word.en) && /遥感/.test(word.zh)));
});

test('navigation, accessible labels and section placeholders have unique destinations', () => {
  const ids = valuesOf(html, /\bid="([^"]+)"/g);
  assert.equal(new Set(ids).size, ids.length);
  const internal = hrefs(html).filter(url => url.startsWith('#')).map(url => url.slice(1));
  const labels = valuesOf(html, /aria-(?:controls|labelledby)="([^"]+)"/g);
  for (const id of [...internal, ...labels]) assert.ok(ids.includes(id), id);
  const sections = ['about', 'recent-work', 'education', 'experience', 'projects', 'awards'];
  const nav = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual(hrefs(nav), sections.map(section => '#' + section));
  assert.deepEqual(valuesOf(html, /<section\b[^>]*\bid="([^"]+)"/g), sections);
  assert.ok(internal.includes('top'));
  assert.match(html, /id="recent-work"[^>]*>[\s\S]*?Recent work[\s\S]*?data-list="recent"/);
  assert.deepEqual(valuesOf(html, /data-list="([^"]+)"/g).sort(), Object.keys(groups).sort());
});

for (const lang of locales) {
  const parts = sectionsFor(lang);
  const contains = (markup, field) => assert.ok(markup.includes(escapeHtml(field[lang])), field[lang]);

  test(lang + ' renders every section and its localized entries', () => {
    assert.deepEqual(Object.keys(parts).sort(), Object.keys(groups).sort());
    for (const [name, entries] of Object.entries(groups)) {
      assert.ok(parts[name]?.trim(), name);
      assert.doesNotMatch(parts[name], /\b(?:undefined|null|NaN)\b|\[object Object\]/);
      for (const item of entries) {
        contains(parts[name], item.title);
        if (item.period && typeof item.period === 'object') contains(parts[name], item.period);
      }
    }
  });

  test(lang + ' limits the final-year project to Recent work and names its supervisor', () => {
    const fyp = recentWork.find(item => item.kind === 'project');
    assert.ok(fyp);
    assert.match(parts.recent, lang === 'en' ? /final.year project/i : /毕业设计/);
    assert.match(parts.recent, lang === 'en' ? /Xiao Li/ : /李肖/);
    contains(parts.recent, fyp.status);
    contains(parts.recent, fyp.detail);
    assert.match(fyp.detail[lang], /urban embeddings/i);
    assert.doesNotMatch(fyp.detail[lang], /\btraining\b|训练/i);
    assert.doesNotMatch(parts.recent, /<img\b/);
    assert.deepEqual(hrefs(parts.recent), ['https://www.geo-gift-lab.com/people']);
    const elsewhere = [html, JSON.stringify(profile), ...Object.values({ ...parts, recent: '' })];
    for (const other of elsewhere) {
      assert.doesNotMatch(other, /final.year project|毕业设计|Xiao Li|李肖|geo-gift-lab/i);
      assert.ok(!other.includes(escapeHtml(fyp.title[lang])));
    }
  });

  test(lang + ' limits the anonymous October submission to cycle, review service and status', () => {
    const submission = recentWork.find(item => item.kind === 'submission');
    assert.deepEqual(Object.keys(submission).sort(), ['kind', 'period', 'status', 'title']);
    assert.match(submission.title[lang], /^(?:ACL\s*(?:Rolling Review|滚动评审)\s*[(（]ARR[)）]|ARR)$/i);
    const entries = parts.recent.match(/<article\b[^>]*>[\s\S]*?<\/article>/g);
    assert.equal(entries.length, 2);
    const arr = entries.find(entry => /\bARR\b/.test(entry));
    assert.ok(arr);
    assert.match(arr, /datetime="2026-10"/);
    assert.match(arr, lang === 'en' ? /Oct(?:ober)? 2026/ : /2026\s*年\s*10\s*月/);
    assert.match(arr, lang === 'en' ? /\bSubmitted\b/ : /已投稿/);
    assert.doesNotMatch(arr, /<a\b|<img\b|accepted|published|录用|已发表|under review|在审/i);
    const text = arr.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    assert.equal(text, [submission.period, submission.title, submission.status].map(f => f[lang]).join(' '));
    assert.doesNotMatch(Object.values({ ...parts, recent: '' }).join(' '), /\bARR\b/);
  });

  test(lang + ' keeps the PKU manuscript with its research role and omits the computing assistantship', () => {
    assert.doesNotMatch(parts.recent, /power grid|电网|北京大学|Peking University|在投|Manuscript submitted/i);
    const entries = parts.experience.match(/<article\b[^>]*>[\s\S]*?<\/article>/g);
    assert.equal(entries.length, 2);
    const pku = entries.find(entry => /Peking University|北京大学/.test(entry));
    assert.ok(pku);
    assert.match(pku, lang === 'en' ? /power grid/i : /电网/);
    assert.match(pku, lang === 'en' ? /Manuscript submitted/i : /在投/);
    assert.doesNotMatch(pku, /co[- ]?author|共同作者/i);
    const all = Object.values(parts).join(' ');
    assert.equal((all.match(/在投|Manuscript submitted/gi) ?? []).length, 1);
    assert.doesNotMatch(all, /Department of Computing|计算学系|polyu-comp-logo/i);
    assert.doesNotMatch(Object.values({ ...parts, experience: '' }).join(' '), /Smart Cities Lab|智慧城市实验室|张浩然|Haoran Zhang/);
  });

  test(lang + ' shows the correct supervisors and research experience', () => {
    const links = hrefs(parts.experience);
    for (const [name, url] of [
      [{ en: 'Haoran Zhang', zh: '张浩然' }, 'https://scholar.google.com/citations?user=gTKerhsAAAAJ'],
      [{ en: 'Yujuan Ding', zh: '丁玉娟' }, 'https://joanding.github.io/']
    ]) {
      contains(parts.experience, name);
      assert.ok(links.includes(url), url);
    }
    for (const role of research) {
      contains(parts.experience, role.organization);
      for (const bullet of role.cardBullets ?? [role.summary]) contains(parts.experience, bullet);
    }
  });

  test(lang + ' preserves the demo and source links for the Wuhan University project', () => {
    const links = hrefs(parts.projects);
    assert.ok(links.includes('https://claire0712.github.io/Service-Learning/'));
    assert.ok(links.includes('https://github.com/Claire0712/Service-Learning'));
    assert.match(parts.projects, lang === 'en' ? /Wuhan University/ : /武汉大学/);
  });

  test(lang + ' includes all six current assignments and the three earlier papers', () => {
    const links = hrefs(parts.papers).map(url => decodeURI(url));
    assert.equal(academicWorks.length, 9);
    assert.deepEqual(valuesOf(parts.papers, /<article class="paper" id="([^"]+)"/g), academicWorks.map(paper => paper.id));
    assert.equal(new Set(academicWorks.map(paper => paper.id)).size, academicWorks.length);
    for (const [course, count] of Object.entries({LSGI3212: 1, LSGI3213: 1, LSGI3245: 1, LSGI2802: 3, LSGI2801: 2})) {
      assert.equal(academicWorks.filter(item => item.course === course).length, count, course);
    }
    for (const paper of academicWorks) {
      contains(parts.papers, paper.abstract);
      assert.ok(links.includes(paper.pdf), paper.pdf);
      if (paper.code) assert.ok(links.includes(paper.code), paper.code);
      if (paper.website) assert.ok(links.includes(paper.website), paper.website);
      if (paper.course) assert.ok(parts.papers.includes(paper.course));
      if (paper.type) contains(parts.papers, paper.type);
    }
    assert.equal(new Set(links.filter(url => url.endsWith('.pdf'))).size, 9);
    assert.ok(!links.includes('https://github.com/Claire0712/LSGI2802'));
    assert.ok(links.includes('./LSGI2802_Assignment1/assign1.pdf'));
  });

  test(lang + ' links the complete LSGI3245 group report, repository and member code index', () => {
    const entry = parts.papers.match(/<article class="paper" id="lsgi3245">[\s\S]*?<\/article>/)[0];
    assert.match(entry, lang === 'en' ? /Group project/ : /小组项目/);
    assert.doesNotMatch(entry, /Individual report|个人报告|lsgi3245-facilities\.pdf/);
    assert.deepEqual(hrefs(entry), [
      './assets/coursework/lsgi3245-group-1.pdf',
      'https://github.com/Claire0712/LSGI3245',
      'https://github.com/Claire0712/LSGI3245/blob/main/Group_Project/MEMBER_DELIVERABLES.md'
    ]);
  });

  test(lang + ' credits the PKU summer school and its supervisor on the course paper alone', () => {
    const entries = parts.papers.match(/<article\b[^>]*>[\s\S]*?<\/article>/g);
    const paper = entries.find(entry => entry.includes('PKUcourse/'));
    assert.ok(paper);
    assert.match(paper, lang === 'en' ? /Peking University Summer School/ : /北京大学暑期学校/);
    assert.match(paper, lang === 'en' ? /Xuezheng Qin/ : /秦雪征/);
    assert.match(paper, lang === 'en' ? /Outpatient Utilization/ : /门诊服务利用/);
    assert.ok(hrefs(paper).includes('https://econ.pku.edu.cn/szdw/zzjs/ybjs/sjjxx/327504.htm'));
    for (const other of [parts.experience, ...entries.filter(entry => entry !== paper)]) {
      assert.doesNotMatch(other, /Xuezheng Qin|秦雪征/);
    }
  });

  test(lang + ' pairs each multi-image paper with two accessible gallery controls', () => {
    const galleries = academicWorks.filter(paper => paper.previews?.length > 1);
    const figures = academicWorks.flatMap(paper => paper.previews ?? [paper.preview]);
    assert.deepEqual(valuesOf(parts.papers, /<img\b[^>]*\bsrc="([^"]+)"/g), figures);
    const controls = valuesOf(parts.papers, /aria-controls="([^"]+)"/g);
    assert.equal(new Set(controls).size, galleries.length);
    for (const id of new Set(controls)) {
      assert.equal(controls.filter(target => target === id).length, 2);
      assert.ok(parts.papers.includes('id="' + id + '"'));
    }
    assert.match(parts.papers, lang === 'en' ? /Previous figure/ : /上一张图/);
    assert.match(parts.papers, lang === 'en' ? /Next figure/ : /下一张图/);
  });

  test(lang + ' retains PolyU, the minor, expected graduation year and math distinctions', () => {
    contains(parts.education, education[0].school);
    contains(parts.education, education[0].summary);
    assert.match(parts.education, /2028/);
    assert.match(parts.awards, /AIME/);
    assert.match(parts.awards, /(?:American Mathematics Competition|AMC) 12/);
    assert.match(parts.awards, lang === 'en' ? /Girls’ Mathematical Olympiad/ : /女子数学奥林匹克/);
    assert.match(parts.awards, lang === 'en' ? /Guizhou/ : /贵州/);
  });
}

test('unpublished work uses only the public topic and anonymous submission details', () => {
  const project = recentWork.find(item => item.kind === 'project');
  assert.deepEqual(Object.keys(project).sort(), ['detail', 'kind', 'status', 'supervisor', 'title']);
  assert.deepEqual(project.title, { zh: '多模态视角下的城市空间', en: 'A multimodal view of urban space' });
  assert.deepEqual(research[0].manuscript, { status: { zh: '在投', en: 'Manuscript submitted' } });
  for (const lang of locales) {
    const { recent, experience } = sectionsFor(lang);
    assert.doesNotMatch(recent + experience, /\d{5,}|submission\s*(id|#)|稿件编号/i);
  }
});

test('page links and assets resolve locally, including nested CSS paths and imported content', async () => {
  const refs = new Set();
  function add(ref, base) {
    if (ref.startsWith('#') || /^(mailto:|https:|data:)/.test(ref)) return;
    const url = new URL(ref, base);
    assert.ok(url.href.startsWith(root.href), ref);
    url.search = url.hash = '';
    refs.add(url.href);
  }
  const page = [html, ...locales.flatMap(lang => Object.values(sectionsFor(lang)))].join('\n');
  for (const ref of valuesOf(page, /\b(?:src|href)=["']([^"']+)["']/g)) add(ref, root);
  for (const ref of valuesOf(await source('assets/styles.css'), /url\(\s*["']?([^"')\s]+)/g)) {
    add(ref, new URL('assets/styles.css', root));
  }
  for (const ref of valuesOf(await source('assets/app.js'), /\bfrom\s+['"]([^'"]+)['"]/g)) {
    add(ref, new URL('assets/app.js', root));
  }
  for (const href of refs) {
    const info = await stat(new URL(href));
    assert.ok(info.isFile() && info.size > 0, href);
  }
});
