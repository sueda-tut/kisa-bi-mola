// Panel kayıtlarını sitenin aynı tarayıcıda açılan sayfalarıyla paylaşır.
const kayitAnahtari = 'kisa-bi-mola-icerikleri';
const kategoriler = {
  'Kahveler': ['kahveler', 'drinks'],
  'Tatlılar': ['tatlilar', 'desserts'],
  'Atıştırmalıklar': ['atistirmaliklar', 'food']
};
const sayfalar = {
  'Ana Sayfa': 'index.html',
  'Hakkımızda': 'hakkimizda.html',
  'Misyon ve Vizyon': 'misyon-ve-vizyon.html',
  'Ürünlerimiz': 'urunlerimiz.html',
  'Birimlerimiz': 'birimlerimiz.html',
  'İletişim': 'iletisim.html'
};

function kayitlariOku() {
  const metin = localStorage.getItem(kayitAnahtari);
  return metin ? JSON.parse(metin) : [];
}

// Seçilen dosyayı tarayıcıda saklanabilecek biçime dönüştürür.
function dosyayiOku(dosya) {
  return new Promise((coz, reddet) => {
    const okuyucu = new FileReader();
    okuyucu.addEventListener('load', () => coz({ ad: dosya.name, adres: okuyucu.result }));
    okuyucu.addEventListener('error', () => reddet(new Error('Dosya okunamadı.')));
    okuyucu.readAsDataURL(dosya);
  });
}

// Zorunlu alanları kontrol edip doğru forma ait kaydı ekler.
document.querySelectorAll('form[data-kayit-turu]').forEach((form) => {
  form.addEventListener('submit', async (olay) => {
    olay.preventDefault();
    const veriler = new FormData(form);
    const dugme = form.querySelector('button[type="submit"]');
    const mesaj = form.querySelector('[role="status"]');
    const baslik = veriler.get('baslik').trim();
    const metin = veriler.get('metin').trim();
    const dosyalar = veriler.getAll('dosyalar').filter((dosya) => dosya.name);
    const resim = dosyalar.find((dosya) => /\.(jpe?g|png|webp|gif)$/i.test(dosya.name));
    const belgeler = dosyalar.filter((dosya) => /\.(pdf|docx?)$/i.test(dosya.name));
    if (!baslik || !metin || !resim || dosyalar.length !== belgeler.length + 1) {
      mesaj.textContent = 'Başlık, metin ve bir görsel ekleyin. Duyuruya PDF veya Word de ekleyebilirsiniz.';
      return;
    }
    dugme.disabled = true;
    try {
      const gorsel = await dosyayiOku(resim);
      const ekler = await Promise.all(belgeler.map(dosyayiOku));
      const kayit = {
        tur: form.dataset.kayitTuru,
        baslik, metin, gorsel, ekler,
        kategori: veriler.get('kategori'),
        fiyat: veriler.get('fiyat'),
        sayfa: veriler.get('sayfa')
      };
      const kayitlar = kayitlariOku();
      kayitlar.push(kayit);
      localStorage.setItem(kayitAnahtari, JSON.stringify(kayitlar));
      form.reset();
      mesaj.textContent = 'Eklendi. İlgili sayfada görebilirsiniz.';
    } catch {
      mesaj.textContent = 'İçerik kaydedilemedi. Daha küçük bir görselle yeniden deneyin.';
    } finally {
      dugme.disabled = false;
    }
  });
});

// Kullanıcının yazdığı metni HTML olarak çalıştırmadan sayfaya ekler.
function oge(tur, metin = '', sinif = '') {
  const sonuc = document.createElement(tur);
  sonuc.textContent = metin;
  sonuc.className = sinif;
  return sonuc;
}

function gorselOlustur(kayit, sinif = '') {
  const resim = oge('img', '', sinif);
  resim.src = kayit.gorsel.adres;
  resim.alt = kayit.baslik;
  return resim;
}

