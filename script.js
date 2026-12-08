const navbar=document.querySelector('.navbar');
const navToggle=document.querySelector('.nav-toggle');
const navLinks=document.querySelector('.nav-links');

navToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','Open navigation')}));
function updateNav(){navbar.classList.toggle('scrolled',window.scrollY>20)}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
const sections=[...document.querySelectorAll('main section[id]')];
const navItems=[...document.querySelectorAll('.nav-links a')];
const navObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navItems.forEach(item=>item.classList.toggle('active',item.getAttribute('href')===`#${entry.target.id}`))}),{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>navObserver.observe(section));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));

const filterButtons=document.querySelectorAll('.project-filters button');
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>item.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.story-project[data-category],.mini-project[data-category]').forEach(project=>project.hidden=filter!=='all'&&project.dataset.category!==filter)}));

const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const node=entry.target;const target=Number(node.dataset.count);const suffix=node.dataset.suffix||'';const start=performance.now();const duration=1100;function step(now){const progress=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-progress,3);node.textContent=`${Math.round(target*eased)}${suffix}`;if(progress<1)requestAnimationFrame(step)}requestAnimationFrame(step);counterObserver.unobserve(node)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(counter=>counterObserver.observe(counter));

const lightbox=document.querySelector('.lightbox');
const lightboxImage=lightbox.querySelector('figure img');
const lightboxCaption=lightbox.querySelector('figcaption');
const lightboxCount=lightbox.querySelector('.lightbox-count');
let galleryItems=[];let galleryIndex=0;let touchStartX=0;
function showGalleryItem(index){galleryIndex=(index+galleryItems.length)%galleryItems.length;const button=galleryItems[galleryIndex];const img=button.querySelector('img');lightboxImage.src=img.currentSrc||img.src;lightboxImage.alt=img.alt;lightboxCaption.textContent=img.alt;lightboxCount.textContent=`${galleryIndex+1} / ${galleryItems.length}`;lightbox.querySelector('.lightbox-prev').disabled=galleryItems.length<2;lightbox.querySelector('.lightbox-next').disabled=galleryItems.length<2}
document.querySelectorAll('.gallery-image[data-gallery]').forEach(button=>button.addEventListener('click',()=>{const group=button.dataset.gallery;galleryItems=[...document.querySelectorAll(`.gallery-image[data-gallery="${group}"]`)];galleryIndex=Number(button.dataset.index);showGalleryItem(galleryIndex);lightbox.showModal()}));
lightbox.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>showGalleryItem(galleryIndex-1));
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>showGalleryItem(galleryIndex+1));
lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close()});
lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft')showGalleryItem(galleryIndex-1);if(event.key==='ArrowRight')showGalleryItem(galleryIndex+1)});
lightbox.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].screenX},{passive:true});
lightbox.addEventListener('touchend',event=>{const delta=event.changedTouches[0].screenX-touchStartX;if(Math.abs(delta)>45)showGalleryItem(galleryIndex+(delta<0?1:-1))},{passive:true});

// Discover repository imagery at runtime so newly added map exports appear without editing the gallery markup.
async function discoverProjectImagery(){try{const response=await fetch('https://api.github.com/repos/mbeautz/michaelbeautz/git/trees/master?recursive=1');if(!response.ok)return;const data=await response.json();const images=(data.tree||[]).filter(file=>file.type==='blob'&&/\.(?:png|jpe?g|webp|tif|tiff)$/i.test(file.path)&&!/1721591411146/i.test(file.path));if(!images.length)return;const gallery=document.querySelector('[data-gallery-group="canal"] .gallery-grid');for(const file of images){if(gallery.querySelector(`img[src$="${encodeURIComponent(file.path)}"]`))continue;const button=document.createElement('button');button.type='button';button.className='gallery-image';button.dataset.gallery='canal';button.dataset.index=String(gallery.querySelectorAll('.gallery-image').length+1);button.setAttribute('aria-label',`Open ${file.path} from project imagery`);const image=document.createElement('img');image.src=`https://raw.githubusercontent.com/mbeautz/michaelbeautz/master/${file.path.split('/').map(encodeURIComponent).join('/')}`;image.alt=file.path.split('/').pop().replace(/[-_]/g,' ');image.loading='lazy';button.append(image);gallery.append(button);button.addEventListener('click',()=>{galleryItems=[...document.querySelectorAll('.gallery-image[data-gallery="canal"]')];galleryIndex=Number(button.dataset.index);showGalleryItem(galleryIndex);lightbox.showModal()})}}catch(error){console.info('Repository image discovery is unavailable; curated map imagery remains available.',error)}}
discoverProjectImagery();
document.getElementById('year').textContent=new Date().getFullYear();
