// Tıklanan duyuru kartının ayrıntı penceresini açar.
document.querySelectorAll('[data-duyuru]').forEach((dugme) => {
  dugme.addEventListener('click', () => {
    const pencere = document.getElementById(dugme.dataset.duyuru);
    if (pencere) pencere.showModal();
  });
});
// Ana sayfada ve arşivde duyuruları sırayla gösterir.
const acilis = document.getElementById('arsiv-duyuru') || document.getElementById('hero');
const noktalar = acilis?.querySelectorAll('.duyuru-noktasi');
if (noktalar?.length) {
  const gorsel = document.getElementById('hero-img');
  const baslik = document.getElementById('acilis-duyuru-basligi');
  const ozet = document.getElementById('acilis-duyuru-ozeti');
  const ayrinti = baslik;
  const gecis = document.getElementById('duyuru-gecis-dugmesi');
  let sira = 0;
  let zamanlayici;

  // Başlığı ve özeti aynı duyurunun ayrıntı penceresinden alır.
  function duyuruyuGoster(yeniSira) {
    noktalar[sira].setAttribute('aria-current', 'false');
    sira = (yeniSira + noktalar.length) % noktalar.length;
    const kimlik = noktalar[sira].dataset.pencere || 'duyuru-' + (sira + 1);
    const pencere = document.getElementById(kimlik);
    gorsel.src = noktalar[sira].dataset.gorsel;
    baslik.textContent = pencere.querySelector('h2').textContent;
    ozet.textContent = pencere.querySelector('p').textContent;
    // Kampanya tarihini yalnızca ilgili duyuruda gösterir.
    const tarih = pencere.querySelector('time');
    const tarihAlani = document.getElementById('acilis-duyuru-tarihi');
    tarihAlani.replaceChildren();
    if (tarih) tarihAlani.append('Son geçerlilik tarihi: ', tarih.cloneNode(true));
    tarihAlani.hidden = !tarih;

    // Ekrandaki duyuruya ait belge bağlantılarını görselin üzerinde gösterir.
    const belgeAlani = document.getElementById('acilis-duyuru-belgeleri');
    const baglantilar = [...pencere.querySelectorAll('.icerik-belgesi')];
    belgeAlani.replaceChildren();
    if (baglantilar.length) {
      const metin = document.createElement('p');
      metin.textContent = 'Konuyla ilgili bilgilere buradan ulaşabilirsiniz.';
      belgeAlani.append(metin, ...baglantilar.map((baglanti) => baglanti.cloneNode(true)));
    }
    belgeAlani.hidden = !baglantilar.length;
    ayrinti.dataset.duyuru = pencere.id;
    noktalar[sira].setAttribute('aria-current', 'true');
  }

  // Düğmeler elle kullanıldığında otomatik geçiş durur.
  function durdur() {
    clearInterval(zamanlayici);
    zamanlayici = undefined;
    gecis.textContent = 'Başlat';
  }

  function baslat() {
    zamanlayici = setInterval(() => duyuruyuGoster(sira + 1), 7000);
    gecis.textContent = 'Durdur';
  }

  function elleGoster(yeniSira) {
    durdur();
    duyuruyuGoster(yeniSira);
  }

  document.getElementById('onceki-duyuru').addEventListener('click', () => elleGoster(sira - 1));
  document.getElementById('sonraki-duyuru').addEventListener('click', () => elleGoster(sira + 1));
  noktalar.forEach((nokta, indis) => nokta.addEventListener('click', () => elleGoster(indis)));
  ayrinti.addEventListener('click', durdur);
  gecis.addEventListener('click', () => {
    if (zamanlayici === undefined) baslat();
    else durdur();
  });

  // Sayfa açıldığında ilk sıradaki duyuruyu ve göstergesini seçer.
  duyuruyuGoster(0);

  // Hareketi azaltmayı seçen kullanıcı geçişi isterse başlatabilir.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) durdur();
  else baslat();
}
else if (acilis) {
  // Son duyuru da silinirse boş durumu gösterir.
  document.getElementById('acilis-duyuru-basligi').textContent = 'Duyuru Bulunmuyor';
  document.getElementById('acilis-duyuru-basligi').disabled = true;
  document.getElementById('acilis-duyuru-ozeti').textContent = '';
  document.getElementById('acilis-duyuru-tarihi').hidden = true;
  document.getElementById('acilis-duyuru-belgeleri').hidden = true;
  acilis.querySelector('.duyuru-gostergeleri').style.display = 'none';
  acilis.querySelectorAll('.duyuru-oku').forEach((ok) => { ok.hidden = true; });
}
