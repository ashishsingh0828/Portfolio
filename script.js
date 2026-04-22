// ============ PROJECTS DATA ============
const projects = [
  {
    image: 'https://upasnafarm.com/assets/logo-Cn58yufa.png',
    category: 'Dairy / Organic Products',
    title: 'A2 Ghee & Cold Pressed Oils Store',
    desc: 'Farm-based ecommerce platform offering pure A2 ghee, organic dairy products, and cold-pressed oils for healthy living.',
    link: 'https://upasnafarm.com/'
  },
  {
    image: 'https://churchlive.app/favicon.ico',
    category: 'Faith Community / Social Platform',
    title: 'Church Community & Events Platform',
    desc: 'A mobile-first Christian social platform for churches with events, community groups, Bible access, announcements, and global believer connections.',
    link: 'https://churchlive.app/'
  },
  {
    image: 'https://kidzmart.in/assets/images/logo-dark.png',
    category: 'Kids Ecommerce',
    title: 'Kids Products Shopping Platform',
    desc: 'Online ecommerce platform focused on children’s products, shopping management, and product analytics.',
    link: 'https://kidzmart.in/'
  },
  {
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg_W0Nqis-eiu6GrpiXd-O1g0w3bcnlvP_gQ&s',
    category: 'IT Agency',
    title: 'Web Development & Digital Solutions',
    desc: 'Professional IT services website offering web development, UI/UX, SEO, and digital transformation solutions.',
    link: 'https://www.crystalwebtechnology.com/'
  },
  {
    image: 'https://rajhansev.in/wp-content/uploads/2021/07/rajhans-logo.svg',
    category: 'Business Website',
    title: 'Corporate Business Website',
    desc: 'Professional business website showcasing services, company profile, and digital brand presence.',
    link: 'https://rajhansev.in/'
  },
  {
    image: 'https://eld.care/healthcare/assets/img/logo.webp',
    category: 'Healthcare',
    title: 'Healthcare Booking & Consultation',
    desc: 'Online healthcare platform for clinic bookings, consultations, patient scheduling, and telehealth support.',
    link: 'https://eld.care/healthcare/'
  },
  {
    image: 'https://grbathla.com/wp-content/uploads/2020/12/logo_grb.png',
    category: 'Education',
    title: 'Educational Learning Platform',
    desc: 'Learning-focused platform offering educational resources, study material, and academic product services.',
    link: 'https://grbathla.com/'
  },
  {
    image: 'https://lgssolutions.in/wp-content/uploads/2024/04/logo.png',
    category: 'Interior Design',
    title: 'Home Interior Design Studio',
    desc: 'Interior design website offering modular home solutions, custom decor planning, and space optimization.',
    link: 'https://lgssolutions.in/'
  },
  {
    image: 'https://promptpack.com/wp-content/uploads/2021/08/logo-1.jpg',
    category: 'Logistics / Shipping',
    title: 'Packaging & Shipping Services',
    desc: 'Professional shipping and package logistics platform for business delivery and packaging solutions.',
    link: 'https://promptpack.com/'
  },
  {
    image: 'https://logo.clearbit.com/saiyanhealth.com',
    category: 'Health & Yoga',
    title: 'Yoga & Wellness Platform',
    desc: 'Wellness and yoga-based health platform focused on physical fitness, mindfulness, and healthy lifestyle routines.',
    link: 'https://saiyanhealth.com/'
  },
  {
    image: 'https://romee.in/cdn/shop/files/ROMEE.in_Logo-removebg-preview_190x.png?v=1720117964',
    category: 'Furniture & Home Decor',
    title: 'Furniture, Curtains & Decor Store',
    desc: 'Home furniture and interior decor ecommerce platform specializing in curtains, room styling, and decor products.',
    link: 'https://romee.in/'
  },
  {
    image: 'https://jstorhouseofcosmetics.com/wp-content/uploads/2021/07/jstor-logo.png',
    category: 'Beauty & Cosmetics',
    title: 'Hair Oil & Beauty Care Brand',
    desc: 'Cosmetics and personal care platform focused on herbal hair oil, skin wellness, and beauty products.',
    link: 'https://jstorhouseofcosmetics.com/'
  },
  {
  image: 'https://allthingshome.co.in/wp-content/uploads/2021/10/home_logo.png',
  category: 'Home Decor',
  title: 'Home Decor & Interior Products',
  desc: 'Online home decor platform offering stylish interior products, furnishing solutions, and decorative essentials for modern living spaces.',
  link: 'https://allthingshome.co.in/'
},
{
  image: 'https://fairprintindia.com/wp-content/uploads/2020/09/fair-logo-updates.png',
  category: 'Printing Services',
  title: 'Commercial Printing Solutions',
  desc: 'Professional printing services platform providing packaging, label printing, promotional material, and commercial print solutions.',
  link: 'https://fairprintindia.com/'
},
{
  image: 'https://www.csbhospital.com/assets/csb_logo-Bcvixzuy.jpg',
  category: 'Healthcare',
  title: 'Hospital & Medical Services Website',
  desc: 'Healthcare website offering hospital services, medical consultations, diagnostics, and patient care information.',
  link: 'https://www.csbhospital.com/'
},

  {
    image: 'https://saviourboilers.com/assets/images/LOGO.svg',
    category: 'Industrial Boiler Services',
    title: 'Boiler Manufacturing & Service Website',
    desc: 'Industrial boiler solutions website for manufacturing, servicing, installation, and maintenance support.',
    link: 'https://saviourboilers.com/'
  },
  {
    image: 'https://www.ktmprint.com/static/assets/images/0001.jpg',
    category: 'Printing / Branding',
    title: 'Custom Print & Branding Solutions',
    desc: 'Professional print and branding website offering customized printing solutions, packaging, labels, and business promotional materials.',
    link: 'https://print.ktm.com/'
  },
  {
    image: 'https://th.bing.com/th/id/OIP.Zg-Xzm0_jrhXe-XddhElMgAAAA?w=196&h=229&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3',
    category: 'Healthcare Infrastructure',
    title: 'Hospital Door & OT Solutions',
    desc: 'Manufacturer and supplier of hospital OT doors, hermetically sealed sliding doors, lead-lined doors, and healthcare infrastructure solutions.',
    link: 'https://venusmeddoor.com/'
  }
];