function pencereOlustur(kayit, kimlik, urunMu = false) {
  const pencere = oge('dialog', '', 'duyuru-penceresi');
  pencere.id = kimlik;
  const baslik = oge('h2', kayit.baslik);
  baslik.id = kimlik + '-baslik';
  pencere.setAttribute('aria-labelledby', baslik.id);
  pencere.append(baslik, oge('p', kayit.metin));
  if (urunMu) pencere.append(oge('p', kayit.fiyat + ' TL'), gorselOlustur(kayit));
  kayit.ekler.forEach((belge) => {
    const baglanti = oge('a', belge.ad, 'icerik-belgesi');
    baglanti.href = belge.adres;
    baglanti.download = belge.ad;
    pencere.append(baglanti);
  });
  const form = oge('form');
  form.method = 'dialog';
  form.append(oge('button', 'Kapat', 'btn btn-primary'));
  pencere.append(form);
  return pencere;
}

// Yeni duyuruları var olan görselli geçişin sonuna ekler.
function duyurulariEkle(kayitlar) {
  const gostergeler = document.querySelector('.duyuru-gostergeleri');
  if (!gostergeler) return;
  const gecis = document.getElementById('duyuru-gecis-dugmesi');
  const ilkSira = gostergeler.querySelectorAll('.duyuru-noktasi').length;
  kayitlar.filter((kayit) => kayit.tur === 'duyuru').forEach((kayit, indis) => {
    const sira = ilkSira + indis + 1;
    const nokta = oge('button', '', 'duyuru-noktasi');
    nokta.type = 'button';
    nokta.dataset.gorsel = kayit.gorsel.adres;
    nokta.setAttribute('aria-label', sira + '. duyuru');
    nokta.setAttribute('aria-current', 'false');
    gostergeler.insertBefore(nokta, gecis);
    gostergeler.parentElement.append(pencereOlustur(kayit, 'duyuru-' + sira));
  });
}

// Ürünü ana sayfadaki filtreye ve ürünler sayfasındaki kategorisine ekler.
function urunEkle(kayit, indis) {
  const kategori = kategoriler[kayit.kategori];
  if (!kategori) return;
  const anaMenu = document.getElementById('menu-grid');
  const urunListesi = document.querySelector('#' + kategori[0] + ' .urun-listesi');
  const liste = anaMenu || urunListesi;
  if (!liste) return;

  const kutu = anaMenu ? oge('article', '', 'menu-card') : oge('li', '', 'tanim-karti urun-liste-karti');
  const dugme = oge('button', '', 'panel-urun-dugmesi');
  dugme.type = 'button';
  const resim = gorselOlustur(kayit, anaMenu ? 'menu-card-img' : '');
  const baslik = oge('h3', kayit.baslik, anaMenu ? 'menu-card-title' : '');
  const fiyat = oge('p', kayit.fiyat + ' TL', anaMenu ? 'menu-card-price' : '');
  if (anaMenu) {
    kutu.dataset.category = kategori[1];
    const gorselAlani = oge('div', '', 'menu-card-image-wrap');
    const bilgi = oge('div', '', 'menu-card-body');
    gorselAlani.append(resim);
    bilgi.append(baslik, fiyat, oge('p', kayit.metin, 'menu-card-desc'));
    dugme.append(gorselAlani, bilgi);
  } else {
    dugme.append(resim, baslik, fiyat);
  }
  const pencere = pencereOlustur(kayit, 'panel-urun-' + indis, true);
  dugme.addEventListener('click', () => pencere.showModal());
  kutu.append(dugme);
  liste.append(kutu);
  document.body.append(pencere);
}

// Sayfa içeriği eklemelerini seçilen sayfanın sonunda gösterir.
function sayfaIceriginiEkle(kayit) {
  const hedef = window.location.pathname.split('/').pop() || 'index.html';
  if (sayfalar[kayit.sayfa] !== hedef) return;
  const bolum = oge('section', '', 'container panel-sayfa-icerigi');
  bolum.append(oge('h2', kayit.baslik, 'section-heading'), gorselOlustur(kayit), oge('p', kayit.metin));
  document.querySelector('main').append(bolum);
}

let icerikler = [];
try {
  icerikler = kayitlariOku();
} catch {
  // Tarayıcı depolamaya izin vermezse hazır içerikler görünmeye devam eder.
}
duyurulariEkle(icerikler);
icerikler.forEach((kayit, indis) => {
  if (kayit.tur === 'urun') urunEkle(kayit, indis);
  if (kayit.tur === 'sayfa') sayfaIceriginiEkle(kayit);
});
