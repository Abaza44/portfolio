// Mobile Navigation
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !isOpen);
            icon.classList.toggle('fa-times', isOpen);
        }
    });

    navLinkItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.setAttribute('aria-expanded', 'false');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// Navbar Scrolled State, Scroll Progress Bar & Active Section Scroll-Spy
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const sections = document.querySelectorAll('main section[id]');

function handleScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
        navbar.classList.toggle('scrolled', scrollY > 40);
    }

    if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        scrollProgress.style.width = `${progress}%`;
    }

    let currentSectionId = 'home';
    sections.forEach(sec => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) {
            currentSectionId = sec.id;
        }
    });

    navLinkItems.forEach(link => {
        const target = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', target === currentSectionId);
    });
}

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('load', handleScroll);

// Scroll Reveal Animation using Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { root: null, rootMargin: '0px', threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in').forEach(el => {
            el.classList.add('visible');
        });
    }, 80);
});

// Copy Email to Clipboard + Toast Feedback
const copyToast = document.getElementById('copy-toast');
let toastTimer = null;

function showCopyToast() {
    if (!copyToast) return;
    copyToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        copyToast.classList.remove('show');
    }, 2400);
}

document.querySelectorAll('.copy-email-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
        const email = btn.dataset.email || 'abazaa050@gmail.com';
        try {
            await navigator.clipboard.writeText(email);
            showCopyToast();
        } catch {
            // Fallback for non-HTTPS contexts if needed
            const input = document.createElement('input');
            input.value = email;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            input.remove();
            showCopyToast();
        }
    });
});

