// Tıklanan duyuru kartının ayrıntı penceresini açar.
document.querySelectorAll('[data-duyuru]').forEach((dugme) => {
  dugme.addEventListener('click', () => {
    const pencere = document.getElementById(dugme.dataset.duyuru);
    pencere.showModal();
  });
});
// Ana sayfada ve arşivde duyuruları sırayla gösterir.
const acilis = document.getElementById('arsiv-duyuru') || document.getElementById('hero');
if (acilis) {
  const noktalar = acilis.querySelectorAll('.duyuru-noktasi');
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
    const pencere = document.getElementById('duyuru-' + (sira + 1));
    gorsel.src = noktalar[sira].dataset.gorsel;
    baslik.textContent = pencere.querySelector('h2').textContent;
    ozet.textContent = pencere.querySelector('p').textContent;
    // Kampanya tarihini yalnızca ilgili duyuruda gösterir.
    document.getElementById('acilis-duyuru-tarihi').hidden = !pencere.querySelector('time');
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

  // Hareketi azaltmayı seçen kullanıcı geçişi isterse başlatabilir.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) durdur();
  else baslat();
}
