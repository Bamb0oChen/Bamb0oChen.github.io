// LocalStorage 数据管理与站点数据

// 光影留痕 - 本地图片库配置
// 说明:
// 1) 将图片放入 photos/lighttrace/ 目录，命名为 img0001.jpg 之类
// 2) 选择 "手动清单" 或 "自动清单"
// 3) featured 为 true 的图片会出现在首页精选
// 4) 若清单为空，将回退到浏览器 localStorage 模式

// 手动清单（可选）
export const LIGHTTRACE_LIBRARY = [
    // Example:
    // { id: 'img0001', src: 'photos/lighttrace/img0001.jpg', comment: 'Sunset glow', featured: true },
];

// 自动清单（可选）
// count: 图片数量（..count），自动生成 img0001.jpg
// featuredIds: 需要精选的图片 id 列表
export const LIGHTTRACE_AUTO = {
    count: 22,
    featuredIds: [
        'img0001', 'img0002', 'img0003', 'img0004',
        'img0005', 'img0006', 'img0007', 'img0008', 'img0009', 'img0010',
        'img0011', 'img0012', 'img0013', 'img0014', 'img0015',
        'img0016', 'img0017', 'img0018', 'img0019', 'img0020',
        'img0021', 'img0022'
    ],
    meta: {
        img0001: {
            title: 'Lighttrace 001',
            date: '2026-02-13',
            location: '旅途',
            device: 'Camera',
            tags: ['光影', '旅行'],
            comment: '把路上的光先收好。'
        },
        img0002: { title: 'Lighttrace 002', date: '2026-02-13', tags: ['光影'], comment: '日常里偶然亮起的一帧。' },
        img0003: { title: 'Lighttrace 003', date: '2026-02-13', tags: ['光影'], comment: '一些颜色会替记忆发声。' },
        img0004: { title: 'Lighttrace 004', date: '2026-02-13', tags: ['旅行'], comment: '走过以后，风景才慢慢显影。' },
        img0005: { title: 'Lighttrace 005', date: '2026-02-13', tags: ['生活'], comment: '生活的截面。' },
        img0006: { title: 'Lighttrace 006', date: '2026-02-13', tags: ['光影'], comment: '明暗之间有温度。' },
        img0007: { title: 'Lighttrace 007', date: '2026-02-13', tags: ['旅行'], comment: '在移动中保存一小段安静。' },
        img0008: { title: 'Lighttrace 008', date: '2026-02-13', tags: ['生活'], comment: '日常也值得被认真看见。' },
        img0009: { title: 'Lighttrace 009', date: '2026-02-13', tags: ['光影'], comment: '把时间折进一张照片里。' },
        img0010: { title: 'Lighttrace 010', date: '2026-02-13', tags: ['旅行'], comment: '下一站之前的停顿。' },
        img0011: { title: 'Lighttrace 011', date: '2026-02-13', tags: ['光影'], comment: '一点点亮，一点点远。' },
        img0012: { title: 'Lighttrace 012', date: '2026-02-13', tags: ['生活'], comment: '心情在画面边缘慢慢展开。' },
        img0013: { title: 'Lighttrace 013', date: '2026-02-13', tags: ['旅行'], comment: '这一刻被留了下来。' },
        img0014: { title: '暮色檐影', date: '2026-07-17', tags: ['晚霞', '建筑'], comment: '粉紫暮色落在屋檐之后。' },
        img0015: { title: '云霞余温', date: '2026-07-17', tags: ['天空', '晚霞'], comment: '天光散开，云层还留着余温。' },
        img0016: { title: '夏荷', date: '2026-07-17', tags: ['荷花', '夏日'], comment: '荷叶深处，一朵花正好盛开。' },
        img0017: { title: '湖岸金时', date: '2026-07-17', tags: ['湖景', '黄昏'], comment: '远岸与水面共享同一层金色。' },
        img0018: { title: '落日熔金', date: '2026-07-17', tags: ['落日', '湖景'], comment: '落日把湖心照成一条发亮的路。' },
        img0019: { title: '夕照同行', date: '2026-07-17', tags: ['剪影', '生活'], comment: '树影和人影，都被夕阳温柔收拢。' },
        img0020: { title: '湖畔塔影', date: '2026-07-17', tags: ['湖景', '塔影'], comment: '青山渐暗，塔影在湖边亮起。' },
        img0021: { title: '林荫来路', date: '2026-07-17', tags: ['街景', '光影'], comment: '阳光穿过树梢，照亮回去的路。' },
        img0022: { title: '晨光塑像', date: '2026-07-17', tags: ['人文', '建筑'], comment: '蓝天之下，金色塑像迎着光。' }
    }
};

