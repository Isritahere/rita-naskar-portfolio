const photos=[{"src": "assets/images/portrait-01.webp", "caption": "Poise, held in the quiet between frames.", "original": "IMG_6976.JPG.jpeg", "category": "Editorial"}, {"src": "assets/images/portrait-02.webp", "caption": "An unhurried moment at the table.", "original": "IMG_6980.JPG.jpeg", "category": "Editorial"}, {"src": "assets/images/portrait-03.webp", "caption": "Stillness with a little edge.", "original": "IMG_6975.JPG.jpeg", "category": "Editorial"}, {"src": "assets/images/portrait-04.webp", "caption": "Lines, light, and quiet confidence.", "original": "IMG_6979.JPG.jpeg", "category": "Editorial"}, {"src": "assets/images/portrait-05.webp", "caption": "Finding the frame beyond the pose.", "original": "IMG_6974.JPG.jpeg", "category": "Editorial"}, {"src": "assets/images/portrait-06.webp", "caption": "Evening light, a softer silhouette.", "original": "WhatsApp Image 2026-12-10 at 2.50.17 PM.jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-07.webp", "caption": "An ode to detail and occasion.", "original": "WhatsApp Image 2026-12-10 at 2.50.15 PM (1).jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-08.webp", "caption": "Close enough to catch the character.", "original": "WhatsApp Image 2026-12-10 at 2.50.09 PM.jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-09.webp", "caption": "Soft structure, natural movement.", "original": "WhatsApp Image 2026-12-10 at 2.50.12 PM.jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-10.webp", "caption": "A study in light and reflection.", "original": "WhatsApp Image 2026-12-10 at 2.50.10 PM (1).jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-11.webp", "caption": "Waterline, shadow, and form.", "original": "WhatsApp Image 2026-12-10 at 2.44.09 PM.jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-12.webp", "caption": "A candid frame with a little warmth.", "original": "WhatsApp Image 2026-12-10 at 2.50.10 PM.jpeg", "category": "Portrait"}, {"src": "assets/images/portrait-13.webp", "caption": "Golden light, unguarded and easy.", "original": "WhatsApp Image 2026-12-10 at 2.50.13 PM.jpeg", "category": "Portrait"},{"src": "assets/images/portrait-14.webp", "caption": "A little drama in light and shadow.", "original": "WhatsApp Image 2026-12-13 at 1.52.28 PM.webp", "category": "Editorial"}, {"src": "assets/images/portrait-15.webp", "caption": "A closer study in confidence.", "original": "WhatsApp Image 2026-12-13 at 1.52.27 PM (2).webp", "category": "Editorial"}, {"src": "assets/images/portrait-16.webp", "caption": "Texture, detail, and a quiet statement.", "original": "WhatsApp Image 2026-12-13 at 1.52.27 PM (1).webp", "category": "Editorial"}, {"src": "assets/images/portrait-17.webp", "caption": "An editorial frame with effortless poise.", "original": "WhatsApp Image 2026-12-13 at 1.52.27 PM.webp", "category": "Editorial"}];
const gallery=document.querySelector("#gallery");
const lightbox=document.querySelector(".lightbox");
const lightboxImage=lightbox.querySelector("img");
const lightboxCaption=lightbox.querySelector("figcaption");
const lightboxCount=lightbox.querySelector(".lightbox-count");
let visiblePhotos=[...photos];
let currentIndex=0;
function renderGallery(filter="all"){
  visiblePhotos=photos.filter(p=>filter==="all"||p.category===filter);
  gallery.innerHTML=visiblePhotos.map((p,i)=>`<figure class="gallery-card" data-index="${i}"><img src="${p.src}" alt="Rita Naskar — ${p.caption}" loading="lazy"><figcaption>${p.caption}<span>${String(i+1).padStart(2,"0")} / ${String(visiblePhotos.length).padStart(2,"0")}</span></figcaption></figure>`).join("");
  observeCards();
}
let observer;
function observeCards(){
  if(observer) observer.disconnect();
  observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.08});
  document.querySelectorAll(".gallery-card").forEach(card=>observer.observe(card));
}
function showPhoto(index){
  if(!visiblePhotos.length)return;
  currentIndex=(index+visiblePhotos.length)%visiblePhotos.length;
  const p=visiblePhotos[currentIndex];
  lightboxImage.src=p.src;lightboxImage.alt=`Rita Naskar — ${p.caption}`;
  lightboxCaption.textContent=p.caption;
  lightboxCount.textContent=`${String(currentIndex+1).padStart(2,"0")} / ${String(visiblePhotos.length).padStart(2,"0")}`;
}
function openLightbox(index){showPhoto(index);lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";lightbox.querySelector(".lightbox-close").focus()}
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.style.overflow=""}
gallery.addEventListener("click",e=>{const card=e.target.closest(".gallery-card");if(card)openLightbox(Number(card.dataset.index))});
lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click",()=>showPhoto(currentIndex-1));
lightbox.querySelector(".lightbox-next").addEventListener("click",()=>showPhoto(currentIndex+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closeLightbox();if(e.key==="ArrowLeft")showPhoto(currentIndex-1);if(e.key==="ArrowRight")showPhoto(currentIndex+1)});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");btn.classList.add("active");renderGallery(btn.dataset.filter)}));
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}));
const topButton=document.querySelector(".back-to-top");
window.addEventListener("scroll",()=>topButton.classList.toggle("show",window.scrollY>650),{passive:true});
topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
renderGallery();
