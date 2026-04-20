// ============================================
// PROJECT DATA
// ============================================
const projects = [
    {
        name: "AI超级运维智能体",
        description: "Auperator 是⼀个基于 DeepAgents 架构的智能运维系统，能够⾃动监控 Web 应⽤、收集⽇志、智能分析并修复问题，最终通过提交 PR 完成闭环修复。",
        stars: 0,
        language: "多语言",
        techStack: ["LangChain", "DeepAgents", "FastAPI", "Qdrant", "LangFuse", "Redis", "React", "Shadcn-ui"],
        githubUrl: "https://github.com/thcpdd/auperator",
        date: "2026年4月12日",
        logo: "images/project-images/auperator.png",
        images: [
            "images/project-images/auperator-images/1.png",
            "images/project-images/auperator-images/2.png",
        ]
    },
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

// ============================================
// TECH STACK CONFIG
// ============================================
const allTechStack = [
    { name: "LangChain",      color: "tech-violet" },
    { name: "LangGraph",      color: "tech-violet" },
    { name: "FastAPI",         color: "tech-cyan"   },
    { name: "Django",         color: "tech-green"  },
    { name: "Vue.js",         color: "tech-green"  },
    { name: "React",          color: "tech-cyan"   },
    { name: "MySQL",          color: "tech-blue"   },
    { name: "MongoDB",        color: "tech-green"  },
    { name: "Redis",          color: "tech-red"    },
    { name: "MinIO",          color: "tech-amber"  },
    { name: "ElasticSearch",  color: "tech-amber"  },
    { name: "Docker",         color: "tech-blue"   },
];

const techColorMap = {};
allTechStack.forEach(t => { techColorMap[t.name] = t.color; });

const defaultTechColors = ["tech-violet", "tech-cyan", "tech-pink", "tech-amber", "tech-blue", "tech-green", "tech-red", "tech-gray"];

// Language badge mapping
const langClassMap = {
    "Python": "lang-python",
    "JavaScript": "lang-javascript",
    "多语言": "lang-multilang"
};

// ============================================
// RENDER TECH STACK
// ============================================
function renderTechStack() {
    const grid = document.getElementById('tech-grid');
    if (!grid) return;

    const html = allTechStack.map((tech, i) => {
        const delay = (i * 0.05).toFixed(2);
        return `<span class="tech-tag ${tech.color}" style="animation-delay: ${delay}s">
            <span class="dot"></span>
            ${tech.name}
        </span>`;
    }).join('');

    grid.innerHTML = html;
}

// ============================================
// RENDER PROJECT CARDS
// ============================================
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const html = projects.map((project, index) => {
        const langClass = langClassMap[project.language] || 'lang-multilang';

        // Tech mini tags
        const miniTags = project.techStack.slice(0, 5).map((tech, i) => {
            const color = techColorMap[tech] || defaultTechColors[i % defaultTechColors.length];
            return `<span class="mini-tag ${color}">${tech}</span>`;
        }).join('');

        const logoHtml = project.logo
            ? `<div class="project-logo-wrap">
                    <img src="${project.logo}" alt="${project.name}">
               </div>`
            : `<div class="project-logo-wrap" style="font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; color: var(--accent-violet);">
                    ${project.name.charAt(0)}
               </div>`;

        const starsHtml = project.stars > 0
            ? `<div class="project-stars">
                    <svg viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    <span>${project.stars}</span>
               </div>`
            : '';

        const galleryBtn = project.images && project.images.length > 0
            ? `<button class="btn-gallery" onclick="openProjectModal(${index})">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                    项目展示 (${project.images.length}张)
               </button>`
            : '';

        const animDelay = (index * 0.08).toFixed(2);

        return `
            <article class="project-card" style="animation-delay: ${animDelay}s">
                <div class="project-card-top">
                    ${logoHtml}
                    ${starsHtml}
                </div>
                <div class="project-card-body">
                    <h3 class="project-name">${project.name}</h3>
                    <p class="project-date">${project.date}</p>
                    <p class="project-desc">${project.description}</p>
                    <div class="project-tech">${miniTags}</div>
                    ${galleryBtn}
                </div>
                <div class="project-card-footer">
                    <span class="lang-badge ${langClass}">${project.language}</span>
                    <a href="${project.githubUrl}" target="_blank" class="btn-github">
                        <svg viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        GitHub
                    </a>
                </div>
            </article>
        `;
    }).join('');

    container.innerHTML = html;

    // Trigger scroll reveal for cards
    observeCards();
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.project-card').forEach((card, i) => {
        card.style.animationDelay = `${i * 0.08}s`;
        observer.observe(card);
    });
}

// ============================================
// MODAL
// ============================================
function openProjectModal(projectIndex) {
    const project = projects[projectIndex];
    if (!project) return;

    const modalOverlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    modalTitle.textContent = project.name;

    // Tech tags
    const techTags = project.techStack.map((tech, i) => {
        const color = techColorMap[tech] || defaultTechColors[i % defaultTechColors.length];
        return `<span class="tech-tag ${color}"><span class="dot"></span>${tech}</span>`;
    }).join('');

    // Images grid
    const imagesHtml = project.images && project.images.length > 0
        ? `
            <div class="modal-section-title">项目截图 (${project.images.length})</div>
            <div class="modal-images-grid">
                ${project.images.map(img => `
                    <div class="modal-image-item" onclick="openLightbox('${img}')">
                        <img src="${img}" alt="截图" loading="lazy">
                        <div class="overlay-icon">
                            <svg width="24" height="24" fill="none" stroke="white" stroke-width="1.5" viewBox="0 0 24 24"><path stroke-linecap="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
                        </div>
                    </div>
                `).join('')}
            </div>
        `
        : '';

    modalBody.innerHTML = `
        ${project.date ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1.5rem; letter-spacing: 0.05em;">📅 ${project.date}</p>` : ''}
        <p class="modal-desc">${project.description}</p>

        <div class="modal-section-title">技术栈</div>
        <div class="modal-tech-list">${techTags}</div>

        ${imagesHtml}

        <div style="padding-top: 1rem; border-top: 1px solid var(--glass-border);">
            <a href="${project.githubUrl}" target="_blank" class="modal-cta">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                查看 GitHub 仓库
            </a>
        </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modalOverlay = document.getElementById('modal-overlay');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openLightbox(imgSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = imgSrc;
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

// ============================================
// STAR FIELD
// ============================================
function createStarField() {
    const container = document.getElementById('star-field');
    if (!container) return;

    const count = Math.min(80, Math.floor(window.innerWidth * window.innerHeight / 15000));
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() > 0.7 ? 3 : Math.random() > 0.5 ? 2 : 1;
        star.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            width: ${size}px;
            height: ${size}px;
            --duration: ${(3 + Math.random() * 5).toFixed(1)}s;
            --delay: ${(Math.random() * 5).toFixed(1)}s;
            --max-opacity: ${(0.3 + Math.random() * 0.6).toFixed(2)};
        `;
        fragment.appendChild(star);
    }

    container.appendChild(fragment);
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 40) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('active');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
        });
    });
}

// ============================================
// MODAL EVENT LISTENERS
// ============================================
function initModalEvents() {
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            closeModal();
        }
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 72;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// ============================================
// FOOTER QR LIGHTBOX
// ============================================
function initFooterQR() {
    document.querySelectorAll('.qr-item img').forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => openLightbox(img.src));
    });
}

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderTechStack();
    renderProjects();
    initScrollReveal();
    initNavbar();
    initMobileMenu();
    initModalEvents();
    initSmoothScroll();
    createStarField();
    initFooterQR();
});