// 2026-09-12 挑选的原图；网页版本经过缩放和转码，不携带原图 EXIF。
const LIGHTTRACE_FAVOR_20260912 = [
    '0004', '0022', '0028', '0056', '0093', '0109', '0118', '0140',
    '0149', '0156', '0161', '0163', '0190', '0203', '0207', '0212',
    '0217', '9801', '9877', '9911', '9913', '9914', '9917', '9920',
    '9921', '9937', '9984', '9988', '9990'
].map(number => ({
    id: `favor-${number}`,
    src: `photos/lighttrace/favor-20260912/img_${number}.webp`,
    title: `IMG_${number}`,
    featured: true
}));

export function buildAutoLibrary(config) {
    if (!config || !config.count || config.count < 1) return [];
    const featuredSet = new Set(config.featuredIds || []);
    const items = [];
    for (let i = 1; i <= config.count; i++) {
        const id = `img${String(i).padStart(4, '0')}`;
        const meta = (config.meta && config.meta[id]) || {};
        items.push({
            id,
            src: `photos/lighttrace/${id}.jpg`,
            comment: meta.comment || '',
            featured: featuredSet.has(id),
            title: meta.title || id,
            date: meta.date || '',
            location: meta.location || '',
            device: meta.device || '',
            tags: meta.tags || []
        });
    }
    return items;
}

export function getLighttraceLibrary() {
    if (Array.isArray(LIGHTTRACE_LIBRARY) && LIGHTTRACE_LIBRARY.length > 0) {
        return LIGHTTRACE_LIBRARY;
    }
    return [...LIGHTTRACE_FAVOR_20260912, ...buildAutoLibrary(LIGHTTRACE_AUTO)];
}

export const FEATURED_LIGHTTRACE = getLighttraceLibrary().filter(item => item && item.featured);

