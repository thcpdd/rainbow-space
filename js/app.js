// 项目数据
const projects = [
    {
        name: "智能算法刷题平台",
        description: "团队协作开发项目，基于LangChain与LangGraph构建的智能算法在线刷题平台。系统可通过分析用户数据得到用户画像，并结合知识图谱进而个性化地将合适的算法题目推送给合适的用户。",
        stars: 0,
        language: "多语言",
        techStack: ["LangChain", "LangGraph", "FastAPI", "FastMCP", "MySQL", "Redis", "RabbitMQ", "ElasticSearch", "MinIO", "Ant-Design", "Ant-Design-X"],
        githubUrl: "https://github.com/SmartOnlineJudge",
        date: "2025年12月30日",
        logo: "images/project-images/smartoj.svg",
        images: [
            "images/project-images/smartoj-images/1.png",
            "images/project-images/smartoj-images/2.png",
            "images/project-images/smartoj-images/3.png",
            "images/project-images/smartoj-images/4.png",
            "images/project-images/smartoj-images/5.png",
            "images/project-images/smartoj-images/6.png",
            "images/project-images/smartoj-images/7.png",
            "images/project-images/smartoj-images/8.png",
            "images/project-images/smartoj-images/9.png",
            "images/project-images/smartoj-images/10.png",
            "images/project-images/smartoj-images/11.png",
            "images/project-images/smartoj-images/12.png",
            "images/project-images/smartoj-images/13.png",
            "images/project-images/smartoj-images/14.png",
            "images/project-images/smartoj-images/15.png",
            "images/project-images/smartoj-images/16.png",
            "images/project-images/smartoj-images/17.png",
            "images/project-images/smartoj-images/18.png",
            "images/project-images/smartoj-images/19.png",
            "images/project-images/smartoj-images/20.png",
            "images/project-images/smartoj-images/21.png",
            "images/project-images/smartoj-images/22.png",
            "images/project-images/smartoj-images/23.png",
            "images/project-images/smartoj-images/24.png",
            "images/project-images/smartoj-images/25.png",
            "images/project-images/smartoj-images/26.png",
            "images/project-images/smartoj-images/27.png",
            "images/project-images/smartoj-images/28.png",
            "images/project-images/smartoj-images/29.png",
            "images/project-images/smartoj-images/30.png"
        ]
    },
    {
        name: "智能抢课系统",
        description: "通过爬虫程序快速完成校园课程的选课。拥有与用户交互界面的爬虫系统，采用FastAPI后端、Vue3前端、MySQL数据库、Redis缓存及WebSocket实时监控技术栈。",
        stars: 37,
        language: "多语言",
        techStack: ["FastAPI", "Vue3", "MySQL", "Redis", "RabbitMQ", "Nginx"],
        githubUrl: "https://github.com/thcpdd/snatcher",
        date: "2024年9月28日",
        logo: "images/project-images/snatcher.png",
        images: [
            "images/project-images/snatcher-1.png",
            "images/project-images/snatcher-2.png",
            "images/project-images/snatcher-3.png"
        ]
    },
    {
        name: "引航计划选课系统",
        description: "一个为了解决老师分班难题的选课系统，解决了2000多个学生的排课问题。基于Redis实现分布式锁的选课系统，保证了选课数据的一致性。",
        stars: 1,
        language: "Python",
        techStack: ["Django", "Django REST", "Vue2", "MySQL", "Redis", "Nginx"],
        githubUrl: "https://github.com/thcpdd/guide-plan",
        date: "2023年11月19日",
        logo: "images/project-images/guideplan.jpg",
        images: [
            "images/project-images/gp1.png",
            "images/project-images/gp2.png",
            "images/project-images/gp3.png",
            "images/project-images/gp4.png",
            "images/project-images/gp5.png"
        ]
    },
    {
        name: "家电之选",
        description: "一个专门出售家电的在线购物商城，用于学习的项目，也是第一个独立完成的Web应用。包含用户模块、商品模块、购物车模块、订单模块，采用MySQL悲观锁保证数据一致性，集成支付宝沙箱支付。",
        stars: 1,
        language: "Python",
        techStack: ["Django", "Vue2", "MySQL", "Redis", "Nginx", "FastDFS"],
        githubUrl: "https://github.com/thcpdd/jiadian",
        date: "2023年9月3日",
        logo: "images/project-images/jiadian.svg",
        images: [
            "images/project-images/jiadian1.png",
            "images/project-images/jiadian2.png",
            "images/project-images/jiadian3.png",
            "images/project-images/jiadian4.png",
            "images/project-images/jiadian5.png",
            "images/project-images/jiadian6.png"
        ]
    },
    {
        name: "小说驿站",
        description: "基于Django开发的独立小说阅读网站，用于巩固Django所学知识并提高对业务逻辑的理解和独立解决问题的能力。包含用户注册登录、小说详情、阅读、评论等功能。",
        stars: 7,
        language: "Python",
        techStack: ["Django", "jQuery", "MySQL", "Redis"],
        githubUrl: "https://github.com/thcpdd/novelstation",
        date: "2023年7月26日",
        logo: "images/project-images/novelstation.svg",
        images: [
            "images/project-images/novel1.png",
            "images/project-images/novel2.png",
            "images/project-images/novel3.png",
            "images/project-images/novel4.png",
            "images/project-images/novel5.png",
            "images/project-images/novel6.png",
            "images/project-images/novel7.png",
            "images/project-images/novel8.png"
        ]
    },
    {
        name: "天天生鲜",
        description: "用于学习和熟悉整个Web开发流程的项目，基于Django框架开发。实现了用户登录注册、商品展示、购物车、订单提交等电商基础功能。",
        stars: 2,
        language: "Python",
        techStack: ["Django", "jQuery", "MySQL", "Redis"],
        githubUrl: "https://github.com/thcpdd/dailyfresh",
        date: "2023年7月3日",
        logo: "images/project-images/dailyfresh.png",
        images: [
            "images/project-images/fresh1.png",
            "images/project-images/fresh2.png",
            "images/project-images/fresh3.png",
            "images/project-images/fresh4.png",
            "images/project-images/fresh5.png"
        ]
    },
    {
        name: "我的音乐",
        description: "第一个Web应用，用于学习的项目。实现了用户注册登录、音乐排行、音乐播放、音乐评论等功能。",
        stars: 2,
        language: "Python",
        techStack: ["Django", "MySQL"],
        githubUrl: "https://github.com/thcpdd/mymusic",
        date: "2023年5月24日",
        logo: "images/project-images/mymusic.png",
        images: [
            "images/project-images/music1.png",
            "images/project-images/music2.png",
            "images/project-images/music3.png",
            "images/project-images/music4.png",
            "images/project-images/music5.png",
            "images/project-images/music6.png",
            "images/project-images/music7.png"
        ]
    }
];

