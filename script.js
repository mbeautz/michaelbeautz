const navbar=document.querySelector('.navbar');
const navToggle=document.querySelector('.nav-toggle');
const navLinks=document.querySelector('.nav-links');

navToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');document.body.classList.toggle('menu-open',open)});

navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Open navigation');document.body.classList.remove('menu-open')}));

function updateNav(){navbar.classList.toggle('scrolled',window.scrollY>20)}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();

const sections=[...document.querySelectorAll('main section[id]')];
const navItems=[...document.querySelectorAll('.nav-links a')];
const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navItems.forEach(item=>item.classList.toggle('active',item.getAttribute('href')===`#${entry.target.id}`))}})},{rootMargin:'-25% 0px -65%',threshold:0});
sections.forEach(section=>navObserver.observe(section));

const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));

const filterButtons=document.querySelectorAll('.project-filters button');
const projectCards=document.querySelectorAll('.project-card[data-category]');
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>item.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;projectCards.forEach(card=>{card.classList.toggle('hidden',filter!=='all'&&card.dataset.category!==filter)})}));

document.getElementById('year').textContent=new Date().getFullYear();
