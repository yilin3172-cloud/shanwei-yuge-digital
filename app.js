const items = [
  { id: 'water-river', type: 'song', title: '《水乡怨》', subtitle: '官方档案曲名示例', theme: '旧社会苦难', status: '官方档案', statusClass: 'verified', summary: '国家级项目档案列举的曲目名称。本站目前只记录题材与出处，不补写歌词或故事。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'father-net', type: 'song', title: '《自细跟父去牵罾》', subtitle: '官方档案曲名示例', theme: '旧社会苦难', status: '官方档案', statusClass: 'verified', summary: '官方档案列举的曲目名称。具体唱词、演唱者和版本边界尚待取得可靠资料。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'spinning', type: 'song', title: '《纺线歌》', subtitle: '官方档案曲名示例', theme: '劳动生产', status: '官方档案', statusClass: 'verified', summary: '档案将其列入劳动生产题材。曲目名称不等于完整歌词，后续需单独建立唱词版本。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'fishing-proverb', type: 'song', title: '《十二月渔谚歌》', subtitle: '官方档案曲名示例', theme: '劳动生产', status: '官方档案', statusClass: 'verified', summary: '档案列举的劳动生产题材曲目。当前未录入未经核对的唱词。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'bride-song', type: 'song', title: '《新娘歌》', subtitle: '官方档案曲名示例', theme: '爱情', status: '官方档案', statusClass: 'verified', summary: '官方档案将其列为爱情题材示例。当前没有经过核对、可对应本曲目的完整唱词版本或公开演出视频。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'sail-rope', type: 'song', title: '《妹是帆索兄是帆》', subtitle: '地方资料刊有选段', theme: '爱情', status: '待核', statusClass: 'pending', summary: '地方政府页面刊有一段唱词，但目前不能据此认定为整首歌，也不能把网页片段写成完整歌词。', source: '汕尾市政府 · 国家级非遗之汕尾渔歌', sourceUrl: 'https://www.shanwei.gov.cn/shanwei/swly/yswh/content/post_1104749.html' },
  { id: 'teach-aunt', type: 'song', title: '《教姑歌》', subtitle: '官方档案曲名示例', theme: '伦理道德', status: '官方档案', statusClass: 'verified', summary: '档案列举的伦理道德题材曲目。具体唱词和现代释义待核。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'raise-child', type: 'song', title: '《养子歌》', subtitle: '官方档案曲名示例', theme: '伦理道德', status: '官方档案', statusClass: 'verified', summary: '档案列举的伦理道德题材曲目。本站不根据歌名推演内容。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'persuade-world', type: 'song', title: '《劝世歌》', subtitle: '官方档案曲名示例', theme: '为人处事', status: '官方档案', statusClass: 'verified', summary: '档案列举的为人处事题材曲目。尚无可展示的完整唱词版本。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'reason-song', type: 'song', title: '《情理歌》', subtitle: '官方档案曲名示例', theme: '为人处事', status: '官方档案', statusClass: 'verified', summary: '档案列举的为人处事题材曲目。具体版本与演唱者尚待核实。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'month-song', type: 'song', title: '《月令歌》', subtitle: '官方档案曲名示例', theme: '民俗风情', status: '官方档案', statusClass: 'verified', summary: '档案列举的民俗风情题材曲目。具体节令内容需依据唱词版本解释。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'vegetable-song', type: 'song', title: '《吃菜歌》', subtitle: '官方档案曲名示例', theme: '民俗风情', status: '官方档案', statusClass: 'verified', summary: '档案列举的民俗风情题材曲目。当前只有曲名与题材线索。', source: '中国非物质文化遗产网 · 项目档案', sourceUrl: 'https://www.ihchina.cn/project_details/12795.html' },
  { id: 'bili-video', type: 'media', title: '广东印记 · 汕尾渔歌专题', subtitle: 'B站 / 背景资料', theme: '传播观察', status: '公开媒体', statusClass: 'media', summary: '用于了解项目来历、语言、曲调和生活场景。观众从片头听到的旋律仍需单独核对曲名。', source: 'B站 · 广东印记', sourceUrl: 'https://www.bilibili.com/video/BV16Z421z7aP/' },
  { id: 'huanhuan-video', type: 'media', title: '《欢欢喜喜来汕尾》演出', subtitle: '广东卫视 / 抖音发布', theme: '当代改编', status: '公开媒体', statusClass: 'media', summary: '曾佩欣演唱的当代融合演出，不能直接当作传统唱段的标准版本。可在上方演出导览播放或访问原发布页。', source: '抖音 · 广东卫视', sourceUrl: 'https://v.douyin.com/E1XUPAY7OeA/' },
  { id: 'douge-video', type: 'media', title: '《斗歌》演出', subtitle: '汕之旅国旅 / 抖音发布', theme: '对唱 / 问答', status: '公开媒体', statusClass: 'media', summary: '以问答交替展开的渔歌表演。可在上方演出导览播放，具体方言字词仍需结合原演出核对。', source: '抖音 · 汕之旅国旅', sourceUrl: 'https://v.douyin.com/wSrK5jVFufU/' },
  { id: 'xiancha-video', type: 'media', title: '《擂咸茶》演出', subtitle: '原帖题名：汕尾渔歌《咸茶歌》', theme: '咸茶 / 待客', status: '公开媒体', statusClass: 'media', summary: '提交者称《擂咸茶》，抖音发布页写《咸茶歌》；本页并列记录两个名称，不擅自确定它们是同一首歌的正式异名。', source: '抖音 · 我是安安', sourceUrl: 'https://v.douyin.com/P9SuJlI20VM/' },
  { id: 'foulao', type: 'language', title: '海陆丰福佬话', subtitle: '地方语言资料', theme: '语言关系', status: '来源描述', statusClass: 'described', summary: '地方政府人口语言资料中的分类表述。它用于说明称谓关系，不替具体录音做逐段方言判定。', source: '汕尾市政府 · 人口语言', sourceUrl: 'https://www.shanwei.gov.cn/shanwei/swsq/swfm/rkmzyy/content/post_1280967.html' },
  { id: 'ouboat', type: 'language', title: '瓯船话', subtitle: '地方语言资料', theme: '语言关系', status: '来源描述', statusClass: 'described', summary: '地方资料将瓯船话放在福佬话的关系中说明。具体唱段仍需要结合演唱版本核对。', source: '汕尾市政府 · 人口语言', sourceUrl: 'https://www.shanwei.gov.cn/shanwei/swsq/swfm/rkmzyy/content/post_1280967.html' },
  { id: 'su-shaoqin', type: 'person', title: '苏少琴', subtitle: '国家级代表性传承人', theme: '传承实践', status: '官方档案', statusClass: 'verified', summary: '官方传承人档案记录的汕尾渔歌代表性传承人。人物卡不延伸绘制未经核实的家族关系。', source: '中国非物质文化遗产网 · 苏少琴', sourceUrl: 'https://www.ihchina.cn/ccr_detail/1210.html' },
  { id: 'protection-rule', type: 'context', title: '《汕尾市汕尾渔歌保护规定》', subtitle: '地方政策', theme: '保护与数字化记录', status: '官方档案', statusClass: 'verified', summary: '政策资料提出调查记录、档案与数据库、作品经验数字化记录等要求。政策要求不等于数据库已经建成。', source: '汕尾市人民政府', sourceUrl: 'https://www.shanwei.gov.cn/shanwei/zwgk/zfgb/2022/2/content/post_1169781.html' },
  { id: 'su-yijia-practice', type: 'context', title: '苏益加：采录与校园传唱', subtitle: '汕尾日报人物报道', theme: '传承实践', status: '来源描述', statusClass: 'described', summary: '报道记载其2009年参与《汕尾渔歌集》采录，并自2014年起深入学校音乐课堂教授渔歌。', source: '汕尾日报 / 汕尾市政府转载', sourceUrl: 'https://www.shanwei.gov.cn/shanwei/zwgk/jcxx/zwdt/rdgz/content/post_1145960.html' },
  { id: 'youth-practice', type: 'context', title: '粤港澳青年渔歌实践', subtitle: '走访、公益课堂与多媒介创作', theme: '传承实践', status: '来源描述', statusClass: 'described', summary: '报道记录青年走访传承人、开展公益课堂，并制作AI动画《疍汐》、英文科普视频和纪实短片。', source: '中国新闻网 / 中国侨网转载', sourceUrl: 'https://www.chinaqw.com/hwjy/2026/09-07/411062.shtml' }
];

const typeNames = { all: '全部条目', song: '曲目线索', media: '公开媒体', language: '语言与术语', person: '人物与传承', context: '政策与传播' };
const listeningEntries = [
  {
    id: 'huanhuan', title: '欢欢喜喜来汕尾', group: '城市迎宾 · 舞台改编', status: '舞台改编',
    video: 'assets/videos/huanhuan-xi-xi-lai-shanwei-hq.mp4', poster: 'assets/posters/huanhuan.png',
    sourceUrl: 'https://v.douyin.com/E1XUPAY7OeA/', publisher: '抖音 · 广东卫视',
    version: '广东卫视发布 · 曾佩欣演唱 · 汕尾渔歌元素与流行节奏融合',
    introduction: '这段演出从迎接客人的对话切入，接着把渔歌唱段、流行节奏和巡游场景连在一起。副歌反复邀请观众来到汕尾；咸茶、本地菜、海边街和二马路等地点与食物，让“汕尾”不只是歌名里的地名，而是可以想象的日常生活。\n\n视频既有歌唱，也有对白和穿插的表演段落。这里展示的是一次面向大众传播的舞台改编，而非某一首传统渔歌的原始演唱。',
    review: '它把陌生的地方唱法转成易于记住的城市邀请，对第一次接触汕尾渔歌的观众是一个入口。但热闹的舞台也可能让人只记住景点与口号。把演唱者、渔歌来源和具体唱段接回可查的资料，才能让“听过”继续变成“想了解”。',
    facts: [['发布账号', '广东卫视'], ['演唱', '曾佩欣（原帖介绍）'], ['演出形式', '舞台融合改编'], ['视频时长', '3分02秒']]
  },
  {
    id: 'douge', title: '斗歌', group: '问答对唱 · 海上生活', status: '问答对唱',
    video: 'assets/videos/dou-ge-hq.mp4', poster: 'assets/posters/douge.png',
    sourceUrl: 'https://v.douyin.com/wSrK5jVFufU/', publisher: '抖音 · 汕之旅国旅',
    version: '汕之旅国旅发布 · 以问答交替展开的渔歌表演',
    introduction: '这段《斗歌》以“你知”发问、“我知”回应，演唱者交替接句。前段围绕桅、舵、帆等船上物件展开，中段转向鱼获与满仓，后段又出现船与舵相依、节日喜庆等画面。题目由一方抛出，另一方接住，听众可以顺着问答去认识渔民熟悉的事物。\n\n它不是把一个故事从头唱到尾，而是让知识、机敏与节奏在往返中被听见。视频未提供可核实的演唱者姓名，页面不替他们补写身份。',
    review: '短视频能让人很快感受到对唱的热闹；真正值得保留的，还有“谁提出问题、谁怎样回答”的互动方式。今后若把这段歌用于课堂或知识平台，可以让学习者先猜一猜，再听回应，并把船具词汇与生活经验连起来，而不只播放一段好听的旋律。',
    facts: [['发布账号', '汕之旅国旅'], ['演唱者', '原帖未提供'], ['演出形式', '问答对唱'], ['视频时长', '3分35秒']]
  },
  {
    id: 'xiancha', title: '擂咸茶', group: '原帖题名《咸茶歌》 · 待客', status: '合唱演出',
    video: 'assets/videos/lei-xian-cha-hq.mp4', poster: 'assets/posters/xiancha.png',
    sourceUrl: 'https://v.douyin.com/P9SuJlI20VM/', publisher: '抖音 · 我是安安',
    version: '我是安安发布 · 原帖称《咸茶歌》 · 海丰音协合唱团',
    introduction: '视频先用“客人到了没有”的对白引出待客场景，随后唱到擂茶的声响、备茶的食材，以及客人来到家中。中段以一碗、二碗、三碗咸茶层层展开，把敬客、朋友相聚和情意相连放进相似的唱句里；末尾又回到笑声与再来汕尾的邀约。\n\n镜头里的合唱演出把日常待客搬上舞台。原帖题为《咸茶歌》，本站沿用提交者所称《擂咸茶》，并保留原题供读者回查。',
    review: '咸茶是一个能看见、能分享的生活场景，合唱让这份待客情意被更多人共同表达。对今天的传播而言，食物可以先引起兴趣，但不该替代歌里的语言和人与人的关系；把唱词、方言称谓与实际习俗一同讲清楚，体验才不会停在“地方美食”四个字上。',
    facts: [['发布账号', '我是安安'], ['原帖题名', '咸茶歌'], ['演出信息', '海丰音协合唱团（原帖标签）'], ['视频时长', '4分24秒']]
  }
];
let activeListeningId = 'huanhuan';

function selectListeningEntry(id) {
  const entry = listeningEntries.find(candidate => candidate.id === id);
  if (!entry) return;
  document.getElementById('songVideo')?.pause();
  activeListeningId = id;
  document.getElementById('listenChoices').innerHTML = listeningEntries.map((candidate, index) => `<button type="button" class="listen-choice ${candidate.id === id ? 'active' : ''}" data-listen-id="${candidate.id}" aria-current="${candidate.id === id ? 'true' : 'false'}"><span class="choice-index">0${index + 1}</span><span><strong>${candidate.title}</strong><small>${candidate.group}</small></span><span class="choice-chevron" aria-hidden="true">›</span></button>`).join('');
  document.querySelectorAll('[data-listen-id]').forEach(button => button.addEventListener('click', () => selectListeningEntry(button.dataset.listenId)));
  document.getElementById('listenCategory').textContent = entry.group;
  document.getElementById('listenSongTitle').textContent = `《${entry.title}》`;
  document.getElementById('listenVersion').textContent = entry.version;
  document.getElementById('listenStatus').textContent = entry.status;
  document.getElementById('listenPublisher').textContent = entry.publisher;
  const external = document.getElementById('listenExternal');
  external.href = entry.sourceUrl;
  external.textContent = '查看抖音原帖 ↗';
  const player = document.getElementById('listenPlayer');
  player.replaceChildren();
  const video = document.createElement('video');
  video.id = 'songVideo';
  video.controls = true;
  video.preload = 'metadata';
  video.playsInline = true;
  video.src = entry.video;
  video.poster = entry.poster;
  video.setAttribute('aria-label', `播放《${entry.title}》演出视频`);
  video.textContent = '浏览器无法播放此视频，请通过下方链接查看原发布页。';
  player.append(video);
  document.getElementById('listenFacts').innerHTML = entry.facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  document.getElementById('listenIntro').textContent = entry.introduction;
  document.getElementById('listenReview').textContent = entry.review;
  document.getElementById('listenSources').innerHTML = `<a href="${entry.sourceUrl}" target="_blank" rel="noopener noreferrer">查看抖音原帖 ↗</a>`;
}
selectListeningEntry(activeListeningId);

const elements = { list: document.getElementById('entryList'), empty: document.getElementById('emptyResults'), search: document.getElementById('searchInput'), sort: document.getElementById('sortSelect'), resultCount: document.getElementById('resultCount'), statItems: document.getElementById('statItems'), filterCount: document.getElementById('filterCount'), detailPanel: document.getElementById('detailPanel'), detailContent: document.getElementById('detailContent'), detailClose: document.getElementById('detailClose') };
let selectedId = 'bride-song';
let activeType = 'all';

function textMatch(item, query) { if (!query) return true; return [item.title, item.subtitle, item.theme, item.status, item.summary, item.source].join(' ').toLowerCase().includes(query.toLowerCase()); }
function getVisibleItems() {
  const checkedStatuses = [...document.querySelectorAll('[data-status-filter]:checked')].map(input => input.value);
  const query = elements.search.value.trim();
  const visible = items.filter(item => (activeType === 'all' || item.type === activeType) && checkedStatuses.includes(item.status) && textMatch(item, query));
  if (elements.sort.value === 'title') visible.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
  if (elements.sort.value === 'type') visible.sort((a, b) => a.type.localeCompare(b.type));
  return visible;
}
function renderList() {
  const visible = getVisibleItems();
  if (!visible.some(item => item.id === selectedId)) {
    selectedId = visible[0]?.id ?? null;
    if (selectedId) renderDetail(visible[0]);
    else elements.detailContent.innerHTML = '<p class="detail-empty">当前筛选条件下没有可查看的条目。</p>';
  }
  elements.resultCount.textContent = `${visible.length} 条`;
  elements.statItems.textContent = items.length;
  elements.filterCount.textContent = activeType === 'all' ? '全部' : typeNames[activeType];
  elements.list.innerHTML = visible.map(item => `<button class="entry-row ${item.id === selectedId ? 'selected' : ''}" type="button" data-id="${item.id}"><span class="entry-title">${item.title}<small class="entry-subtitle">${item.subtitle}</small></span><span class="entry-type">${typeNames[item.type]}</span><span class="entry-theme">${item.theme}</span><span class="entry-status ${item.statusClass}">${item.status}</span></button>`).join('');
  elements.empty.hidden = visible.length !== 0;
  elements.list.querySelectorAll('.entry-row').forEach(row => row.addEventListener('click', () => selectItem(row.dataset.id, true)));
}
function renderDetail(item) {
  const listeningId = { 'huanhuan-video': 'huanhuan', 'douge-video': 'douge', 'xiancha-video': 'xiancha' }[item.id];
  elements.detailContent.innerHTML = `<p class="detail-kicker">${typeNames[item.type]} / ${item.theme}</p><h2 id="detailTitle">${item.title}</h2><span class="detail-status">${item.status}</span><p class="detail-lede">${item.summary}</p>${listeningId ? `<button type="button" class="detail-listen" data-open-listening="${listeningId}">查看演出导览 ↗</button>` : ''}<dl class="detail-fields"><div><dt>条目类型</dt><dd>${typeNames[item.type]}</dd></div><div><dt>状态</dt><dd>${item.status}</dd></div><div><dt>关联主题</dt><dd>${item.theme}</dd></div></dl><div class="detail-source"><span class="detail-source-label">主要来源</span><br><a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">${item.source} ↗</a></div>`;
  elements.detailContent.querySelector('[data-open-listening]')?.addEventListener('click', event => {
    selectListeningEntry(event.currentTarget.dataset.openListening);
    document.getElementById('listen').scrollIntoView({ behavior: 'smooth' });
  });
}
function selectItem(id, revealOnMobile = false) {
  const item = items.find(entry => entry.id === id); if (!item) return;
  selectedId = id; renderList(); renderDetail(item);
  if (revealOnMobile && window.innerWidth <= 720) { elements.detailPanel.classList.add('open'); elements.detailPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}

document.querySelectorAll('.filter-option').forEach(button => button.addEventListener('click', () => { activeType = button.dataset.type; document.querySelectorAll('.filter-option').forEach(option => option.classList.toggle('active', option === button)); renderList(); }));
document.querySelectorAll('[data-status-filter]').forEach(input => input.addEventListener('change', renderList));
elements.search.addEventListener('input', renderList);
elements.sort.addEventListener('change', renderList);
document.getElementById('clearButton').addEventListener('click', () => { elements.search.value = ''; elements.sort.value = 'default'; activeType = 'all'; document.querySelectorAll('.filter-option').forEach(option => option.classList.toggle('active', option.dataset.type === 'all')); document.querySelectorAll('[data-status-filter]').forEach(input => { input.checked = true; }); renderList(); elements.search.focus(); });
elements.detailClose.addEventListener('click', () => elements.detailPanel.classList.remove('open'));
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); elements.search.focus(); } });

const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');
menuButton.addEventListener('click', () => { const open = mainNav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mainNav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); }));

renderList();
selectItem(selectedId);
