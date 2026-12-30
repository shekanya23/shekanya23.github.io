const filtersWrap = document.getElementById('project-filters');

if (filtersWrap) {
  const projects = document.querySelectorAll('.project');
  const tags = [...new Set([...document.querySelectorAll('.project .tag')].map(t => t.textContent.trim()))];

  const applyFilter = (selectedTag) => {
    filtersWrap.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.textContent === selectedTag);
    });

    projects.forEach(p => {
      const pTags = [...p.querySelectorAll('.tag')].map(t => t.textContent.trim());
      p.style.display = (selectedTag === 'All' || pTags.includes(selectedTag)) ? '' : 'none';
    });
  };

  if (tags.length > 1) {
    ['All', ...tags].forEach((tag, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (i === 0 ? ' active' : ' notranslate');
      if (i > 0) btn.setAttribute('translate', 'no');
      btn.textContent = tag;
      btn.onclick = () => {
        if (btn.classList.contains('active') && tag !== 'All') {
          applyFilter('All');
        } else {
          applyFilter(tag);
        }
      };
      filtersWrap.appendChild(btn);
    });
  } else {
    filtersWrap.style.display = 'none';
  }
}

document.querySelectorAll('.btn, .project-title').forEach((el) => {
  el.addEventListener('click', () => {
    if (window.goatcounter && window.goatcounter.count) {
      const label = el.textContent.trim();
      const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      window.goatcounter.count({
        path: 'click-' + (slug || 'link'),
        title: label,
        event: true,
      });
    }
  });
});
