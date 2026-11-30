// Panel kayıtlarını sitenin aynı tarayıcıda açılan sayfalarıyla paylaşır.
const kayitAnahtari = 'kisa-bi-mola-icerikleri';
// Siteyle birlikte gelen ve panelde yönetilebilen içerikler.
const baslangicKayitlari = [
  {
    "kimlik": "urun:espresso",
    "tur": "urun",
    "baslik": "Espresso",
    "metin": "Yoğun aromalı, küçük fincanda servis edilen kahve.",
    "gorsel": {
      "adres": "asstes/menu_espresso.jpg"
    },
    "kategori": "Kahveler",
    "fiyat": "150",
    "ekler": []
  },
  {
    "kimlik": "urun:kapucino",
    "tur": "urun",
    "baslik": "Cappucino",
    "metin": "Espresso, sıcak süt ve süt köpüğüyle hazırlanır.",
    "gorsel": {
      "adres": "asstes/menu_cappuccino.jpg"
    },
    "kategori": "Kahveler",
    "fiyat": "180",
    "ekler": []
  },
  {
    "kimlik": "urun:soguk-demleme-kahve",
    "tur": "urun",
    "baslik": "Soğuk Demleme Kahve",
    "metin": "Soğuk suda 18 saat demlenen, yumuşak içimli kahve.",
    "gorsel": {
      "adres": "asstes/menu_coldbrew.jpg"
    },
    "kategori": "Kahveler",
    "fiyat": "190",
    "ekler": []
  },
  {
    "kimlik": "urun:soguk-moka",
    "tur": "urun",
    "baslik": "Soğuk Mocha",
    "metin": "Espresso, kakao, soğuk süt ve kremayla hazırlanır.",
    "gorsel": {
      "adres": "asstes/menu_icedmocha.jpg"
    },
    "kategori": "Kahveler",
    "fiyat": "210",
    "ekler": []
  },
  {
    "kimlik": "urun:tereyagli-kruvasan",
    "tur": "urun",
    "baslik": "Tereyağlı Kruvasan",
    "metin": "Kat kat hamurdan hazırlanan, reçelle servis edilen kruvasan.",
    "gorsel": {
      "adres": "asstes/menu_croissant.jpg"
    },
    "kategori": "Atıştırmalıklar",
    "fiyat": "220",
    "ekler": []
  },
  {
    "kimlik": "urun:fume-tavuklu-sandvic",
    "tur": "urun",
    "baslik": "Füme Tavuklu Sandviç",
    "metin": "Füme tavuk, avokado ve domatesli sandviç.",
    "gorsel": {
      "adres": "asstes/menu_sandwich.jpg"
    },
    "kategori": "Atıştırmalıklar",
    "fiyat": "250",
    "ekler": []
  },
  {
    "kimlik": "urun:san-sebastian-peynirli-kek",
    "tur": "urun",
    "baslik": "San Sebastian Peynirli Kek",
    "metin": "Üstü kızarmış, içi kremamsı peynirli kek. Meyve sosuyla sunulur.",
    "gorsel": {
      "adres": "asstes/menu_cheesecake.jpg"
    },
    "kategori": "Tatlılar",
    "fiyat": "240",
    "ekler": []
  },
  {
    "kimlik": "urun:antep-fistikli-frambuazli-tart",
    "tur": "urun",
    "baslik": "Antep Fıstıklı Frambuazlı Tart",
    "metin": "Antep fıstığı dolgusu, frambuaz ve vanilyalı krema ile hazırlanan tart.",
    "gorsel": {
      "adres": "asstes/menu_raspberrytart.png"
    },
    "kategori": "Tatlılar",
    "fiyat": "270",
    "ekler": []
  },
  {
    "kimlik": "duyuru:1",
    "tur": "duyuru",
    "baslik": "Kısa Bi Mola? Açıldı",
    "metin": "Sizinle tanışmak için çok heyecanlıyız!",
    "gorsel": {
      "adres": "asstes/8088465-garden-7111101.jpg"
    },
    "ekler": []
  },
  {
    "kimlik": "duyuru:2",
    "sonGecerlilik": "2026-12-31",
    "tur": "duyuru",
    "baslik": "Açılışa Özel İkinci Kahve %50 İndirimli",
    "metin": "İki kahve aldığında ikinci kahven %50 indirimli.",
    "gorsel": {
      "adres": "asstes/gallery_barista_pour.png"
    },
    "ekler": []
  },
  {
    "kimlik": "duyuru:3",
    "tur": "duyuru",
    "baslik": "Öğrencilere Hafta İçi %25 İndirim",
    "metin": "Hafta içi öğrenci kartını gösterenlere kahvelerde %25 indirim var.",
    "gorsel": {
      "adres": "asstes/hoahoa111-cafe-5972490.jpg"
    },
    "ekler": []
  },
  {
    "kimlik": "duyuru:4",
    "tur": "duyuru",
    "baslik": "Espresso Tadım Günü",
    "metin": "Cumartesi saat 15.00’te espresso tadımına bekleriz.",
    "gorsel": {
      "adres": "asstes/menu_espresso.jpg"
    },
    "ekler": []
  },
  {
    "kimlik": "duyuru:5",
    "tur": "duyuru",
    "baslik": "San Sebastian Peynirli Kek Menüde",
    "metin": "San Sebastian peynirli kekimizi henüz denemediniz mi? Bir dilim kek ve kahveyle kısa bi mola verin.",
    "gorsel": {
      "adres": "asstes/menu_cheesecake.jpg"
    },
    "ekler": []
  }
];
const kategoriler = {
  'Kahveler': ['kahveler', 'drinks'],
  'Tatlılar': ['tatlilar', 'desserts'],
  'Atıştırmalıklar': ['atistirmaliklar', 'food']
};