const INITIAL_COUNT = 6;
let currentCount = INITIAL_COUNT;

const grid = document.getElementById('projectsGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreText = document.getElementById('loadMoreText');

function renderProjects() {
  grid.innerHTML = '';
  const visible = projects.slice(0, currentCount);
  visible.forEach((p, idx) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.style.transitionDelay = `${Math.min(idx, 6) * 60}ms`;
   card.innerHTML = `
  <div class="project-media">
    <img 
      src="${p.image}" 
      alt="${p.title}" 
      class="project-image"
      onerror="this.src='https://via.placeholder.com/150?text=No+Image'"
    />
  </div>

  <div class="project-body">
    <div class="project-category">${p.category}</div>
    <h3 class="project-title">${p.title}</h3>
    <p class="project-desc">${p.desc}</p>

    <a href="${p.link}" class="project-link">
      View Project
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="7" y1="17" x2="17" y2="7"/>
        <polyline points="7 7 17 7 17 17"/>
      </svg>
    </a>
  </div>
`;

    grid.appendChild(card);
  });

  // Reveal with stagger
  requestAnimationFrame(() => {
    document.querySelectorAll('.project-card').forEach(c => c.classList.add('show'));
  });

  // Toggle button
  if (currentCount >= projects.length) {
    loadMoreText.textContent = 'Show Less';
    loadMoreBtn.querySelector('svg').style.transform = 'rotate(180deg)';
  } else {
    loadMoreText.textContent = 'Load More Projects';
    loadMoreBtn.querySelector('svg').style.transform = 'rotate(0deg)';
  }
}

loadMoreBtn.addEventListener('click', () => {
  if (currentCount >= projects.length) {
    currentCount = INITIAL_COUNT;
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    currentCount = projects.length;
  }
  renderProjects();
});

renderProjects();

// ============ THEME TOGGLE ============
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.remove('dark');
  body.classList.add('light');
}
themeToggle.addEventListener('click', () => {
  if (body.classList.contains('dark')) {
    body.classList.remove('dark');
    body.classList.add('light');
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.remove('light');
    body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
});

// ============ NAVBAR SCROLL ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ============ MOBILE MENU ============
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ============ REVEAL ON SCROLL ============
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => io.observe(el));

// ============ CURSOR GLOW ============
const glow = document.getElementById('cursorGlow');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX, glowY = mouseY;
window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
});
function animateGlow() {
  glowX += (mouseX - glowX) * 0.12;
  glowY += (mouseY - glowY) * 0.12;
  glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateGlow);
}
animateGlow();

// ============ FOOTER YEAR ============
document.getElementById('year').textContent = new Date().getFullYear();