export const CONTENT_ARTICLES = [
    {
        id: 'article-discussion-cuts',
        title: '讨论 Cut 1–6',
        description: '关于流行文化、阅读与照片的几段讨论。',
        image: 'photos/writing/the-thinker.jpg',
        imagePosition: '50% 15%',
        imageCredit: 'Thibsweb · CC BY-SA 4.0',
        imageSource: 'https://commons.wikimedia.org/wiki/File:Le_Penseur_in_the_Jardin_du_Mus%C3%A9e_Rodin,_Paris_March_2014.jpg',
        link: 'https://bamb0ochen.com/notes/杂谈文章/感悟/讨论%20Cut%201–6/',
        featured: true,
        pinned: false
    },
    {
        id: 'article-hoshizora',
        title: '星空列车与白的旅行测评',
        description: '很久没因为一个艺术作品而体会过眼泪决堤了，不过我想这就是一款好的 gal 该做的。',
        image: 'photos/optimized/photo4.webp',
        imagePosition: '50% 35%',
        link: 'https://bamb0ochen.com/notes/杂谈文章/批判性游玩/星空列车与白的旅行批判性游玩体验/',
        featured: true,
        pinned: false
    },
    {
        "id": "article-machine-level",
        "title": "机器级编程",
        "description": "从指令集、汇编到过程调用，理解程序在机器上怎样执行。",
        "image": "https://bamb0ochen.com/notes/images/2026-09-22-10-54-34.png",
        "link": "https://bamb0ochen.com/notes/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%A7%91%E5%AD%A6/CMU%20CSAPP/Part%202%20Machine%20Level%20Programming/",
        "comment": "计算机科学",
        "tags": [
            "计算机科学",
            "CSAPP",
            "汇编"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-hpc-hardware",
        "title": "超算硬件基础",
        "description": "从 CPU、缓存与内存层级认识高性能计算的硬件基础。",
        "image": "https://bamb0ochen.com/notes/images/Intel_Core_i9-13900K-Die_Shot.jpg",
        "link": "https://bamb0ochen.com/notes/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%A7%91%E5%AD%A6/ZJU%20HPC101/Lecture%202%20%E8%B6%85%E7%AE%97%E7%A1%AC%E4%BB%B6%E5%9F%BA%E7%A1%80I/",
        "comment": "计算机科学",
        "tags": [
            "计算机科学",
            "HPC",
            "硬件"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-soft-router",
        "title": "软路由实验",
        "description": "从双网口连接到路由转发，记录软路由的搭建与调试。",
        "image": "photos/writing/soft-router.png",
        "imagePosition": "0% 50%",
        "link": "https://bamb0ochen.com/notes/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%A7%91%E5%AD%A6/%E6%8D%A3%E9%BC%93%E6%8D%A3%E9%BC%93/%E8%BD%AF%E8%B7%AF%E7%94%B1%E5%AE%9E%E9%AA%8C/",
        "comment": "计算机科学",
        "tags": [
            "计算机科学",
            "网络",
            "实践"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-iphone-security",
        "title": "iPhone安全设计",
        "description": "从内核保护与权限隔离，拆解 iPhone 的安全设计。",
        "image": "photos/writing/iphone-security.png",
        "imagePosition": "0% 50%",
        "link": "https://bamb0ochen.com/notes/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%A7%91%E5%AD%A6/%E8%8B%B9%E6%9E%9C%E7%94%9F%E6%80%81/iPhone%E5%AE%89%E5%85%A8%E8%AE%BE%E8%AE%A1/",
        "comment": "计算机科学",
        "tags": [
            "计算机科学",
            "苹果生态",
            "安全"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-singapore",
        "title": "坡县随笔",
        "description": "坡县生活的一页随笔。",
        "image": "photos/writing/singapore.png",
        "imagePosition": "15% 50%",
        "link": "https://bamb0ochen.com/notes/%E6%9D%82%E8%B0%88%E6%96%87%E7%AB%A0/%E6%80%BB%E7%BB%93/%E5%9D%A1%E5%8E%BF%E9%9A%8F%E7%AC%94/",
        "comment": "杂谈文章",
        "tags": [
            "杂谈文章",
            "总结"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-dream-lantern",
        "title": "夢灯籠",
        "description": "あぁ「願ったらなにがしかが叶う」。",
        "image": "photos/writing/dream-lantern.jpg",
        "imagePosition": "50% 50%",
        "link": "https://bamb0ochen.com/notes/%E6%9D%82%E8%B0%88%E6%96%87%E7%AB%A0/%E6%84%9F%E6%82%9F/%E5%A4%A2%E7%81%AF%E7%B1%A0/",
        "comment": "杂谈文章",
        "tags": [
            "杂谈文章",
            "感悟",
            "音乐"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-love-letter",
        "title": "“お元気ですか？”——泡沫经济与物哀美学",
        "description": "情书真的是一部很好的电影。",
        "image": "photos/optimized/photo5.webp",
        "imagePosition": "50% 48%",
        "link": "https://bamb0ochen.com/notes/%E6%9D%82%E8%B0%88%E6%96%87%E7%AB%A0/%E6%84%9F%E6%82%9F/%E2%80%9C%E3%81%8A%E5%85%83%E6%B0%97%E3%81%A7%E3%81%99%E3%81%8B%EF%BC%9F%E2%80%9D%E2%80%94%E2%80%94%E6%B3%A1%E6%B2%AB%E7%BB%8F%E6%B5%8E%E4%B8%8E%E7%89%A9%E5%93%80%E7%BE%8E%E5%AD%A6/",
        "comment": "杂谈文章",
        "tags": [
            "杂谈文章",
            "感悟",
            "电影"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-happy-birthday",
        "title": "祝你生日快乐",
        "description": "为他人准备惊喜的时候，果然是不会觉得累的。",
        "image": "photos/writing/happy-birthday.png",
        "imagePosition": "50% 35%",
        "link": "https://bamb0ochen.com/notes/%E6%9D%82%E8%B0%88%E6%96%87%E7%AB%A0/%E6%84%9F%E6%82%9F/%E7%A5%9D%E4%BD%A0%E7%94%9F%E6%97%A5%E5%BF%AB%E4%B9%90/",
        "comment": "杂谈文章",
        "tags": [
            "杂谈文章",
            "感悟"
        ],
        "featured": true,
        "pinned": false
    },
    {
        "id": "article-rain-day",
        "title": "那天下雨了",
        "description": "如果再回到那一个下雨天。",
        "image": "photos/optimized/photo8.webp",
        "imagePosition": "85% 50%",
        "link": "https://bamb0ochen.com/notes/%E6%9D%82%E8%B0%88%E6%96%87%E7%AB%A0/%E6%84%9F%E6%82%9F/%E9%82%A3%E5%A4%A9%E4%B8%8B%E9%9B%A8%E4%BA%86/",
        "comment": "杂谈文章",
        "tags": [
            "杂谈文章",
            "感悟",
            "随笔"
        ],
        "featured": true,
        "pinned": false
    }
];

export const CHANGELOG = [
    {
        date: '2026-03-14',
        title: '首页模块与响应式优化',
        description: '新增友链板块；曲苑天地改为 Apple Music 歌单嵌入；优化精选光影布局。'
    },
    {
        date: '2026-03-01',
        title: '视频封面与预览样式优化',
        description: '重写视频封面读取逻辑为优先爬取、失败回退备用图，并降低视觉干扰。'
    },
    {
        date: '2026-02-28',
        title: '用心做视频接入 B 站外链',
        description: '首页新增视频卡片、封面展示与悬浮预览，移除本地大视频依赖。'
    },
    {
        date: '2026-02-13',
        title: '新增光影留痕画廊',
        description: '支持图片查看与评注功能，逐步沉淀为作品集。'
    },
    {
        date: '2026-02-10',
        title: '妙笔生花模块上线',
        description: '精选文章卡片化展示，支持响应式布局。'
    },
    {
        date: '2026-02-08',
        title: '主页大改版',
        description: '移除标签页功能，重构导航菜单结构。'
    },
    {
        date: '2026-02-05',
        title: '修复样式兼容性问题',
        description: '改进移动端适配、优化深色主题。'
    }
];

export const SITE_STATUS = {
    currentFocus: ['整理课程笔记', '打磨个人主页', '持续学习 AI / NLP'],
    learning: ['CS61A / CS61B', 'Stanford CS224n', 'Vue 3 与静态站工程化'],
    reading: ['Outliers', '技术博客与课程讲义'],
    listening: ['Apple Music 收藏歌单', '旅行视频配乐'],
    projects: ['Koala@ZJU', 'X-Lab@ZJU', '个人知识库'],
    motto: '大学当然可以为了自己而活。'
};

export const FRIEND_LINKS = [
    {
        id: 'youyeyejie-blog',
        name: 'YYYJ’s Blog',
        url: 'https://youyeyejie.github.io/Blog/',
        avatar: 'https://youyeyejie.github.io/Blog/img/avatar/avatar2.webp',
        description: '有野野芥的白日梦陈列馆'
    },
    {
        id: 'r1n-blog',
        name: '陵长镜',
        url: 'https://r1n.top',
        avatar: 'https://r1n.top/avatar_nr.jpg',
        description: 'Everything collapses, but you rise.',
        note: 'r1n.top',
        siteshot: 'https://r1n.top/siteshot.jpg',
        rss: '玩二次元的都是好人喵'
    },
    {
        id: 'smallbamboo-notes',
        name: '小竹の笔记本',
        url: 'https://notes.smallbamboo.cn',
        avatar: 'https://notes.smallbamboo.cn/wp-content/uploads/2026/08/20260816215731190-icon_autumn.png',
        description: '我没有特别的天赋，我只是热切地充满好奇。',
        note: '小竹老师tql'
    },
    {
        id: 'hubery-notebook',
        name: 'dreamland',
        url: 'https://blog.ramenboy.cc',
        avatar: 'https://s41.ax1x.com/2026/03/14/peEfnTx.jpg',
        description: '每一个冬天的句号都是春暖花开',
        note: '神秘拉面男'
    },
    {
        id: 'shimoko',
        name: 'Shimoko',
        url: 'https://www.shimoko.com/',
        avatar: 'https://img.shimoko.com/shimocat.jpg',
        description: '轨迹改变角度交错，寂寞城市又在探戈',
        note: '很酷的博客~'
    },
    {
        id: 'sunmaple',
        name: 'SunMaple',
        url: 'https://renly.cn/',
        avatar: 'https://renly.cn/avatar.webp',
        description: '一位普通的学生',
        note: 'sunmaple老师~'
    },
    {
        id: 'evesunmaple',
        name: 'Maple サン',
        url: 'https://www.saroprock.com',
        avatar: 'https://www.saroprock.com/avatar.png',
        description: 'Maple（EveSunMaple）的个人主页与技术博客。',
        note: ''
    }
];

// 专心做视频 - 视频库配置（B 站外链）
// 说明:
// 1) 使用 link/bvid（B 站）
// 2) 在下方清单中维护卡片信息，首页会自动渲染
// 3) cover 建议填写 https 地址，避免混合内容拦截
export const FOCUS_VIDEO_LIBRARY = [{
        id: 'vid0003',
        title: '朋友，不管什么时候请别放弃对生活的热爱 ——浙大天坑的一年半载',
        description: '20 岁生日的长文自白：记录 2025.9.1-2026.9.1，在求是园脱胎换骨的一年。',
        platform: 'bilibili',
        bvid: 'BV1EGt869EWA',
        link: 'https://www.bilibili.com/video/BV1EGt869EWA/',
        cover: 'https://i1.hdslb.com/bfs/archive/7230daa199495e2d120f239d65f1022eb3a74bac.jpg',
        date: '2026-09-01',
        comment: '生活随笔'
    },
    {
        id: 'vid0004',
        title: '浙大冠军点直击 niko 夺冠',
        description: '在浙大线下观赛现场直击：NiKo 终于圆梦 2026 科隆 Major。',
        platform: 'bilibili',
        bvid: 'BV11j7M6LEVe',
        link: 'https://www.bilibili.com/video/BV11j7M6LEVe/',
        cover: 'https://i0.hdslb.com/bfs/archive/f6147045163a56202dbef6575c89c6ea1356111f.jpg',
        date: '2026-06-22',
        comment: '电竞现场'
    },
    {
        id: 'vid0001',
        title: 'Everywhere I Go - My Vacation Record',
        description: '从北京/沈阳-哈尔滨-昆明-普洱-西双版纳，或许你想看看我的故事',
        platform: 'bilibili',
        bvid: 'BV1QAAhzaEA8',
        link: 'https://www.bilibili.com/video/BV1QAAhzaEA8/',
        cover: 'https://i0.hdslb.com/bfs/archive/7dc8ef49e006b7568859d6def92ce8d58dcf96b6.jpg',
        comment: '行者无疆'
    },
    {
        id: 'vid0002',
        title: '景德镇故事',
        description: '关于我在景德镇的故事',
        platform: 'bilibili',
        bvid: 'BV1DdY1z7E7M',
        link: 'https://www.bilibili.com/video/BV1DdY1z7E7M/',
        cover: 'https://i0.hdslb.com/bfs/archive/7cc7b30bd4f0c6af6e5d1f6f886532880b502441.jpg',
        comment: '行者无疆'
    }
];

// 曲苑天地 - 常听歌 / 收藏歌单（表格数据源）
// 说明:
// - 首页会读取 MUSIC_FAVORITES 渲染歌曲表格
// - Apple Music 的网页端在浏览器端通常会遇到 CORS 限制；
//   使用“分享歌单”公开链接，导出后粘贴到这里
export const MUSIC_FAVORITES = [
    // Example:
    // {
    //   title: 'Midnight City',
    //   artist: 'M83',
    //   album: "Hurry Up, We're Dreaming",
    //   addedAt: '2026-03-02',
    //   appleMusicUrl: 'https://music.apple.com/cn/song/midnight-city/429200412'
    // }
];

// AI 功能配置接口
// 重要: 静态前端不要直接写入 OpenAI/API 密钥。这里的 endpoint 应指向你自己的
// serverless function / worker / 后端代理，由代理读取密钥并调用模型。
export const AI_FEATURE_CONFIG = {
    planSuggestions: {
        enabled: false,
        endpoint: '',
        method: 'POST',
        headers: {},
        model: 'gpt-4.1-mini',
        timeoutMs: 12000,
        maxSuggestions: 5
    }
};

export function buildPlanSuggestionPayload(record, config = AI_FEATURE_CONFIG.planSuggestions) {
    return {
        feature: 'daily-plan-suggestions',
        model: config.model,
        maxSuggestions: config.maxSuggestions,
        record: {
            date: record.date || '',
            keywords: record.keywords || [],
            todayDone: record.todayDone || record.today_done || '',
            tomorrowPlan: record.tomorrowPlan || record.tomorrow_plan || [],
            insights: record.insights || '',
            todos: record.todos || []
        }
    };
}

export async function requestAIPlanSuggestions(record, config = AI_FEATURE_CONFIG.planSuggestions) {
    if (!config || !config.enabled || !config.endpoint) {
        return [];
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), config.timeoutMs || 12000);

    try {
        const response = await fetch(config.endpoint, {
            method: config.method || 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(config.headers || {})
            },
            body: JSON.stringify(buildPlanSuggestionPayload(record, config)),
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`AI suggestion endpoint failed: ${response.status}`);
        }

        const result = await response.json();
        const suggestions = Array.isArray(result) ? result : result.suggestions;
        return Array.isArray(suggestions)
            ? suggestions.map(item => String(item).trim()).filter(Boolean).slice(0, config.maxSuggestions || 5)
            : [];
    } finally {
        window.clearTimeout(timeout);
    }
}

export const RECORDS_PREFIX = 'daily_record_';

/**
 * 获取指定日期的记录
 */
export function getRecord(dateStr) {
    const key = RECORDS_PREFIX + dateStr;
    const stored = localStorage.getItem(key);

    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error('Failed to parse record:', e);
        }
    }

    return {
        date: dateStr,
        keywords: [],
        today_done: '',
        tomorrow_plan: [],
        insights: '',
        todos: []
    };
}

/**
 * 保存指定日期的记录
 */
export function saveRecordData(dateStr, data) {
    const key = RECORDS_PREFIX + dateStr;
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Failed to save record:', e);
        alert('⚠ 保存失败：浏览器存储空间不足');
    }
}

/**
 * 导出所有记录为 JSON（备份功能）
 */
export function exportAllRecordsAsJSON() {
    const allRecords = {};

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(RECORDS_PREFIX)) {
            const dateStr = key.substring(RECORDS_PREFIX.length);
            allRecords[dateStr] = JSON.parse(localStorage.getItem(key));
        }
    }

    const blob = new Blob([JSON.stringify(allRecords, null, 2)], {
        type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `all_records_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * 从 JSON 文件导入记录（恢复备份功能）
 */
export function importRecordsFromJSON(file) {
    const reader = new FileReader();

    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            let count = 0;

            for (const [dateStr, record] of Object.entries(data)) {
                if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
                    saveRecordData(dateStr, record);
                    count++;
                }
            }

            alert(`✅ 成功导入 ${count} 条记录！`);
            window.location.reload();
        } catch (e) {
            alert('❌ 导入失败：文件格式错误或无法解析');
            console.error('Import error:', e);
        }
    };

    reader.readAsText(file);
}

/**
 * 清除所有数据（谨慎使用）
 */
export function clearAllData() {
    if (confirm('⚠ 确定要清除所有数据吗？此操作无法撤销！')) {
        const keysToDelete = [];

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(RECORDS_PREFIX)) {
                keysToDelete.push(key);
            }
        }

        keysToDelete.forEach(key => localStorage.removeItem(key));
        alert('✅ 已清除所有数据');
        window.location.reload();
    }
}
