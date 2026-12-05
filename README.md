# Kısa Bi Mola?

Kısa Bi Mola?, TBL303 Web Tasarımı dersi kapsamında hazırlanan bir kafe sitesidir. Ziyaretçiler menüyü, güncel duyuruları ve iletişim bilgilerini inceleyebilir. Yönetim panelinde ürün ve duyuru ekleme, düzenleme ve silme işlemleri denenebilir.

## İçindekiler

1. [Projenin Amacı](#1-projenin-amacı)
2. [Hazır Şablon ve Tasarım](#2-hazır-şablon-ve-tasarım)
3. [Temel Özellikler](#3-temel-özellikler)
4. [Kullanılan Teknolojiler](#4-kullanılan-teknolojiler)
5. [Sistem Yapısı](#5-sistem-yapısı)
6. [Kurulum ve Çalıştırma](#6-kurulum-ve-çalıştırma)
7. [Testler](#7-testler)
8. [Karşılaşılan Sorunlar ve Çözümleri](#8-karşılaşılan-sorunlar-ve-çözümleri)
9. [Canlı Demo](#9-canlı-demo)
10. [Ekran Görüntüleri](#10-ekran-görüntüleri)
11. [Bilinen Eksikler](#11-bilinen-eksikler)
12. [Geliştirici](#12-geliştirici)

## 1. Projenin Amacı

Projenin amacı, İzmit çarşısında konumlandırılan bir kafenin ürünlerini ve duyurularını ziyaretçilere sunan bir web sitesi hazırlamaktır. Ziyaretçi, gelmeden önce ürün fiyatlarına, çalışma saatlerine ve konuma ulaşabilir. Proje ayrıca sunucu tarafı kod yazmadan bir yönetim panelinde içerik girişinin nasıl düzenlenebileceğini gösterir.

Site iki kullanım akışına göre düzenlendi. Ziyaretçiler Ana Sayfa, Ürünlerimiz, Birimlerimiz, Hakkımızda, Misyon ve Vizyon, Duyurular, Sayılarla Kafemiz ve İletişim sayfaları arasında gezinebilir. Ürünlerimiz sayfasından her ürünün ayrıntı sayfasına ulaşılabilir. Yönetim tarafında ise doldurulan formun bir ürün kartına veya duyuruya nasıl dönüştüğü görülebilir. Böylece aynı içerik hem yönetim sırasında hem de ziyaretçiye sunulduğu yerde incelenebilir.

## 2. Hazır Şablon ve Tasarım

Mocha & Miso şablonunun geniş fotoğraf alanları ve ürün kartları kafe temasına uygun olduğu için tasarımda bu şablon kullanıldı. Krem ve bordo renkler, Türkçe içerik ve Kısa Bi Mola? adıyla yeni bir görsel kimlik oluşturuldu. Menü ve alt bilgi alanları sayfalarda ortak bir düzen izler. Dar ekranlarda üst menü ayrı bir panelde açılır ve ürün kartları iki sütunda gösterilir. [Mocha & Miso şablonu](https://mochaandmiso.web.app/)

Üst menüde Ürünlerimiz ve Birimlerimiz başlıkları altında ilgili kategoriler bulunur. Telefon görünümünde küçük menü düğmesi, bu bağlantıları ekranın tamamını kaplayan bir panelde açar. Ana sayfadaki açılış bölümünde güncel duyurular fotoğraf üzerinde gösterilir. Ürün kartlarının ve iletişim bilgilerinin sayfanın devamında yer alması, ziyaretçinin temel bilgilere tek sayfadan ulaşmasını sağlar.

## 3. Temel Özellikler

### Menü ve Ürün Ayrıntıları

Menüde kahveler, atıştırmalıklar ve tatlılar bulunur. Ürünlerimiz sayfasında bir karta tıklandığında ürünün fotoğrafı, kategorisi, fiyatı ve açıklaması ayrı bir sayfada görünür. Yönetim panelinden eklenen ürünler de aynı düzende açılır.

Ana sayfadaki ürün kartında kategori ve fiyat aynı satırda başlar. Başlık ve kısa açıklama kartın altında yer alır. Ürünlerimiz sayfası ise kartları kahveler, atıştırmalıklar ve tatlılar başlıkları altında gruplar. Ayrı ayrıntı sayfası, ürünün fotoğrafını ve bilgilerini birlikte görmeyi sağlar. Telefon ekranındaki iki sütun, listede aşağı kaydırma ihtiyacını azaltır.

Ana sayfadaki **Menüden Seçtiklerimiz** bölümünde üç ürün sırayla gösterilir. Ürünler beş saniyede bir değişir. Ziyaretçi geçişi durdurabilir veya oklarla ürünler arasında gezinebilir. Fotoğrafa ya da **Ürünü İncele** düğmesine tıklandığında ilgili ürünün ayrıntı sayfası açılır.

### Duyurular ve Arşiv

Ana sayfada en güncel beş duyuru gösterilir. Duyurular belirli aralıklarla ilerler ve oklarla ya da alttaki göstergelerle değiştirilebilir. Eski duyurular arşivde görüntülenebilir. Her duyuru için bir arka plan fotoğrafı seçilir. PDF, Word belgesi ve son geçerlilik tarihi isteğe bağlı olarak eklenebilir.

Ana sayfadaki beş duyuru güncel içerikleri öne çıkarır. Yeni bir duyuru eklendiğinde en eski duyuru ana sayfadaki gösterimden çıkar ve arşivden erişilebilir. Son geçerlilik tarihi boş bırakılabilir. Belge eklenmişse ziyaretçi duyuruyla ilişkili PDF veya Word dosyasına ilgili bağlantıdan ulaşabilir.

### Kafe Bilgileri ve İletişim

Birimlerimiz sayfası kahve barını, mutfağı ve servis ekibini tanıtır. Sayılarla Kafemiz sayfasında personel ve masa sayıları ile örnek müşteri tercihlerini gösteren grafik yer alır. İletişim sayfası çalışma saatlerini, adresi ve harita bağlantısını gösterir. Öneri ve şikâyet formu kullanıcının e-posta uygulamasında bir taslak açar.

### Yönetim Paneli

Ürünler ve duyurular panelde eklenebilir, düzenlenebilir ve silinebilir. Yeni ürün kategoriye göre listelenir. Yeni duyuru ana sayfadaki sıranın başına gelir ve liste beş duyuruyla sınırlı tutulur. Kayıtlar aynı site adresinde ve aynı tarayıcıda görüntülenir.

Ürün ekleme formunda ad, kategori, fiyat, açıklama ve görsel girilir. Duyuru formunda başlık, içerik ve görsel kullanılır. Belge alanları ve son geçerlilik tarihi duyuruya göre doldurulabilir. Düzenleme sırasında kayıt aynı kimlikle güncellenir. Bu sayede ürünün ayrıntı bağlantısı aynı ürünü açmaya devam eder.

## 4. Kullanılan Teknolojiler

| Teknoloji | Projedeki görevi |
| --- | --- |
| HTML | Sayfaların, menülerin ve formların yapısını oluşturur. |
| CSS | Renkleri, yazı tiplerini ve farklı ekran genişliklerindeki düzeni belirler. |
| JavaScript | Mobil menüyü, duyuru geçişlerini ve yönetim panelindeki işlemleri yürütür. |
| Tarayıcı yerel depolaması | Yönetim panelinden yapılan ürün ve duyuru değişikliklerini saklar. |
| Git ve GitHub | Kaynak dosyalarını ve değişiklik geçmişini saklar. |

## 5. Sistem Yapısı

| Dosya | Görevi |
| --- | --- |
| index.html | Açılış duyurularını, menüyü, galeriyi ve iletişim özetini gösterir. |
| urunlerimiz.html ve urun-detayi.html | Ürünleri kategorilerine göre listeler ve panelden eklenen ürünlerin ayrıntılarını açar. |
| duyurular.html ve duyurular.js | Duyuru arşivini ve gösterim denetimlerini içerir. |
| yonetim-paneli.html ve yonetim-giris.js | Örnek yönetim girişini ve kayıt formlarını içerir. |
| icerik-yonetimi.js | Kayıtları saklar ve ilgili ziyaretçi sayfalarında gösterir. |
| sayilarla-kafemiz.html | Kafeye ait sayısal bilgileri ve tercih grafiğini gösterir. |
| style.css ve main.js | Ortak görünümü, gezinmeyi ve sayfa etkileşimlerini düzenler. |
| asstes/ | Sitede kullanılan fotoğrafları ve diğer görselleri barındırır. |

Yeni bir ürün kaydedildiğinde içeriği tarayıcının yerel depolama alanına yazılır. Ürünlerimiz sayfası bu kaydı okuyup ilgili kategoriye bir kart ekler. Kartın bağlantısındaki ürün kimliği, ayrıntı sayfasına hangi kaydın gösterileceğini bildirir. Aynı yaklaşım duyuruları arşiv ve ana sayfa arasında paylaşmak için kullanılır.

## 6. Kurulum ve Çalıştırma

1. [Proje dosyalarını ZIP olarak indir](https://codeload.github.com/sueda-tut/kisa-bi-mola/zip/refs/heads/main) ve arşivden çıkar.
2. Ana sayfayı görmek için index.html dosyasını tarayıcıda aç.
3. Yönetim panelini denemek için yonetim-paneli.html dosyasını aç.
4. Bir kayıt ekledikten sonra aynı site adresi ve tarayıcı üzerinden ilgili sayfayı yenile.

## 7. Testler

- Edge’in telefon ve tablet görünümlerinde menünün açılması ve ürün kartlarının yerleşimi kontrol edildi.
- Yönetim paneline deneme ürünü ve duyuru eklenerek ziyaretçi sayfalarındaki konumları incelendi.
- Kaynak dosyalarında bulunan yerel bağlantılar ve JavaScript sözdizimi kontrol edildi.

## 8. Karşılaşılan Sorunlar ve Çözümleri

| Sorun | Çözüm |
| --- | --- |
| Mobil menü, sayfa aşağı kaydırıldığında görünmüyordu. | Açılır menü üst çubuğun dışına taşındı ve ekrana sabitlendi. Menü başlıklarının yazı stili eşitlendi. |
| Dar ekranda ürün kartları tek sütunda çok uzun bir liste oluşturuyordu. | Ana sayfa ve Ürünlerimiz sayfası için iki sütunlu düzen kullanıldı. Uzun adların ve fiyatların alt satıra geçmesi sağlandı. |
| Sonradan eklenen ürünler farklı biçimde açılıyordu. | Yeni ürünlere ortak ayrıntı sayfası bağlandı. Sayfa, ilgili kaydın fotoğrafını ve bilgilerini tarayıcıdan okur. |
| Yeni duyuru ana sayfada en sona ekleniyordu. | Yeni kayıt ilk sıraya alındı ve ana sayfada yalnızca beş duyuru gösterildi. Eski duyurular arşivde tutuldu. |

## 9. Canlı Demo

[Kısa Bi Mola? canlı demosunu aç](https://sueda-tut.github.io/kisa-bi-mola/)

[Kaynak dosyalarını ZIP olarak indir](https://codeload.github.com/sueda-tut/kisa-bi-mola/zip/refs/heads/main)

## 10. Ekran Görüntüleri

### Ana Sayfa

![Ana Sayfa](belgeler/ekran-goruntuleri/ana-sayfa.png)

### Ürünlerimiz

![Ürünlerimiz](belgeler/ekran-goruntuleri/urunlerimiz.png)

### Birimlerimiz

![Birimlerimiz](belgeler/ekran-goruntuleri/birimlerimiz.png)

### Hakkımızda

![Hakkımızda](belgeler/ekran-goruntuleri/hakkimizda.png)

### Misyon ve Vizyon

![Misyon ve Vizyon](belgeler/ekran-goruntuleri/misyon-ve-vizyon.png)

### Duyurular

![Duyurular](belgeler/ekran-goruntuleri/duyurular.png)

### Sayılarla Kafemiz

![Sayılarla Kafemiz](belgeler/ekran-goruntuleri/sayilarla-kafemiz.png)

### İletişim

![İletişim](belgeler/ekran-goruntuleri/iletisim.png)

### Yönetim Paneli Giriş Ekranı

![Yönetim Paneli Giriş Ekranı](belgeler/ekran-goruntuleri/yonetim-girisi.png)

### Yönetim Paneli

![Yönetim Paneli](belgeler/ekran-goruntuleri/yonetim-paneli.png)

## 11. Bilinen Eksikler

- Yönetim paneli ürünleri ve duyuruları düzenlemeyi destekler. Hakkımızda, Misyon ve Vizyon ve İletişim sayfalarının metinleri kaynak dosyalarından güncellenir.
- Yönetim panelinden eklenen kayıtlar kullanıldığı tarayıcıda saklanır. Başka cihazlarda aynı kayıtları göstermek için ortak veri depolaması gerekir.

## 12. Geliştirici

**Sueda Tut**  
Kocaeli Üniversitesi · Bilişim Sistemleri Mühendisliği  
TBL303 Web Tasarımı Dersi
