/**
 * @author lingbopro
 * 在线新闻功能
 */

const wait = (duration) =>
  new Promise((resolve) => setTimeout(resolve, duration));

function escapeJsSingleQuoted(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n');
}

function getSafeHttpUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl ?? '').trim());
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
  } catch (_) {
    // Ignore invalid URLs
  }
  return 'about:blank';
}

function getSafeCssUrl(rawUrl) {
  const safeUrl = getSafeHttpUrl(rawUrl);
  if (safeUrl === 'about:blank') {
    return '';
  }
  return encodeURI(safeUrl)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
}

var news = {
  sources: [
    {
      name: '东方网',
      description: '东方网新闻头条（使用公益 API）',
      url: 'https://tools.mgtv100.com/external/v1/toutiao/index',
      async getData() {
        try {
          const response = await fetch(this.url);
          const data = await response.json();
          if (!(data.status === 'success' && data.code === 200)) {
            return {
              status: 'error',
              message: '返回结果中未包含成功信息',
            };
          }
          const list = data.data.result.data.map((value) => {
            return {
              title: value.title,
              author: value.author_name,
              category: value.category,
              url: getSafeHttpUrl(value.url),
              image: value.thumbnail_pic_s,
            };
          });
          return {
            status: 'success',
            data: list,
          };
        } catch (error) {
          return {
            status: 'error',
            error: error,
          };
        }
      },
    },
    {
      name: '知乎每日新闻',
      description: '知乎每日新闻（使用公益 API）',
      url: 'https://v.api.aa1.cn/api/zhihu-news/index.php?aa1=xiarou',
      async getData() {
        try {
          const response = await fetch(this.url);
          const data = await response.json();
          const list = data.news.map((value) => {
            return {
              title: value.title,
              hint: value.hint,
              url: getSafeHttpUrl(value.url),
              image: value.image,
            };
          });
          return {
            status: 'success',
            data: list,
          };
        } catch (error) {
          return {
            status: 'error',
            error: error,
          };
        }
      },
    },
    {
      name: 'AlaricHolt677 News',
      description: 'AlaricHolt677 community news',
      url: 'https://alaricholt677.github.io/news/news.json',
      async getData() {
        try {
          const response = await fetch(this.url);
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const data = await response.json();
          if (!Array.isArray(data.articles)) {
            return {
              status: 'error',
              message: 'The response did not contain an articles array',
            };
          }
          return {
            status: 'success',
            data: data.articles.map((article, index) => ({
              id: article.id ?? index,
              title: article.name || article.title || 'Untitled article',
              author: 'AlaricHolt677',
              category: Array.isArray(article.tags)
                ? article.tags.join(', ')
                : '',
              image: article.imageURL || article.image || '',
              url: getSafeHttpUrl(article.url),
              content: String(article.content ?? ''),
            })),
          };
        } catch (error) {
          return {
            status: 'error',
            error: error,
          };
        }
      },
    },
  ],
  setupExecuted: false,
  selectedSource: 0,
  lastItems: [],
  isAlaricSource() {
    const current = this.sources[this.selectedSource];
    return Boolean(current && current.name === 'AlaricHolt677 News');
  },
  openAlaricArticle(index) {
    if (!this.isAlaricSource()) {
      return;
    }
    const item = this.lastItems[index];
    if (!item) {
      return;
    }
    if (typeof this.onAlaricArticleOpen === 'function') {
      this.onAlaricArticleOpen(item);
      return;
    }
    if (item.url && item.url !== 'about:blank') {
      openapp('edge');
      window.setTimeout(() => {
        apps.edge.newtab();
        apps.edge.goto(item.url);
      }, 300);
    }
  },
  setup() {
    if (this.setupExecuted) {
      return;
    }
    const sourcesListSelectInnerListHtml = this.sources
      .map((value, index) => {
        return (
          `<a class="a" onclick="closenotice(); news.setSource(${index})" ` +
          `win12_title="${value.description}">${value.name}</a>`
        );
      })
      .join('\n');
    nts['widgets.news.source'].cnt = `
                <p class="tit">切换新闻源</p>
                <list class="new">
                    ${sourcesListSelectInnerListHtml}
                </list>`;
    this.refresh();
    this.setupExecuted = true;
  },
  setSource(index) {
    this.selectedSource = index;
    this.refresh();
  },
  async refresh() {
    const contentEl = document.querySelector('#widgets>.news>.content');
    const contentNewsEl = document.querySelector(
      '#widgets>.news>.content>.news-all',
    );
    this.setFullTip(false, true, '加载中');
    contentNewsEl.innerHTML = '';
    const isAlaric = this.isAlaricSource();
    const data = await this.sources[this.selectedSource].getData();
    if (data.status !== 'success') {
      this.lastItems = [];
      this.setFullTip(
        false,
        false,
        '载入失败',
        '无法载入新闻。\n请检查你的网络设置，或更改新闻源并稍后再试。',
        '详细信息：' +
          (data.error
            ? data.error.message
            : data.message
              ? data.message
              : '未知'),
      );
      return;
    }
    const items = Array.isArray(data.data) ? [...data.data] : [];
    this.lastItems = items;
    const genCardHTML = async (item, itemIndex, classList = '') => {
      const safeBgUrl = getSafeCssUrl(item.image);
      const bgStyle = safeBgUrl
        ? ` style="background: url('${safeBgUrl}') right;"`
        : '';
      const safeUrl = escapeJsSingleQuoted(getSafeHttpUrl(item.url));
      const edgeAction =
        `openapp('edge');window.setTimeout(()=>{` +
        `apps.edge.newtab();apps.edge.goto('${safeUrl}');},300);`;
      const clickAction = isAlaric
        ? `news.openAlaricArticle(${itemIndex})`
        : edgeAction;
      const safeTitle = await this.parseToHTMLString(item.title);
      return `
<div class="card ${classList}"${bgStyle}>
    <p class="tit">${safeTitle}</p>
    <a class="a" onclick="${clickAction}">详细信息 &gt;</a>
</div>
`;
    };
    const topNews = items.shift();
    const topNewsHTML = topNews
      ? await genCardHTML(topNews, 0, 'top-news')
      : '';
    let contentNews = [''];
    for (let i = 0; i < items.length; i++) {
      const current = items[i];
      const html = await genCardHTML(
        current,
        i + 1,
        i % 2 == 0 ? 'card-left' : 'card-right',
      );
      contentNews.push(html);
      // 不等待会有严重卡顿，我也不知道为啥
      await wait(1);
    }
    let contentNewsHTML = '';
    for (let i = 0; i < contentNews.length; i += 2) {
      contentNewsHTML += `
<div class="line">${contentNews[i]}${
        i + 1 < contentNews.length ? contentNews[i + 1] : ''
      }</div>`;
      await wait(1);
    }
    contentEl.innerHTML = `
${topNewsHTML}
<div class="news-all">
${contentNewsHTML}
</div>
`;
    this.setFullTip(true);
  },
  setFullTip(hidden = true, loading = false, tit = '', desc = '', data = '') {
    let fullTipEl = document.querySelector('#widgets>.news>.full-tip');
    fullTipEl.querySelector('loading').hidden = !loading;
    fullTipEl.querySelector('.tit').innerText = tit;
    fullTipEl.querySelector('.desc').innerText = desc;
    fullTipEl.querySelector('.info').innerText = data;
    if (hidden) {
      fullTipEl.classList.add('hidden');
    } else {
      fullTipEl.classList.remove('hidden');
    }
  },
  async parseToHTMLString(str) {
    let element = document.createElement('span');
    element.innerText = str;
    return element.innerHTML;
  },
};
