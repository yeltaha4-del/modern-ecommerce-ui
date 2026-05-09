/* =========================================================
   ÜRÜNLER (örnek veriler)
   ========================================================= */
const products = [ // Ürünlerin tutulduğu dizi
  { id: 1, name: "Kablosuz Kulaklık", category: "elektronik", price: 299, description: "Yüksek kaliteli kablosuz kulaklık, uzun pil ömrü ile.", image: "resimler/image0.jpg" },

  { id: 2, name: "Erkek T-Shirt", category: "giyim", price: 59, description: "Pamuklu rahat erkek t-shirt.", image: "resimler/image1.jpg" },

  { id: 3, name: "Roman Kitabı", category: "kitap", price: 40, description: "Popüler bir roman, keyifle okuyun.", image: "resimler/image2.jpg" },

  { id: 4, name: "Akıllı Saat", category: "elektronik", price: 1200, description: "Adım sayar, nabız ölçer ve daha fazlası.", image: "resimler/image3.jpg" },

  { id: 5, name: "Kadın Bluz", category: "giyim", price: 89, description: "Şık ve rahat kadın bluz.", image: "resimler/image4.jpg" },

  { id: 6, name: "Programlama Kitabı", category: "kitap", price: 75, description: "Yazılım öğrenmek isteyenlere temel kaynak.", image: "resimler/image5.jpg" },

  { id: 7, name: "Bluetooth Hoparlör", category: "elektronik", price: 399, description: "Suya dayanıklı, taşınabilir hoparlör.", image: "resimler/image6.jpg" },

  { id: 8, name: "Kulak Üstü Kulaklık", category: "elektronik", price: 549, description: "Gürültü engelleme özellikli.", image: "resimler/image7.jpg" },

  { id: 9, name: "Kadın Mont", category: "giyim", price: 799, description: "Kışlık sıcak tutan mont.", image: "resimler/image8.jpg" },

  { id: 10, name: "Erkek Kot Pantolon", category: "giyim", price: 329, description: "Rahat kesim, dayanıklı kumaş.", image: "resimler/image9.jpg" },

  { id: 11, name: "Kişisel Gelişim", category: "kitap", price: 95, description: "Motivasyon ve verimlilik için pratik öneriler.", image: "resimler/image10.jpg" },

  { id: 12, name: "Bilim Kurgu", category: "kitap", price: 60, description: "Gerilim dolu bilim kurgu romanı.", image: "resimler/image11.jpg" },
];
// Ürün listesi bitişi

/* =========================================================
   DOM ELEMENTLERİ
   ========================================================= */
const productListEl     = document.getElementById('product-list'); // Ürünlerin listeleneceği alan
const filterButtons     = document.querySelectorAll('.filter-btn'); // Kategori filtre butonları
const modal             = document.getElementById('product-modal'); // Modal pencere
const modalCloseBtn     = document.getElementById('modal-close'); // Modal kapatma butonu
const modalTitle        = document.getElementById('modal-title'); // Modal başlığı
const modalImage        = document.getElementById('modal-image'); // Modal resmi
const modalDescription  = document.getElementById('modal-description'); // Modal açıklaması
const modalPrice        = document.getElementById('modal-price'); // Modal fiyat bilgisi
const modalAddCartBtn   = document.getElementById('modal-add-cart'); // Sepete ekle butonu (modal içi)

const cartBtn           = document.getElementById('cart-btn'); // Sepet açma butonu
const cartCountEl       = document.getElementById('cart-count'); // Sepetteki ürün sayısını gösterir
const cartSection       = document.getElementById('cart-section'); // Sepet paneli
const cartItemsList     = document.getElementById('cart-items-list'); // Sepet ürünleri listesi
const closeCartBtn      = document.getElementById('close-cart-btn'); // Sepeti kapatma butonu
const cartTotalEl       = document.getElementById('cart-total'); // Sepet toplam fiyatı
const searchInput       = document.getElementById('search-input'); // Arama kutusu

/* =========================================================
   STATE (localStorage ile kalıcı)
   ========================================================= */
const STORAGE_CART_KEY = 'kodsende_cart'; // localStorage için anahtar

