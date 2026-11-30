// Bu örnek giriş yalnızca tarayıcıda panelin görünümünü değiştirir.
const girisFormu = document.getElementById('yonetim-giris-formu');
girisFormu.addEventListener('submit', (olay) => {
  olay.preventDefault();
  const eposta = document.getElementById('yonetim-eposta').value.trim().toLowerCase();
  const sifre = document.getElementById('yonetim-sifre').value;
  const mesaj = document.getElementById('yonetim-giris-mesaji');

  // Sunum için belirlenen e-posta ve şifreyi karşılaştırır.
  if (eposta !== 'suedatut@gmail.com' || sifre !== '123456') {
    mesaj.textContent = 'E-posta adresi veya şifre hatalı.';
    return;
  }

  girisFormu.reset();
  mesaj.textContent = '';
  document.getElementById('yonetim-giris-alani').hidden = true;
  document.getElementById('yonetim-paneli-icerigi').hidden = false;
  yonetimKayitlariniGoster();
  document.getElementById('yonetim-paneli-basligi').focus();
});

// Seçilen bölümü açar ve bu tarayıcıya eklenen kayıtları listeler.
const panelDugmeleri = document.querySelectorAll('[data-panel-bolumu]');
const tabloBasligi = document.getElementById('yonetim-tablo-basligi');
const tabloGovdesi = document.getElementById('yonetim-kayitlari');
let seciliBolum = 'urun';

function yonetimKayitlariniGoster() {
  let kayitlar = [];
  try {
    kayitlar = panelKayitlariniOku();
  } catch {
    // Kayıt okunamazsa panel boş liste ile açılır.
  }

  document.querySelectorAll('[data-kayit-sayisi]').forEach((alan) => {
    alan.textContent = kayitlar.filter((kayit) => kayit.tur === alan.dataset.kayitSayisi).length;
  });
  panelDugmeleri.forEach((dugme) => {
    const secili = dugme.dataset.panelBolumu === seciliBolum;
    dugme.setAttribute('aria-pressed', String(secili));
    document.getElementById(dugme.getAttribute('aria-controls')).hidden = !secili;
    if (secili) tabloBasligi.textContent = dugme.textContent;
  });

  tabloGovdesi.replaceChildren();
  const secilenler = kayitlar.filter((kayit) => kayit.tur === seciliBolum).reverse();
  secilenler.forEach((kayit) => {
    const satir = document.createElement('tr');
    const ayrinti = kayit.tur === 'urun'
      ? kayit.kategori + ' · ' + kayit.fiyat + ' TL'
      : kayit.metin;
    satir.insertCell().textContent = kayit.baslik;
    satir.insertCell().textContent = ayrinti;
    const islemler = satir.insertCell();
    islemler.className = 'yonetim-kayit-islemleri';
    const duzenle = oge('button', 'Düzenle');
    const sil = oge('button', 'Sil');
    duzenle.type = sil.type = 'button';
    duzenle.setAttribute('aria-label', kayit.baslik + ' kaydını düzenle');
    sil.setAttribute('aria-label', kayit.baslik + ' kaydını sil');
    duzenle.addEventListener('click', () => kaydiDuzenle(kayit));
    sil.addEventListener('click', () => kaydiSil(kayit));
    islemler.append(duzenle, sil);
    tabloGovdesi.append(satir);
  });
  if (!secilenler.length) {
    const hucre = tabloGovdesi.insertRow().insertCell();
    hucre.colSpan = 3;
    hucre.textContent = 'Henüz kayıt eklenmedi.';
  }
}

// Kaydı ilgili forma yükler. Yeni dosya seçmek zorunlu değildir.
function kaydiDuzenle(kayit) {
  const form = document.querySelector('form[data-kayit-turu="' + kayit.tur + '"]');
  kayitFormunuSifirla(form);
  form.dataset.kayitKimligi = kayit.kimlik;
  ['baslik', 'metin', 'kategori', 'fiyat', 'sonGecerlilik'].forEach((ad) => {
    const alan = form.elements.namedItem(ad);
    if (alan) alan.value = kayit[ad] ?? '';
  });
  form.elements.namedItem('dosyalar').required = false;
  form.querySelector('button[type="submit"]').textContent = 'Değişiklikleri Kaydet';
  form.querySelector('[data-duzenlemeyi-iptal]').hidden = false;
  form.querySelector('[role="status"]').textContent = 'Yeni dosya seçmezseniz mevcut görsel ve belgeler korunur.';
  form.elements.namedItem('baslik').focus();
}

// Onaydan sonra yalnızca seçilen kaydı kaldırır.
function kaydiSil(kayit) {
  if (!window.confirm('Bu kaydı silmek istiyor musunuz?')) return;
  const mesaj = document.getElementById('yonetim-islem-mesaji');
  try {
    const kalanlar = kayitlariOku().filter((oge) => oge.kimlik !== kayit.kimlik);
    if (baslangicKayitlari.some((oge) => oge.kimlik === kayit.kimlik)) {
      kalanlar.push({ kimlik: kayit.kimlik, tur: kayit.tur, silindi: true });
    }
    // Son kullanıcı kaydı da silindiyse depodaki boş listeyi kaldırır.
    if (kalanlar.length) localStorage.setItem(kayitAnahtari, JSON.stringify(kalanlar));
    else localStorage.removeItem(kayitAnahtari);
    const form = document.querySelector('form[data-kayit-turu="' + kayit.tur + '"]');
    if (form.dataset.kayitKimligi === kayit.kimlik) {
      kayitFormunuSifirla(form);
      form.querySelector('[role="status"]').textContent = '';
    }
    yonetimKayitlariniGoster();
    mesaj.textContent = 'Kayıt ve ekleri silindi.';
  } catch {
    mesaj.textContent = 'Kayıt silinemedi.';
  }
}

document.querySelectorAll('[data-duzenlemeyi-iptal]').forEach((dugme) => {
  dugme.addEventListener('click', () => {
    const form = dugme.form;
    kayitFormunuSifirla(form);
    form.querySelector('[role="status"]').textContent = 'Düzenleme iptal edildi.';
    form.elements.namedItem('baslik').focus();
  });
});

panelDugmeleri.forEach((dugme) => {
  dugme.addEventListener('click', () => {
    seciliBolum = dugme.dataset.panelBolumu;
    yonetimKayitlariniGoster();
  });
});
document.addEventListener('icerik-eklendi', yonetimKayitlariniGoster);
document.getElementById('yonetim-cikis').addEventListener('click', () => {
  document.getElementById('yonetim-paneli-icerigi').hidden = true;
  document.getElementById('yonetim-giris-alani').hidden = false;
  document.getElementById('yonetim-eposta').focus();
});