// 语言颜色映射
const languageColors = {
    "Python": "bg-blue-100 text-blue-700",
    "JavaScript": "bg-yellow-100 text-yellow-700",
    "多语言": "bg-purple-100 text-purple-700"
};

// 技术栈颜色映射
const techColors = [
    "bg-gray-100 text-gray-700",
    "bg-blue-50 text-blue-600",
    "bg-green-50 text-green-600",
    "bg-purple-50 text-purple-600",
    "bg-pink-50 text-pink-600",
    "bg-indigo-50 text-indigo-600",
    "bg-orange-50 text-orange-600"
];

// 渲染项目卡片
function renderProjects() {
    const container = document.getElementById('projects-container');
    let html = '';

    projects.forEach((project, index) => {
        const langColor = languageColors[project.language] || "bg-gray-100 text-gray-700";
        const techTags = project.techStack.map((tech, i) => {
            const colorClass = techColors[i % techColors.length];
            return `<span class="inline-block px-2 py-1 text-xs rounded ${colorClass}">${tech}</span>`;
        }).join('');

        // 项目logo
        const logoHtml = project.logo ?
            `<div class="my-4 flex justify-center">
                <img src="${project.logo}" alt="${project.name}" class="h-16 w-auto object-contain rounded">
            </div>` : '';

        // 判断是否有项目图片
        const hasImages = project.images && project.images.length > 0;
        const detailButton = hasImages ?
            `<button onclick="openProjectModal(${index})" class="w-full mt-3 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition font-medium">
                项目展示 (${project.images.length}张图片)
            </button>` : '';

        html += `
            <div class="bg-white rounded-lg shadow-md overflow-hidden card-hover transition-all duration-300 flex flex-col">
                ${logoHtml}
                <div class="p-6 flex-1 flex flex-col">
                    <div class="flex justify-between items-start mb-3">
                        <h3 class="text-xl font-bold text-gray-900">${project.name}</h3>
                        <div class="flex items-center text-yellow-500">
                            <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                            <span class="ml-1 text-sm font-semibold">${project.stars}</span>
                        </div>
                    </div>
                    ${project.date ? `<p class="text-sm text-gray-500 mb-2">完成时间：${project.date}</p>` : ''}
                    <p class="text-gray-600 mb-4 text-sm leading-relaxed flex-1 line-clamp-3">${project.description}</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        ${techTags}
                    </div>
                    ${detailButton}
                    <div class="flex items-center justify-between mt-4 pt-4 border-t">
                        <span class="inline-block px-3 py-1 text-xs rounded-full font-medium ${langColor}">${project.language}</span>
                        <a href="${project.githubUrl}" target="_blank" class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition">
                            <svg class="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// 打开项目详情模态框
function openProjectModal(projectIndex) {
    const project = projects[projectIndex];
    const techTags = project.techStack.map((tech, i) => {
        const colorClass = techColors[i % techColors.length];
        return `<span class="inline-block px-3 py-1 text-sm rounded ${colorClass}">${tech}</span>`;
    }).join('');

    const imagesGrid = project.images.map((img, i) =>
        `<div class="relative group cursor-pointer" onclick="openImageModal('${img}')">
            <img src="${img}" alt="${project.name} - 图片${i + 1}" class="w-full h-48 object-cover rounded-lg">
            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                <svg class="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                </svg>
            </div>
        </div>`
    ).join('');

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4';
    modal.onclick = (e) => {
        if (e.target === modal) modal.remove();
    };

    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
            <div class="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
                <div>
                    <h2 class="text-2xl font-bold text-gray-900">${project.name}</h2>
                    ${project.date ? `<p class="text-sm text-gray-500 mt-1">完成时间：${project.date}</p>` : ''}
                </div>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-500 hover:text-gray-700 transition">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <div class="p-6">
                <p class="text-gray-700 mb-6 leading-relaxed">${project.description}</p>
                <div class="mb-6">
                    <h3 class="text-lg font-semibold mb-3">技术栈</h3>
                    <div class="flex flex-wrap gap-2">${techTags}</div>
                </div>
                <div>
                    <h3 class="text-lg font-semibold mb-3">项目图片 (${project.images.length})</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        ${imagesGrid}
                    </div>
                </div>
                <div class="mt-6 pt-6 border-t">
                    <a href="${project.githubUrl}" target="_blank" class="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
                        <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        查看 GitHub 仓库
                    </a>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
}

// 图片模态框（单张图片放大查看）
function openImageModal(imgSrc) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-[60] p-4';
    modal.onclick = () => modal.remove();

    const img = document.createElement('img');
    img.src = imgSrc;
    img.className = 'max-w-full max-h-full object-contain rounded-lg shadow-2xl';
    img.onclick = (e) => e.stopPropagation();

    modal.appendChild(img);
    document.body.appendChild(modal);
}

// 移动端菜单切换
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    // 点击菜单项后关闭菜单
    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
}

// 平滑滚动优化
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 64; // 减去导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 导航栏滚动效果
function initNavbarScroll() {
    const nav = document.querySelector('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }

        lastScroll = currentScroll;
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
});