// Sepet
let cart = loadCart(); // Sayfa açıldığında sepeti yükle

/* =========================================================
   localStorage Yardımcı Fonksiyonlar
   ========================================================= */
function loadCart(){ // Sepeti localStorage’den yükler
  try{
    const raw = localStorage.getItem(STORAGE_CART_KEY); // localStorage’den veriyi al
    return raw ? JSON.parse(raw) : {}; // Eğer varsa JSON’a çevir, yoksa boş nesne döndür
  }catch(e){ return {}; } // Hata olursa boş nesne döndür
}
function saveCart(){ // Sepeti localStorage’ye kaydeder
  localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart)); // Nesneyi JSON’a çevirip kaydet
}

/* =========================================================
   Ürünleri Listele
   ========================================================= */
function displayProducts(list){ // Ürünleri ekrana basar
  productListEl.innerHTML = ''; // Önceki ürünleri temizle

  list.forEach(product=>{ // Listeyi döngüyle gez
    const card = document.createElement('div'); // Ürün kartı div’i oluştur
    card.className = 'product-card'; // CSS sınıfı ekle

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}"/>
      <h3>${product.name}</h3>
      <p class="price">${product.price}₺</p>
      <div class="card-buttons">
        <button class="detail-btn" data-id="${product.id}">Detayları Gör</button>
        <button class="add-btn" data-id="${product.id}">Sepete Ekle</button>
      </div>
    `;

    // "Detayları Gör" butonu
    card.querySelector('.detail-btn').addEventListener('click', ()=>openModal(product.id)); // Butona tıklayınca modal aç
    // "Sepete Ekle" butonu
    card.querySelector('.add-btn').addEventListener('click', ()=>addToCart(product.id, 1)); // Butona tıklayınca sepete ekle

    productListEl.appendChild(card); // Kartı ürün listesine ekle
  });
}

/* =========================================================
   Modal
   ========================================================= */
function openModal(productId){ // Belirtilen ürünün detaylarını göstermek için modal açılır
  const p = products.find(x=>x.id===productId); // products dizisinde id’si eşleşen ürünü bul
  if(!p) return; // Eğer ürün bulunmazsa fonksiyondan çık
  
  modalTitle.textContent = p.name; // Modal başlığına ürün ismini yaz
  modalImage.src = p.image;        // Modal resmini ayarla
  modalImage.alt = p.name;         // Resim etiketi için alternatif metin (erişilebilirlik için)
  modalDescription.textContent = p.description; // Açıklama kısmına ürün açıklamasını yaz
  modalPrice.textContent = `Fiyat: ${p.price}₺`; // Fiyat bilgisini yaz
  
  modalAddCartBtn.onclick = ()=>{ addToCart(productId, 1); closeModal(); }; 
  // "Sepete Ekle" butonuna tıklanınca önce ürünü sepete ekle, sonra modalı kapat
  
  modal.style.display = 'block'; // Modal görünür hale getir
}

function closeModal(){ modal.style.display = 'none'; } // Modalı kapatmak için display’i none yap

modalCloseBtn.addEventListener('click', closeModal); // Modal üzerindeki kapatma butonuna basılırsa modal kapanır

window.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); }); 
// Pencere üzerinde herhangi bir yere tıklanınca, eğer tıklanan yer modalın dışıysa modalı kapat

/* =========================================================
   Sepet İşlemleri
   ========================================================= */
function addToCart(productId, qty=1){ // Sepete ürün ekleyen fonksiyon, varsayılan miktar 1
  const id = String(productId); // Ürün id’sini string olarak al (localStorage nesnesi için anahtar olarak)
  const current = Number(cart[id] || 0); // Sepetteki mevcut miktarı al, yoksa 0
  const next = current + Number(qty); // Mevcut miktara ekleme yapılacak miktarı ekle
  cart[id] = next; // Sepeti güncelle
  saveCart(); // Sepeti localStorage’e kaydet
  updateCartCount(); // Sepetteki toplam ürün sayısını güncelle
  showCartNotification(); // Sepete ekleme bildirimi göster
}

function updateCartCount(){ // Sepetteki toplam ürün sayısını hesaplayıp gösterir
  const total = Object.values(cart).reduce((sum,v)=> sum + Number(v||0), 0); 
  // Sepetteki tüm ürünlerin miktarlarını topla
  cartCountEl.textContent = String(total); // Toplamı sayfa üzerindeki elemana yaz
}

function renderCartItems(){ // Sepet panelini ekrana basar
  cartItemsList.innerHTML = ''; // Önceki sepet öğelerini temizle
  let totalPrice = 0; // Toplam fiyat için başlangıç

  Object.entries(cart).forEach(([idStr, qty])=>{ // Sepetteki her ürün için döngü
    const id = parseInt(idStr, 10); // String id’yi integer’a çevir
    const count = Number(qty || 0); // Miktarı al, yoksa 0
    const p = products.find(x=>x.id===id); // Ürün bilgilerini products dizisinden bul
    if(!p || count<=0) return; // Ürün yoksa veya miktar 0 ise döngüyü atla

    totalPrice += p.price * count; // Toplam fiyata ürünün fiyatını ekle

    const li = document.createElement('li'); // Sepet listesi için li oluştur

    const left = document.createElement('span'); // Ürün adı ve fiyat için span
    left.textContent = `${p.name} — ${p.price}₺`; // Span içeriğini ayarla

    const group = document.createElement('span'); // Miktar kontrolü için grup span
    group.className = 'qty-group'; // CSS sınıfı ekle

    const minusBtn = document.createElement('button'); // Miktar azaltma butonu
    minusBtn.className = 'qty-btn'; // CSS sınıfı
    minusBtn.textContent = '−'; // Buton yazısı
    minusBtn.addEventListener('click', ()=> changeQty(id, -1)); 
    // Butona tıklanınca changeQty fonksiyonunu -1 ile çağır (miktarı azalt)

    const qtyValue = document.createElement('span'); // Miktarı göstermek için span
    qtyValue.className = 'qty-value'; // CSS sınıfı
    qtyValue.textContent = String(count); // Span içeriğini miktar ile doldur

    const plusBtn = document.createElement('button'); // Miktar artırma butonu
    plusBtn.className = 'qty-btn'; // CSS sınıfı
    plusBtn.textContent = '+'; // Buton yazısı
    plusBtn.addEventListener('click', ()=> changeQty(id, +1)); 
    // Butona tıklanınca changeQty fonksiyonunu +1 ile çağır (miktarı artır)

    group.append(minusBtn, qtyValue, plusBtn); // Grup span’ine butonları ve miktarı ekle

    const removeBtn = document.createElement('button'); // Sepetten tamamen silme butonu
    removeBtn.className = 'remove-btn'; // CSS sınıfı
    removeBtn.textContent = 'Sil'; // Buton yazısı
    removeBtn.addEventListener('click', ()=> removeFromCart(id)); 
    // Butona tıklanınca ürün sepetten tamamen silinsin

    li.append(left, group, removeBtn); // li’ye ürün bilgisi, miktar grubu ve silme butonunu ekle
    cartItemsList.appendChild(li); // li’yi sepet listesine ekle
  });

  cartTotalEl.textContent = totalPrice>0 ? `Toplam Fiyat: ${totalPrice}₺` : ''; 
  // Toplam fiyat 0’dan büyükse göster, değilse boş bırak

  if(Object.keys(cart).length===0){ // Sepet boşsa
    cartItemsList.innerHTML = '<li>Sepetiniz Boş</li>'; // Sepet boş mesajı göster
  }
}

function changeQty(productId, delta){ // Sepetteki ürün miktarını değiştirir
  const id = String(productId); // Id’yi string olarak al
  const current = Number(cart[id] || 0); // Mevcut miktarı al
  let next = current + Number(delta); // Yeni miktarı hesapla
  if(next <= 0){ // Eğer yeni miktar 0 veya negatif ise
    delete cart[id]; // Ürünü sepetten sil
  }else{
    cart[id] = next; // Aksi halde yeni miktarı ata
  }
  saveCart(); // Sepeti kaydet
  updateCartCount(); // Sepet sayısını güncelle
  renderCartItems(); // Sepeti ekranda güncelle
}

function removeFromCart(productId){ // Sepetten tamamen ürün siler
  const id = String(productId); // Id’yi string olarak al
  delete cart[id]; // Sepetten sil
  saveCart(); // Sepeti kaydet
  updateCartCount(); // Sepet sayısını güncelle
  renderCartItems(); // Sepeti ekranda güncelle
}

/* =========================================================
   Filtreler & Arama
   ========================================================= */

filterButtons.forEach(btn=>{ // Tüm filtre butonlarını döngüye al
  btn.addEventListener('click', ()=>{ // Butona tıklanınca çalışacak fonksiyon
    filterButtons.forEach(b=>b.classList.remove('active')); 
    // Önce tüm butonlardaki "active" sınıfını kaldır
    btn.classList.add('active'); 
    // Tıklanan butona "active" sınıfını ekle (görsel olarak seçili göster)

    const category = btn.getAttribute('data-category'); 
    // Butonun data-category özelliğini al (ör: elektronik, giyim, kitap)
    const source = category==='all' ? products : products.filter(p=>p.category===category); 
    // Eğer kategori "all" ise tüm ürünleri al, değilse sadece seçili kategori ürünlerini filtrele

    const q = (searchInput.value || '').toLowerCase(); 
    // Arama kutusundaki metni al ve küçük harfe çevir
    const finalList = q
      ? source.filter(p=> p.name.toLowerCase().includes(q)) 
      // Eğer arama varsa, filtrelenmiş listeden ürün isimlerinde arama metnini içerenleri al
      : source; 
      // Eğer arama yoksa, kategoriye göre filtrelenmiş listeyi kullan

    displayProducts(finalList); 
    // Son listeyi ekrana bas
  });
});

searchInput.addEventListener('input', ()=>{ // Arama kutusuna yazı yazıldığında çalışır
  const q = searchInput.value.toLowerCase(); 
  // Arama kutusundaki metni küçük harfe çevir
  const activeBtn = document.querySelector('.filter-btn.active'); 
  // Hangi filtre butonunun aktif olduğunu bul
  const cat = activeBtn ? activeBtn.getAttribute('data-category') : 'all'; 
  // Eğer aktif buton varsa kategori al, yoksa 'all' kabul et
  const src = (cat==='all') ? products : products.filter(p=>p.category===cat); 
  // Kategoriye göre ürünleri filtrele
  const filtered = src.filter(p=> p.name.toLowerCase().includes(q)); 
  // Arama metnini içeren ürünleri filtrele
  displayProducts(filtered); 
  // Son filtrelenmiş listeyi ekrana bas
});


/* =========================================================
   Sepet Paneli Aç/Kapat
   ========================================================= */
cartBtn.addEventListener('click', ()=>{ // Sepet butonuna tıklanınca çalışır
  cartSection.classList.remove('hidden'); // Sepet panelini görünür yap
  renderCartItems(); // Sepet öğelerini ekrana bas
});

closeCartBtn.addEventListener('click', ()=>{ // Sepet panelindeki kapatma butonuna tıklanınca
  cartSection.classList.add('hidden'); // Sepeti gizle
});

/* =========================================================
   Bildirim (toast)
   ========================================================= */
function showCartNotification(){ // Sepete ürün eklendiğinde gösterilecek bildirim
  const n = document.getElementById('cart-notification'); // Bildirim elementini al
  n.classList.add('show'); // Bildirimi görünür yap (CSS ile animasyon uygulanır)
  setTimeout(()=> n.classList.remove('show'), 1800); 
  // 1.8 saniye sonra bildirimi gizle
}

/* =========================================================
   Preloader
   ========================================================= */
window.addEventListener('load', ()=>{ // Sayfa tamamen yüklendiğinde çalışır
  displayProducts(products); // Ürünleri ekrana bas
  updateCartCount(); // Sepetteki toplam ürün sayısını güncelle

  const preloader = document.getElementById('preloader'); // Preloader elementini al
  preloader.style.transition = 'opacity 1.2s ease'; // Opaklık geçişini ayarla
  preloader.style.opacity = '0'; // Preloader opaklığını 0 yap (görünmez)
  setTimeout(()=> preloader.style.display = 'none', 1200); 
  // 1.2 saniye sonra preloader tamamen DOM’dan kaldırılır
});