function kayitlariOku() {
  const metin = localStorage.getItem(kayitAnahtari);
  const kayitlar = metin ? JSON.parse(metin) : [];
  // Kimliği olmayan eski kayıtları da düzenlenebilir hâle getirir.
  return kayitlar.map((kayit, indis) => {
    const baslangic = baslangicKayitlari.find((oge) => oge.kimlik === kayit.kimlik);
    return { sonGecerlilik: baslangic?.sonGecerlilik || '', ...kayit, kimlik: kayit.kimlik || 'eski-' + indis };
  });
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

// Formu yeni kayıt ekleme durumuna döndürür.
function kayitFormunuSifirla(form) {
  form.reset();
  delete form.dataset.kayitKimligi;
  form.elements.namedItem('dosyalar').required = true;
  form.querySelector('button[type="submit"]').textContent = 'Ekle';
  form.querySelector('[data-duzenlemeyi-iptal]').hidden = true;
}

// Zorunlu alanları kontrol edip yeni kaydı veya değişikliği saklar.
document.querySelectorAll('form[data-kayit-turu]').forEach((form) => {
  form.addEventListener('submit', async (olay) => {
    olay.preventDefault();
    const veriler = new FormData(form);
    const dugme = form.querySelector('button[type="submit"]');
    const mesaj = form.querySelector('[role="status"]');
    const baslik = veriler.get('baslik').trim();
    const metin = veriler.get('metin').trim();
    const dosyalar = veriler.getAll('dosyalar').filter((dosya) => dosya.name);
    const kimlik = form.dataset.kayitKimligi;
    const duyuruMu = form.dataset.kayitTuru === 'duyuru';
    // Fotoğraf ve belge alanlarının boş olup olmadığını ayrı ayrı kontrol eder.
    const pdf = duyuruMu ? veriler.get('duyuruPdf') : null;
    const word = duyuruMu ? veriler.get('duyuruWord') : null;
    const belgeler = [pdf, word].filter((dosya) => dosya?.name);
    const resimler = dosyalar.filter((dosya) => /\.(jpe?g|png|webp|gif)$/i.test(dosya.name));
    if (!baslik || !metin || dosyalar.length > 1 || (!resimler.length && !kimlik)
      || dosyalar.length !== resimler.length) {
      mesaj.textContent = 'Başlık, metin ve bir fotoğraf ekleyin.';
      return;
    }
    if ((pdf?.name && !/\.pdf$/i.test(pdf.name)) || (word?.name && !/\.docx?$/i.test(word.name))) {
      mesaj.textContent = 'PDF ve Word belgelerini ilgili alanlardan seçin.';
      return;
    }
    dugme.disabled = true;
    try {
      const gorsel = resimler.length ? await dosyayiOku(resimler[0]) : null;
      const ekler = await Promise.all(belgeler.map(dosyayiOku));
      const kayitlar = kayitlariOku();
      const indis = kayitlar.findIndex((kayit) => kayit.kimlik === kimlik);
      const eski = kayitlar[indis] || baslangicKayitlari.find((kayit) => kayit.kimlik === kimlik);
      if (kimlik && (!eski || eski.silindi)) {
        kayitFormunuSifirla(form);
        mesaj.textContent = 'Bu kayıt artık bulunamadı.';
        return;
      }
      const kayit = {
        kimlik: kimlik || 'kayit-' + Date.now() + '-' + Math.random().toString(36).slice(2),
        tur: form.dataset.kayitTuru,
        baslik, metin,
        gorsel: gorsel || eski.gorsel,
        ekler: belgeEkleriniBirlestir(eski?.ekler || [], ekler),
        kategori: veriler.get('kategori'),
        fiyat: veriler.get('fiyat'),
        sonGecerlilik: veriler.get('sonGecerlilik') || ''
      };
      if (indis >= 0) kayitlar[indis] = kayit;
      else kayitlar.push(kayit);
      localStorage.setItem(kayitAnahtari, JSON.stringify(kayitlar));
      kayitFormunuSifirla(form);
      mesaj.textContent = kimlik ? 'Değişiklikler kaydedildi.' : 'Eklendi. İlgili sayfada görebilirsiniz.';
      // Panel tablosunu ve kayıt sayılarını yeniler.
      document.dispatchEvent(new Event('icerik-eklendi'));
    } catch (hata) {
      mesaj.textContent = hata.name === 'QuotaExceededError'
        ? 'Tarayıcı depolama alanı dolu. Daha küçük fotoğraf veya belgeler seçin.'
        : 'İçerik kaydedilemedi. Dosyaları yeniden seçip deneyin.';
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

// Tarihi Türkçe yazımla gösterir. Tarih yoksa duyuruya satır eklemez.
function duyuruTarihiniGuncelle(pencere, tarih) {
  pencere.querySelector('time')?.closest('p').remove();
  if (!tarih) return;
  const gun = new Date(tarih + 'T00:00:00Z');
  if (Number.isNaN(gun.getTime())) return;
  const yazi = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(gun);
  const zaman = oge('time', yazi);
  zaman.dateTime = tarih;
  const satir = oge('p', 'Son geçerlilik tarihi: ');
  satir.append(zaman);
  pencere.insertBefore(satir, pencere.querySelector('form'));
}

// Yeni bir belge seçilirse yalnızca aynı türdeki eski belgeyi değiştirir.
function belgeEkleriniBirlestir(eski, yeni) {
  const pdfMi = (belge) => /\.pdf$/i.test(belge.ad);
  return eski.filter((belge) => !yeni.some((ek) => pdfMi(ek) === pdfMi(belge))).concat(yeni);
}

// PDF için tarayıcıda açılabilen, Word için indirilebilen bir bağlantı oluşturur.
function belgeBaglantisiOlustur(belge) {
  const pdfMi = /\.pdf$/i.test(belge.ad);
  const baglanti = oge('a', pdfMi ? 'PDF Belgesini Aç' : 'Word Belgesini İndir', 'icerik-belgesi');
  const kod = belge.adres.split(',')[1];
  try {
    const veri = Uint8Array.from(atob(kod), (harf) => harf.charCodeAt(0));
    baglanti.href = URL.createObjectURL(new Blob([veri], {
      type: pdfMi ? 'application/pdf' : 'application/octet-stream'
    }));
  } catch {
    baglanti.href = belge.adres;
    baglanti.download = belge.ad;
    baglanti.textContent = pdfMi ? 'PDF Belgesini İndir' : 'Word Belgesini İndir';
    return baglanti;
  }
  if (pdfMi) {
    baglanti.target = '_blank';
    baglanti.rel = 'noopener';
  } else {
    baglanti.download = belge.ad;
  }
  return baglanti;
}

function pencereOlustur(kayit, kimlik) {
  const pencere = oge('dialog', '', 'duyuru-penceresi');
  pencere.id = kimlik;
  const baslik = oge('h2', kayit.baslik);
  baslik.id = kimlik + '-baslik';
  pencere.setAttribute('aria-labelledby', baslik.id);
  pencere.append(baslik, oge('p', kayit.metin));
  kayit.ekler.forEach((belge) => pencere.append(belgeBaglantisiOlustur(belge)));
  const form = oge('form');
  form.method = 'dialog';
  form.append(oge('button', 'Kapat', 'btn btn-primary'));
  pencere.append(form);
  if (kayit.tur === 'duyuru') duyuruTarihiniGuncelle(pencere, kayit.sonGecerlilik);
  return pencere;
}

// Başlangıç içeriğini tarayıcıda yapılan düzenlemelerle birleştirir.
function panelKayitlariniOku() {
  const duzenlemeler = new Map(kayitlariOku().map((kayit) => [kayit.kimlik, kayit]));
  const baslangic = baslangicKayitlari.map((kayit) => {
    const duzenleme = duzenlemeler.get(kayit.kimlik);
    duzenlemeler.delete(kayit.kimlik);
    return duzenleme || kayit;
  });
  return baslangic.concat([...duzenlemeler.values()]).filter((kayit) => !kayit.silindi);
}

function baslangicUrununuGuncelle(kayit, baslangic) {
  const adres = baslangic.kimlik.replace('urun:', '') + '.html';
  const kartlar = document.querySelectorAll('[href="' + adres + '"]');
  const kategoriDegisti = !kayit.silindi && kayit.kategori !== baslangic.kategori;
  kartlar.forEach((baglanti) => {
    const kart = baglanti.closest('.menu-card, .urun-liste-karti, .urun-tanitimi, .favori-karti');
    if (!kart || !kart.isConnected) return;
    if (kayit.silindi || (kategoriDegisti && !kart.matches('.urun-tanitimi, .favori-karti'))) {
      kart.remove();
      return;
    }
    const baslik = kart.querySelector('h3 a') || kart.querySelector('h3');
    const fiyat = kart.querySelector('.menu-card-price') || kart.querySelector('p');
    const aciklama = kart.querySelector('.menu-card-desc');
    const resim = kart.querySelector('img');
    if (baslik) baslik.textContent = kayit.baslik;
    if (fiyat && !kart.matches('.favori-karti')) fiyat.textContent = kayit.fiyat + ' TL';
    if (aciklama) aciklama.textContent = kayit.metin;
    if (resim) { resim.src = kayit.gorsel.adres; resim.alt = kayit.baslik; }
  });
  if (kategoriDegisti) urunEkle(kayit, adres);
  // Favori ürünün adı değişirse karşılaştırma satırını da günceller.
  document.querySelectorAll('.favori-grafik-satirlari li').forEach((satir) => {
    const ad = satir.querySelector('span');
    if (ad.textContent !== baslangic.baslik) return;
    if (kayit.silindi) satir.remove();
    else ad.textContent = kayit.baslik;
  });
  const ayrinti = document.querySelector('.urun-ayrinti');
  if (!ayrinti || window.location.pathname.split('/').pop() !== adres) return;
  const gorsel = ayrinti.querySelector('article img');
  const bilgiler = ayrinti.querySelectorAll('article p');
  if (kayit.silindi) {
    ayrinti.querySelector('article').replaceChildren(oge('p', 'Bu ürün artık menüde yer almıyor.'));
    return;
  }
  document.querySelector('main h1').textContent = kayit.baslik;
  document.title = kayit.baslik + ' | Kısa Bi Mola?';
  gorsel.src = kayit.gorsel.adres;
  gorsel.alt = kayit.baslik;
  bilgiler[0].textContent = kayit.metin;
  bilgiler[1].replaceChildren(oge('strong', 'Kategori'), ' ' + kayit.kategori);
  bilgiler[2].textContent = kayit.fiyat + ' TL';
}

// Yeni duyuruları başa ekler ve ana sayfada en fazla beş duyuru gösterir.
function duyurulariEkle(kayitlar) {
  const gostergeler = document.querySelector('.duyuru-gostergeleri');
  if (!gostergeler) return;
  const gecis = document.getElementById('duyuru-gecis-dugmesi');
  const arsiv = Boolean(document.getElementById('arsiv-duyuru'));
  const mevcutNoktalar = gostergeler.querySelectorAll('.duyuru-noktasi');
  const ilkSira = mevcutNoktalar.length;
  mevcutNoktalar.forEach((nokta, indis) => {
    nokta.dataset.pencere = 'duyuru-' + (indis + 1);
    const duzenleme = kayitlar.find((kayit) => kayit.kimlik === 'duyuru:' + (indis + 1));
    if (!duzenleme) return;
    const pencere = document.getElementById(nokta.dataset.pencere);
    if (duzenleme.silindi) {
      nokta.remove();
      pencere.remove();
      return;
    }
    nokta.dataset.gorsel = duzenleme.gorsel.adres;
    pencere.querySelector('h2').textContent = duzenleme.baslik;
    pencere.querySelector('p').textContent = duzenleme.metin;
    duyuruTarihiniGuncelle(pencere, duzenleme.sonGecerlilik);
    const yeniPencere = pencereOlustur(duzenleme, nokta.dataset.pencere);
    yeniPencere.querySelectorAll('.icerik-belgesi').forEach((baglanti) => {
      pencere.insertBefore(baglanti, pencere.querySelector('form'));
    });
  });
  kayitlar.filter((kayit) => kayit.tur === 'duyuru' && !kayit.kimlik.startsWith('duyuru:')).forEach((kayit, indis) => {
    const sira = ilkSira + indis + 1;
    const nokta = oge('button', '', 'duyuru-noktasi');
    nokta.type = 'button';
    nokta.dataset.gorsel = kayit.gorsel.adres;
    nokta.dataset.pencere = 'duyuru-' + sira;
    nokta.setAttribute('aria-current', 'false');
    const hedef = gostergeler.querySelector('.duyuru-noktasi') || gecis;
    gostergeler.insertBefore(nokta, hedef);
    gostergeler.parentElement.append(pencereOlustur(kayit, nokta.dataset.pencere));
  });
  // Yalnızca ana sayfadaki görünümü sınırlar. Kayıtlara dokunmaz.
  if (!arsiv) {
    [...gostergeler.querySelectorAll('.duyuru-noktasi')].slice(5).forEach((nokta) => {
      document.getElementById(nokta.dataset.pencere)?.remove();
      nokta.remove();
    });
  }
  gostergeler.querySelectorAll('.duyuru-noktasi').forEach((nokta, indis) => {
    nokta.setAttribute('aria-label', (indis + 1) + '. duyuru');
    nokta.setAttribute('aria-current', 'false');
  });
}

// Ürünü ana sayfadaki filtreye ve ürünler sayfasındaki kategorisine ekler.
function urunEkle(kayit, ayrintiAdresi) {
  const kategori = kategoriler[kayit.kategori];
  if (!kategori) return;
  const anaMenu = document.getElementById('menu-grid');
  const urunListesi = document.querySelector('#' + kategori[0] + ' .urun-listesi');
  const liste = anaMenu || urunListesi;
  if (!liste) return;

  const kutu = anaMenu ? oge('article', '', 'menu-card') : oge('li', '', 'tanim-karti urun-liste-karti');
  const resim = gorselOlustur(kayit, anaMenu ? 'menu-card-img' : '');
  const baslik = oge('h3', kayit.baslik, anaMenu ? 'menu-card-title' : '');
  const fiyat = oge('p', kayit.fiyat + ' TL', anaMenu ? 'menu-card-price' : '');
  if (anaMenu) {
    kutu.dataset.category = kategori[1];
    const gorselAlani = oge('div', '', 'menu-card-image-wrap');
    const bilgi = oge('div', '', 'menu-card-body');
    gorselAlani.append(resim);
    // Kategori ve fiyatı hazır menü kartlarındaki gibi aynı üst satıra koyar.
    const ustSatir = oge('div', '', 'menu-card-top');
    ustSatir.append(oge('span', kayit.kategori, 'menu-card-category'), fiyat);
    // Ana sayfadaki yeni ürünlerin fotoğrafı ve kartı tıklanabilir değildir.
    if (ayrintiAdresi) {
      const baglanti = oge('a', kayit.baslik);
      baglanti.href = ayrintiAdresi;
      baslik.replaceChildren(baglanti);
    }
    bilgi.append(ustSatir, baslik, oge('p', kayit.metin, 'menu-card-desc'));
    kutu.append(gorselAlani, bilgi);
  } else {
    // Yeni ürün de hazır ürünler gibi ayrı ayrıntı sayfasında açılır.
    const baglanti = oge('a', '', 'panel-urun-dugmesi');
    baglanti.href = ayrintiAdresi || 'urun-detayi.html?urun=' + encodeURIComponent(kayit.kimlik);
    baglanti.append(resim, baslik, fiyat);
    kutu.append(baglanti);
  }
  // Ana sayfada ürünü bir sonraki kategoriden önce yerleştirir.
  const kategoriSirasi = ['drinks', 'food', 'desserts'];
  const urunSirasi = kategoriSirasi.indexOf(kategori[1]);
  const sonrakiKategori = anaMenu
    ? [...anaMenu.children].find((kart) => kategoriSirasi.indexOf(kart.dataset.category) > urunSirasi)
    : null;
  liste.insertBefore(kutu, sonrakiKategori || null);
}

let icerikler = [];
try {
  icerikler = kayitlariOku();
} catch {
  // Tarayıcı depolamaya izin vermezse hazır içerikler görünmeye devam eder.
}
duyurulariEkle(icerikler);
icerikler.forEach((kayit) => {
  const baslangic = baslangicKayitlari.find((oge) => oge.kimlik === kayit.kimlik);
  if (baslangic?.tur === 'urun') baslangicUrununuGuncelle(kayit, baslangic);
  else if (kayit.tur === 'urun') urunEkle(kayit);
});

// Ayrıntı sayfasında adresin belirttiği kayıtlı ürünü gösterir.
const urunDetayi = document.getElementById('panel-urun-detayi');
if (urunDetayi) {
  const kimlik = new URLSearchParams(window.location.search).get('urun');
  const urun = icerikler.find((kayit) => kayit.tur === 'urun' && !kayit.silindi && kayit.kimlik === kimlik);
  if (urun) {
    document.title = urun.baslik + ' | Kısa Bi Mola?';
    document.getElementById('detay-urun-basligi').textContent = urun.baslik;
    document.getElementById('detay-urun-metni').textContent = urun.metin;
    document.getElementById('detay-urun-kategorisi').textContent = urun.kategori;
    document.getElementById('detay-urun-fiyati').textContent = urun.fiyat + ' TL';
    const resim = gorselOlustur(urun);
    urunDetayi.prepend(resim);
    urunDetayi.hidden = false;
    document.getElementById('detay-urun-bulunamadi').hidden = true;
  }
}
