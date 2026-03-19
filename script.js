const rooms = [
  {
    name:"Standard Room",price:210,
    desc:"Cozy and modern, this room offers essential amenities for a comfortable stay, perfect for solo travellers or couples seeking relaxation.",
    img:"https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    imgs:["https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80","https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"],
    specs:[
      {icon:"area",label:"Room Size 28 M²"},{icon:"view",label:"Street View"},
      {icon:"bed",label:"1 King Bed"},{icon:"smoke",label:"Smoking — NO"},
      {icon:"guests",label:"2 Adults – 1 Child"},{icon:"food",label:"Breakfast — YES"}
    ]
  },
  {
    name:"Deluxe Room",price:320,
    desc:"Spacious and elegantly furnished, the Deluxe Room offers city panoramas and premium amenities for a truly indulgent stay.",
    img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    imgs:["https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80","https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80"],
    specs:[
      {icon:"area",label:"Room Size 42 M²"},{icon:"view",label:"City View"},
      {icon:"bed",label:"1 King Bed"},{icon:"smoke",label:"Smoking — NO"},
      {icon:"guests",label:"2 Adults – 2 Children"},{icon:"food",label:"Breakfast — YES"}
    ]
  },
  {
    name:"Junior Suite",price:480,
    desc:"Our Junior Suite offers a separate living area, premium furnishings, and floor-to-ceiling windows with breathtaking views.",
    img:"https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
    imgs:["https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80","https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"],
    specs:[
      {icon:"area",label:"Room Size 65 M²"},{icon:"view",label:"Panoramic View"},
      {icon:"bed",label:"1 King Bed + Sofa"},{icon:"smoke",label:"Smoking — NO"},
      {icon:"guests",label:"2 Adults – 2 Children"},{icon:"food",label:"Breakfast — YES"}
    ]
  },
  {
    name:"Presidential Suite",price:950,
    desc:"The ultimate in luxury — a full apartment-style suite with private terrace, butler service, and exclusive amenities.",
    img:"https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    imgs:["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80","https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&q=80"],
    specs:[
      {icon:"area",label:"Room Size 120 M²"},{icon:"view",label:"Private Terrace"},
      {icon:"bed",label:"2 King Beds"},{icon:"smoke",label:"Smoking — NO"},
      {icon:"guests",label:"4 Adults – 2 Children"},{icon:"food",label:"Full Board — YES"}
    ]
  }
];

const specIcons={
  area:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
  view:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  bed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7v11M21 7v11M3 12h18M6 7h12a2 2 0 012 2v1H4V9a2 2 0 012-2z"/></svg>',
  smoke:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8h1a4 4 0 010 8h-1M2 17h16v3H2z"/><path d="M22 8v3"/><line x1="1" y1="1" x2="23" y2="23" stroke-width="1.5"/></svg>',
  guests:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/><path d="M16 3a4 4 0 010 8M21 21v-2a4 4 0 00-3-3.85"/></svg>',
  food:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zM6 1v3M10 1v3M14 1v3"/></svg>'
};

let currentRoom=0;

function renderRooms(){
  const r=rooms[currentRoom];
  document.getElementById('roomCards').innerHTML=`
    <div class="room-card">
      <div class="room-info">
        <div class="room-price">From <sup>$</sup><strong>${r.price}</strong><sub>/NIGHT</sub></div>
        <div class="room-name">${r.name}</div>
        <div class="room-desc">${r.desc}</div>
        <div class="room-specs">${r.specs.map(s=>`
          <div class="spec-item">${specIcons[s.icon]||''}<span>${s.label}</span></div>
        `).join('')}</div>
        <div class="room-actions">
          <button class="btn-book" onclick="openBookingModal('${r.name}')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            BOOK NOW
          </button>
          <button class="btn-view" onclick="openRoomModal(${currentRoom})">VIEW ROOM &nbsp;→</button>
        </div>
      </div>
      <div class="room-img-wrap">
        <img src="${r.img}" alt="${r.name}" loading="lazy"/>
      </div>
    </div>`;
  const dots=document.getElementById('sliderDots');
  dots.innerHTML=rooms.map((_,i)=>`<div class="slider-dot${i===currentRoom?' active':''}" onclick="goRoom(${i})"></div>`).join('');
}

function changeRoom(dir){
  currentRoom=(currentRoom+dir+rooms.length)%rooms.length;
  renderRooms();
}
function goRoom(i){currentRoom=i;renderRooms()}

// Hero slides
const heroBgs=[
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1920&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=80"
];
let heroIdx=0;
function changeHeroSlide(dir){
  heroIdx=(heroIdx+dir+heroBgs.length)%heroBgs.length;
  document.getElementById('heroBg').style.backgroundImage=`url('${heroBgs[heroIdx]}')`;
}

// Modals
function openBookingModal(roomName){
  const m=document.getElementById('bookingModal');
  document.getElementById('bookingForm').style.display='block';
  document.getElementById('bookingSuccess').style.display='none';
  if(roomName){
    const sel=document.getElementById('roomSelect');
    for(let i=0;i<sel.options.length;i++){
      if(sel.options[i].text.includes(roomName)){sel.selectedIndex=i;break}
    }
  }
  const today=new Date();
  const tom=new Date(today);tom.setDate(tom.getDate()+1);
  document.getElementById('checkin').value=today.toISOString().split('T')[0];
  document.getElementById('checkout').value=tom.toISOString().split('T')[0];
  m.classList.add('open');
}
function closeModal(id){document.getElementById(id).classList.remove('open')}
function openVideoModal(){document.getElementById('videoModal').classList.add('open')}
function openRoomModal(idx){
  const r=rooms[idx];
  document.getElementById('roomModalContent').innerHTML=`
    <div class="modal-title">${r.name}</div>
    <div class="modal-sub">LARITA LUXURY HOTEL</div>
    <div class="room-modal-imgs">
      ${r.imgs.map(i=>`<img src="${i}" alt="${r.name}"/>`).join('')}
    </div>
    <div class="room-modal-price">$${r.price}<span style="font-size:1rem;color:var(--muted)"> / night</span></div>
    <p style="font-size:0.82rem;color:var(--muted);line-height:1.7;margin:0.5rem 0 1rem">${r.desc}</p>
    <div class="room-modal-specs">${r.specs.map(s=>`
      <div class="room-modal-spec">${specIcons[s.icon]||''}<span>${s.label}</span></div>
    `).join('')}</div>
    <button class="form-submit" style="margin-top:1.5rem" onclick="closeModal('roomModal');openBookingModal('${r.name}')">BOOK THIS ROOM</button>
  `;
  document.getElementById('roomModal').classList.add('open');
}

function confirmBooking(){
  document.getElementById('bookingForm').style.display='none';
  document.getElementById('bookingSuccess').style.display='block';
  document.getElementById('confNum').textContent=Math.floor(100000+Math.random()*900000);
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(el=>{
  el.addEventListener('click',e=>{if(e.target===el)el.classList.remove('open')});
});

// Mobile menu
function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('menuOverlay').classList.toggle('open');
}

// Navbar scroll
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  nav.classList.toggle('scrolled',window.scrollY>60);
  // Parallax hero
  const bg=document.getElementById('heroBg');
  if(bg) bg.style.transform=`scale(1.05) translateY(${window.scrollY*0.2}px)`;
});

// Intersection observer for fade-up
const obs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:0.12});
document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el));

// Init
renderRooms();

// Set date min
const today=new Date().toISOString().split('T')[0];
document.getElementById('checkin').min=today;
document.getElementById('checkout').min=today;