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
  document.getElementById('yonetim-paneli-basligi').focus();
});
