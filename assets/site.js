/* 나눔물리학 공통 스크립트: materials.js의 목록을 화면에 그립니다. 보통은 고칠 필요가 없어요. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ytId = u => {
    if (!u) return '';
    const m = String(u).match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(u) ? u : '');
  };
  const units = () => window.UNITS || [];
  const items = () => (window.MATERIALS || []).filter(m => m && !m.hidden);
  const unitOf = id => units().find(u => u.id === id);
  const kinds = m => [m.video && '영상', m.youtube && '유튜브', m.page && '애니메이션'].filter(Boolean);

  // base: 페이지 위치에서 사이트 맨 위까지의 경로 ("" 또는 "../")
  function media(m, base) {
    let h = '';
    if (m.video) h += `<video controls preload="metadata" playsinline src="${esc(base + m.video)}"${m.poster ? ` poster="${esc(base + m.poster)}"` : ''}></video>`;
    const id = ytId(m.youtube);
    if (id) h += `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(m.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
    return h;
  }
  function actions(m, base) {
    let h = '';
    if (m.page) h += `<a class="btn main" href="${esc(base + m.page)}">애니메이션 열기</a>`;
    const id = ytId(m.youtube);
    if (id) h += `<a class="btn" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">유튜브에서 보기</a>`;
    return h ? `<div class="acts">${h}</div>` : '';
  }
  function card(m, base, showUnit) {
    const u = unitOf(m.unit);
    const chips = kinds(m).map(k => `<span class="chip">${esc(k)}</span>`).join('');
    return `<article class="item">
      <div class="media">${media(m, base)}</div>
      <div class="txt">
        <p class="meta">${showUnit && u ? `<a href="${esc(base)}unit.html#${esc(u.id)}">${esc(u.name)}</a> · ` : ''}${esc(m.topic || '')}</p>
        <h3>${esc(m.title)}</h3>
        ${m.desc ? `<p class="desc">${esc(m.desc)}</p>` : ''}
        <div class="chips">${chips}</div>
        ${actions(m, base)}
      </div>
    </article>`;
  }
  window.SITE = { esc, ytId, units, items, unitOf, card, kinds };
})();
