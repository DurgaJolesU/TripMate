const places = [
  {title:"Padmanabhaswamy Temple",slug:"padmanabhaswamy-temple",url:"places/p1.html",img:"https://imageio.forbes.com/blogs-images/jimdobson/files/2016/05/Sree_Padmanabhaswamy_Temple.jpg?height=459&width=711&fit=bounds",preview:"Temple in Thiruvananthapuram.",category:"Temple"},
  {title:"Thrissur Zoo",slug:"thrissur-zoo",url:"places/p2.html",img:"https://upload.wikimedia.org/wikipedia/commons/0/04/Thrissur_Museum_and_zoo_-_Dec2011-_0215.JPG",preview:"Visitor loop, aviary, big cats, rainforest zone.",category:"Zoo"},
  {title:"Tiruchendur Murugan Temple",slug:"tiruchendur-murugan-temple",url:"places/p3.html",img:"https://kanyakumaritourism.in/images/places-to-visit/headers/thiruchendur-murugan-temple-kanyakumari-tourism-entry-fee-timings-holidays-reviews-headerjpg.jpg",preview:"Blueprint-based temple guide.",category:"Temple"},
  {title:"Tanjavur (Thanjavur)",slug:"tanjavur",url:"places/p4.html",img:"https://www.goldentriangletour.com/userfiles/47cd6a11a4181cf7e04e91e12c67396e_1817.jpg",preview:"Brihadeeswarar layout, visitor route.",category:"Heritage"},
  {title:"Pandalam Palace",slug:"pandalam-palace",url:"places/p5.html",img:"https://stappbldrprod.blob.core.windows.net/appbuilder/keralamorg/contentattached/6fcf6f5e-5893-4074-940e-461ed4e158ed.jpg",preview:"Palace walkthrough and shrine.",category:"Palace"},
  {title:"Tirupati Sri Venkateswara Temple",slug:"tirupati-sri-venkateswara-temple",url:"places/p6.html",img:"https://dseventsco.in/wp-content/uploads/2019/07/tirupathi.jpg",preview:"Detailed darshan route.",category:"Temple"},
  {title:"Teak Museum",slug:"teak-museum",url:"places/p7.html",img:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Teak_museum_nilambur.jpg/1280px-Teak_museum_nilambur.jpg",preview:"Gallery walkthrough.",category:"Museum"},
  {title:"Nilambur Kovilakam",slug:"nilambur-kovilakam",url:"places/p8.html",img:"https://www.keralatourism.org/_next/image/?url=http%3A%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Ftablet%2Fshakthan-thampuran-palace-1728557985_b9cf90364ec78e9a6f78.webp&w=1920&q=75",preview:"Royal mansion tour.",category:"Palace"},
  {title:"Madurai Meenakshi Amman Temple",slug:"madurai-meenakshi-amman-temple",url:"places/p9.html",img:"https://sanatanajourney.com/wp-content/uploads/2025/03/Madurai-Meenakshi-Amman-Temple-Features.jpg",preview:"Twin sanctums, gopurams, mandapams.",category:"Temple"},
  {title:"Krishnapuram Palace",slug:"krishnapuram-palace",url:"places/p10.html",img:"https://trip2kerala.com/wp-content/uploads/2021/11/krishnapurampalace4.jpg",preview:"Palace route, mural, ponds.",category:"Palace"}
];

function renderGrid(list) {
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => { window.location = p.url; };
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3>
        <p><em>${p.category}</em></p>
        <p>${p.preview}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

function applyFilters() {
  const q = document.getElementById('search').value.toLowerCase();
  const cat = document.getElementById('category').value;
  const filtered = places.filter(p =>
    (cat === 'all' || p.category === cat) &&
    (p.title.toLowerCase().includes(q) || p.preview.toLowerCase().includes(q))
  );
  renderGrid(filtered);
}

document.getElementById('search').addEventListener('input', applyFilters);
document.getElementById('category').addEventListener('change', applyFilters);

// initial render
renderGrid(places);
