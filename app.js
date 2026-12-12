(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const data = window.UI_EFFECTS_DATA;
  if (!data || !Array.isArray(data.effects) || !data.effects.length || !Array.isArray(data.categories)) {
    $('fatal-error').hidden = false;
    $('fatal-error').textContent = '图鉴数据加载失败。请确认 catalog-data.js 与网页位于同一目录，或运行 npm run build 重新生成。';
    $('effect-title').textContent = '无法加载图鉴';
    return;
  }
  const { effects, categories } = data;
  $('footer-count').textContent = effects.length;
  const byId = new Map(effects.map(effect => [effect.id, effect]));
  const categoryNames = new Map(categories.map(category => [category.id, category.name]));
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('.search-box kbd').textContent = '⌘ K';
  let selected;
  let imageIndex = 0;
  let codeIndex = 0;
  let notificationTimer;

  function notify(message) {
    clearTimeout(notificationTimer);
    $('notification').textContent = message;
    $('notification').hidden = false;
    notificationTimer = setTimeout(() => { $('notification').hidden = true; }, 5000);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  for (const category of categories) {
    const option = element('option', '', category.name);
    option.value = category.id;
    $('category').append(option);
  }

  function renderIndex() {
    const query = $('search').value.trim().toLocaleLowerCase();
    const terms = query.split(/\s+/).filter(Boolean);
    const categoryId = $('category').value;
    const filtered = effects.filter(effect => {
      const searchable = [effect.name, effect.english, effect.description, effect.technology,
        effect.usage, categoryNames.get(effect.categoryId), effect.number, String(effect.number).padStart(2, '0')].join(' ').toLocaleLowerCase();
      return (!categoryId || effect.categoryId === categoryId) && terms.every(term => searchable.includes(term));
    });
    const fragment = document.createDocumentFragment();
    for (const category of categories) {
      const items = filtered.filter(effect => effect.categoryId === category.id);
      if (!items.length) continue;
      fragment.append(element('h2', 'catalog-group-label', category.name));
      for (const effect of items) {
        const link = element('a', 'catalog-item');
        link.href = `#${effect.id}`;
        link.dataset.effectId = effect.id;
        if (selected?.id === effect.id) link.setAttribute('aria-current', 'page');
        link.append(element('span', 'catalog-number', String(effect.number).padStart(2, '0')));
        const label = element('span', 'catalog-label');
        label.append(element('span', 'catalog-name', effect.name), element('span', 'catalog-english', effect.english));
        link.append(label);
        fragment.append(link);
      }
    }
    $('catalog').replaceChildren(fragment);
    $('result-count').textContent = `${filtered.length} / ${effects.length}`;
    $('empty-results').hidden = filtered.length !== 0;
  }

  function syncImage() {
    const image = selected.images[imageIndex];
    $('featured-image').src = image.src;
    $('featured-image').alt = image.alt;
    $('image-caption').textContent = image.alt;
    $('image-position').textContent = `${String(imageIndex + 1).padStart(2, '0')} / ${String(selected.images.length).padStart(2, '0')}`;
    for (const [index, button] of [...$('thumbnails').children].entries()) {
      button.setAttribute('aria-pressed', String(index === imageIndex));
    }
    if ($('image-dialog').open) {
      $('dialog-image').src = image.src;
      $('dialog-image').alt = image.alt;
      $('dialog-caption').textContent = image.alt;
      $('dialog-position').textContent = `参考图片 ${imageIndex + 1} / ${selected.images.length}`;
      $('previous-image').disabled = imageIndex === 0;
      $('next-image').disabled = imageIndex === selected.images.length - 1;
    }
  }

  function changeImage(index) {
    if (index < 0 || index >= selected.images.length) return;
    imageIndex = index;
    syncImage();
  }

  function renderCode() {
    const snippet = selected.codes[codeIndex];
    $('code-text').textContent = snippet.code;
    $('code-text').className = `language-${snippet.language}`;
    for (const [index, tab] of [...$('code-tabs').children].entries()) {
      tab.setAttribute('aria-selected', String(index === codeIndex));
      tab.tabIndex = index === codeIndex ? 0 : -1;
    }
    $('code-content').setAttribute('aria-labelledby', `code-tab-${codeIndex}`);
    $('code-content').scrollTop = 0;
    $('code-content').scrollLeft = 0;
  }

  function setPagination(id, effect) {
    const link = $(id);
    if (effect) {
      link.href = `#${effect.id}`;
      link.dataset.effectId = effect.id;
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
    } else {
      link.removeAttribute('href');
      delete link.dataset.effectId;
      link.setAttribute('aria-disabled', 'true');
      link.tabIndex = -1;
    }
    link.querySelector('strong').textContent = effect?.name || '已到达边界';
  }

  function renderEffect(effect, focusHeading = false) {
    if ($('image-dialog').open) $('image-dialog').close();
    selected = effect;
    imageIndex = 0;
    codeIndex = 0;
    document.title = `${effect.name} · UI Atlas`;
    $('effect-title').textContent = effect.name;
    $('effect-english').textContent = effect.english;
    $('effect-number').textContent = String(effect.number).padStart(2, '0');
    $('position').textContent = `${String(effect.number).padStart(2, '0')} / ${effects.length}`;
    $('breadcrumb').textContent = '效果图鉴';
    $('effect-category').textContent = categoryNames.get(effect.categoryId);
    $('effect-languages').textContent = [...new Set(effect.codes.map(code => code.language.toUpperCase()))].join(' / ');
    $('image-count').textContent = `${effect.images.length} 张参考图`;
    $('image-disclaimer').textContent = effect.images[0].src.startsWith('UI设计效果术语手册_示意图/')
      ? '此图为本项目制作的代码示例截图，部分交互或动态效果展示的是静态状态。'
      : '图片为原网页的搜索缩略图，仅作视觉参考，并非代码实测截图。版权归原作者，再利用前请核实授权。';
    for (const field of ['description', 'analysis', 'technology', 'usage', 'caution']) {
      $(field).textContent = effect[field];
    }
    const thumbnails = effect.images.map((image, index) => {
      const button = element('button', 'thumbnail');
      button.type = 'button';
      button.setAttribute('aria-label', `参考图 ${index + 1}：${image.alt}`);
      button.dataset.imageIndex = String(index);
      const img = element('img');
      img.src = image.src;
      img.alt = '';
      img.loading = 'lazy';
      button.append(img);
      return button;
    });
    $('thumbnails').replaceChildren(...thumbnails);
    const tabs = effect.codes.map((snippet, index) => {
      const tab = element('button', 'code-tab', `${snippet.language.toUpperCase()}${effect.codes.filter(code => code.language === snippet.language).length > 1 ? ` · ${index + 1}` : ''}`);
      tab.id = `code-tab-${index}`;
      tab.type = 'button';
      tab.role = 'tab';
      tab.dataset.codeIndex = String(index);
      tab.setAttribute('aria-controls', 'code-content');
      return tab;
    });
    $('code-tabs').replaceChildren(...tabs);
    $('code-count').textContent = `${effect.codes.length} 个代码示例`;
    $('ai-keyword').textContent = effect.english;
    $('ai-prompt').textContent = `设计一个适用于${effect.usage}的界面，采用 ${effect.english}（${effect.name}）效果。使用深色半透明材质、克制的蓝紫色环境光与清晰的层级。核心实现可参考 ${effect.technology}。包含默认、悬停、聚焦、禁用和移动端状态，保持文字对比度，支持键盘操作与 prefers-reduced-motion。请提供语义化 HTML、CSS 和必要的 JavaScript 完整示例，并说明浏览器兼容性与性能注意事项。`;
    setPagination('previous-effect', effects[effect.number - 2]);
    setPagination('next-effect', effects[effect.number]);
    syncImage();
    renderCode();
    const scrollPosition = $('catalog').scrollTop;
    renderIndex();
    $('catalog').scrollTop = scrollPosition;
    const activeLink = $('catalog').querySelector('[aria-current="page"]');
    if (activeLink) {
      const top = activeLink.offsetTop;
      const bottom = top + activeLink.offsetHeight;
      if (top < $('catalog').scrollTop) $('catalog').scrollTop = top;
      else if (bottom > $('catalog').scrollTop + $('catalog').clientHeight) {
        $('catalog').scrollTop = bottom - $('catalog').clientHeight;
      }
    }
    if (focusHeading) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      $('effect-title').focus({ preventScroll: true });
    }
  }

  function setMenu(open) {
    document.querySelector('.desktop').classList.toggle('menu-open', open);
    $('menu-button').setAttribute('aria-expanded', String(open));
    $('menu-button').setAttribute('aria-label', open ? '收起效果索引' : '展开效果索引');
  }

  function navigate(id) {
    if (!byId.has(id)) return;
    if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    renderEffect(byId.get(id), true);
    setMenu(false);
  }

  function readLocation(focus = false) {
    const id = location.hash.slice(1);
    if (byId.has(id)) {
      renderEffect(byId.get(id), focus);
    } else {
      renderEffect(byId.get('effect-012'), focus);
      if (id) notify('未找到该效果链接，已显示亚克力材质条目。请从索引重新选择。');
      history.replaceState(null, '', '#effect-012');
    }
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-effect-id]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.dataset.effectId);
  });
  document.querySelector('.brand').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate('effect-012');
  });
  document.querySelector('.section-nav').addEventListener('click', event => {
    const link = event.target.closest('a[data-section]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    $(link.dataset.section).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
  document.querySelector('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    $('main').focus();
    $('main').scrollIntoView();
  });
  $('search').addEventListener('input', renderIndex);
  $('category').addEventListener('change', renderIndex);
  $('reset-search').addEventListener('click', () => {
    $('search').value = '';
    $('category').value = '';
    renderIndex();
    $('search').focus();
  });
  $('menu-button').addEventListener('click', () => setMenu($('menu-button').getAttribute('aria-expanded') !== 'true'));
  $('thumbnails').addEventListener('click', event => {
    const button = event.target.closest('button[data-image-index]');
    if (button) changeImage(Number(button.dataset.imageIndex));
  });
  $('code-tabs').addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) return;
    codeIndex = Number(tab.dataset.codeIndex);
    renderCode();
  });
  $('code-tabs').addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const count = selected.codes.length;
    if (event.key === 'Home') codeIndex = 0;
    else if (event.key === 'End') codeIndex = count - 1;
    else codeIndex = (codeIndex + (event.key === 'ArrowRight' ? 1 : -1) + count) % count;
    renderCode();
    $(`code-tab-${codeIndex}`).focus();
  });
  $('open-preview').addEventListener('click', () => {
    $('image-dialog').showModal();
    syncImage();
  });
  $('close-preview').addEventListener('click', () => $('image-dialog').close());
  $('previous-image').addEventListener('click', () => changeImage(imageIndex - 1));
  $('next-image').addEventListener('click', () => changeImage(imageIndex + 1));
  $('image-dialog').addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      $('image-dialog').close();
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changeImage(imageIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  $('image-dialog').addEventListener('click', event => {
    const rect = $('image-dialog').getBoundingClientRect();
    if (event.target === $('image-dialog') &&
        (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) {
      $('image-dialog').close();
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !$('image-dialog').open) {
      event.preventDefault();
      if (matchMedia('(max-width: 760px)').matches) setMenu(true);
      $('search').focus();
      $('search').select();
    }
    if (event.key === 'Escape' && !$('image-dialog').open && $('menu-button').getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      $('menu-button').focus();
    }
  });
  async function copy(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('当前浏览器不支持剪贴板写入');
      await navigator.clipboard.writeText(text);
      notify('已复制到剪贴板');
    } catch (error) {
      console.error('Clipboard copy failed:', error);
      notify('无法访问剪贴板，请选中文字后手动复制。');
    }
  }
  $('copy-code').addEventListener('click', () => copy(selected.codes[codeIndex].code));
  $('copy-prompt').addEventListener('click', () => copy($('ai-prompt').textContent));
  document.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) notify('参考图片加载失败，请确认图片目录完整并与网页保持相对位置。');
  }, true);
  window.addEventListener('popstate', () => readLocation(true));
  window.addEventListener('hashchange', () => {
    if (location.hash !== `#${selected.id}`) readLocation(true);
  });
  readLocation();
})();