// Project Details Metadata (Curated 7 Projects)
const PROJECTS_DATA = {
    'graphix-flow': {
        title: 'Graphix Flow',
        category: 'ERP & Enterprise',
        image: 'assets/preview-graphix-flow.svg',
        summary: 'Local-first, offline-capable desktop ERP built for creative studios and freelance graphic designers in Egypt & MENA. Combines project Kanban pipelines, monthly client retainers, live time tracking, and a transaction-safe EGP financial ledger.',
        features: [
            'Integer-piastre financial engine preventing floating-point rounding drift across EGP cashflows.',
            'Kanban & table project views with revision histories, deadlines dashboard, and monthly retainer quotas.',
            'Sequential quotes & invoices (QUO/INV/REC) with printable A4 Arabic PDF statements and client credit wallets.',
            'Binary SQLite backup & restore with rollback protection and UTF-8 Excel CSV exports.'
        ],
        architecture: [
            'Electron 33 desktop shell running React 18, TypeScript, Vite, and Tailwind CSS.',
            'In-browser/desktop SQLite WASM (sql.js) with transaction-depth persistence to disk.',
            '12/12 automated accounting & workflow tests passing (node --test).'
        ],
        tech: ['Electron 33', 'React 18', 'TypeScript', 'SQLite WASM', 'Tailwind CSS', 'Recharts']
    },
    'building-materials-erp': {
        title: 'Building Materials ERP',
        category: 'ERP & Enterprise',
        image: 'assets/Screenshot%202026-04-23%20131338.png',
        summary: 'Enterprise inventory, FIFO batch costing, and accounting system tailored for building materials wholesalers and contractors—spanning both full-stack ASP.NET Core MVC and decoupled .NET Core API + React 19 modules.',
        features: [
            'FIFO inventory batch tracking, stock movements, reservations, and supervisor-protected sales returns.',
            'Full sales & purchase invoicing supporting registered accounts and walk-in one-time parties.',
            'Equipment maintenance scheduling, employee payroll, expenses, and printable account statements.',
            'Custom Chrome/Edge WhatsApp Web extension for streamlined invoice PDF sharing.'
        ],
        architecture: [
            '3-Layer ASP.NET Core MVC (PL / BLL / DAL) & RESTful ASP.NET Core Web API with EF Core and SQL Server.',
            'JWT Bearer & ASP.NET Identity RBAC (Manager, Sales, Accountant) with IntegrationTestSandbox verification.',
            'Modern React 19 + Vite + shadcn/ui + Recharts frontend module with Arabic RTL support.'
        ],
        tech: ['ASP.NET Core', 'EF Core', 'React 19', 'SQL Server', 'Tailwind CSS', 'JWT'],
        github: 'https://github.com/Abaza44/MaterialManagement_Final'
    },
    'credora': {
        title: 'Credora (UG-Bridge)',
        category: 'Full-Stack Web',
        image: 'assets/Screenshot%202026-02-20%20155932.png',
        summary: 'Full-stack SaaS marketplace ("Network of Trust") connecting verified industry experts with clients for paid 1-on-1 consultations, community posts, and peer networking.',
        features: [
            'Multi-role authentication (Client, Expert, Admin) powered by NextAuth and Demo Mode.',
            'Expert profiles featuring trust scores, hourly rates, specialization search, and verification badges.',
            '1-on-1 session scheduling with dual-party completion confirmation and reviews.',
            'Built-in social feed (posts, likes, comments), follower graph, notifications, and admin approval panel.'
        ],
        architecture: [
            'Next.js 16 App Router with React 19, TypeScript, and Route Handler APIs.',
            'Prisma ORM relational schema with SQLite dev persistence and Firebase Storage uploads.',
            'Tailwind CSS v4, shadcn/ui, Framer Motion, and Zustand state management.'
        ],
        tech: ['Next.js 16', 'TypeScript', 'Prisma', 'NextAuth', 'Tailwind v4', 'shadcn/ui'],
        github: 'https://github.com/Abaza44/ug-bridge'
    },
    'amun': {
        title: 'AMUN Fabrics & Weaves',
        category: 'Full-Stack Web',
        image: 'assets/preview-amun.svg',
        summary: 'Bilingual (EN/AR) B2B industrial textile manufacturing gateway and investor platform for AMUN Fabrics & Weaves in 10th of Ramadan City, built to convert European and North American nearshoring leads.',
        features: [
            'Interactive Three.js 3D facility showcase modeling an 8,000 m² two-story manufacturing hangar.',
            'Real Egypt road & port logistics map powered by Leaflet plus interactive global export corridor SVG.',
            'Full English/Arabic (LTR/RTL) localization with custom warp-and-weft design tokens.',
            'Schema-validated B2B Quote Builder backed by a Next.js API route and structured JSON-LD SEO.'
        ],
        architecture: [
            'Next.js 14 App Router, TypeScript, Tailwind CSS, Radix UI, and Framer Motion presets.',
            'React Hook Form + Zod validation pipeline for technical fabric and MOQ inquiries.',
            'Dedicated design-system token layer with custom Three.js and Leaflet interactive modules.'
        ],
        tech: ['Next.js 14', 'Three.js', 'Leaflet', 'RTL/LTR', 'TypeScript', 'Framer Motion']
    },
    'scraper': {
        title: 'B2B Lead Gen & Outreach Engine',
        category: 'Data & Automation',
        image: 'assets/Screenshot%202026-04-22%20235801.png',
        summary: 'Automated B2B company discovery, contact enrichment, and multi-channel outreach desktop suite designed to turn raw directories into validated, deduplicated outreach pipelines.',
        features: [
            'Multi-source company scraping (Google/DuckDuckGo, directories, Lusha, PDFs) with rate limiting.',
            'Automated website validation, email/phone extraction, fuzzy deduplication, and CSV/Excel export.',
            'Coordinated outreach workflows via Zoho SMTP email, WhatsApp Web, and LinkedIn.',
            'Desktop Tkinter operations console paired with a dark-themed Chart.js monthly analytics dashboard.'
        ],
        architecture: [
            'Modular Python pipeline separating scrapers, cleaners, deduplicators, and storage.',
            'Browser automation via Playwright, Selenium, Scrapling, BeautifulSoup4, and Pandas.',
            'Threaded process controller streaming real-time stdout/stderr logs to the desktop GUI.'
        ],
        tech: ['Python', 'Playwright', 'Selenium', 'Chart.js', 'Pandas', 'Tkinter'],
        github: 'https://github.com/Abaza44/Scraper'
    },
    'bookify': {
        title: 'Bookify',
        category: 'Full-Stack Web',
        image: 'assets/Screenshot%202025-12-12%20004257.png',
        summary: 'Full-stack hotel reservation platform engineered with Clean Architecture, allowing guests to discover rooms by dates and amenities while empowering staff through a complete Admin dashboard.',
        features: [
            'Dynamic room availability search with date-range validation, room types, and amenity filters.',
            'End-to-end reservation lifecycle, guest reviews, and automated booking confirmation codes.',
            'Integrated Stripe payment gateway plus simulated fallback gateway for testing.',
            'Dedicated Admin Area with occupancy KPIs, revenue charts, and booking management tables.'
        ],
        architecture: [
            'Clean Architecture solution split into Bookify.Core, Bookify.Infrastructure, Bookify.Tests, and Web.',
            'Generic Repository & Unit of Work patterns with Entity Framework Core and AutoMapper.',
            'ASP.NET Core 8 MVC with ASP.NET Identity and Bootstrap 5 responsive UI.'
        ],
        tech: ['ASP.NET 8 MVC', 'Clean Architecture', 'Stripe', 'EF Core 8', 'AutoMapper'],
        github: 'https://github.com/AhmedAshrafMosad/BookifyHotelReservationSystem.git'
    },
    'gamestore': {
        title: 'GameStore',
        category: 'Full-Stack Web',
        image: 'assets/preview-gamestore.svg',
        summary: 'Three-tier digital gaming e-commerce storefront supporting game browsing, publisher management, secure user accounts, shopping cart checkout, and real-time store updates.',
        features: [
            'Categorized game catalog with search, publisher portals, and user game library tracking.',
            'Persistent shopping cart and order processing integrated with PayPal checkout.',
            'Role-based Admin & Publisher dashboards for inventory and order administration.',
            'Real-time notification capabilities via SignalR and Light/Dark theme support.'
        ],
        architecture: [
            '3-Tier ASP.NET Core 8 MVC architecture (GameStore.DAL, GameStore.BLL, GameStore.PL).',
            'Entity Framework Core 9 with SQL Server migrations and automatic seeding.',
            'BCrypt password hashing, Cookie Authentication, and global UI exception filtering.'
        ],
        tech: ['ASP.NET 8 MVC', 'EF Core 9', 'PayPal', 'SignalR', 'BCrypt', 'SQL Server'],
        github: 'https://github.com/Abaza44/GameStore'
    }
};

// Interactive Category Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        projectCards.forEach(card => {
            const matches = selected === 'all' || card.dataset.category === selected;
            if (matches) {
                card.classList.remove('is-hidden');
                card.classList.add('visible');
            } else {
                card.classList.add('is-hidden');
            }
        });
    });
});

// Project Details Modal Logic
const modalOverlay = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalDismiss = document.getElementById('modal-dismiss');
const modalImage = document.getElementById('modal-image');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalFeatures = document.getElementById('modal-features');
const modalArchitecture = document.getElementById('modal-architecture');
const modalTech = document.getElementById('modal-tech');
const modalGithub = document.getElementById('modal-github');

function openProjectModal(projectId) {
    const project = PROJECTS_DATA[projectId];
    if (!project || !modalOverlay) return;

    modalImage.src = project.image;
    modalImage.alt = `${project.title} Preview`;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalFeatures.innerHTML = project.features.map(item => `<li>${item}</li>`).join('');
    modalArchitecture.innerHTML = project.architecture.map(item => `<li>${item}</li>`).join('');
    modalTech.innerHTML = project.tech.map(tag => `<span>${tag}</span>`).join('');

    if (project.github) {
        modalGithub.href = project.github;
        modalGithub.classList.remove('is-hidden');
    } else {
        modalGithub.removeAttribute('href');
        modalGithub.classList.add('is-hidden');
    }

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

document.querySelectorAll('.details-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProjectModal(btn.dataset.projectId);
    });
});

projectCards.forEach(card => {
    const media = card.querySelector('.project-media');
    const title = card.querySelector('.project-title');
    const id = card.dataset.projectId;
    if (media) media.addEventListener('click', () => openProjectModal(id));
    if (title) title.addEventListener('click', () => openProjectModal(id));
});

if (modalClose) modalClose.addEventListener('click', closeProjectModal);
if (modalDismiss) modalDismiss.addEventListener('click', closeProjectModal);

if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeProjectModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
        closeProjectModal();
    }
});
