const products = [
  {
    icon:'RA', name:'Resim Atölyesi', status:'Canlı beta', state:'pilot', area:'education', category:'Çocuklar İçin Çizim', added:true,
    availability:'Vercel’de yayında • 5-6 yaş • resimler cihazda kalır',
    summary:'5-6 yaş için sesli çizim atölyesi: çizgi ısınmaları, adım adım resimler ve hayal gücü bilmeceleri.',
    desc:'Çocuğun izleyerek değil çizerek ilerlediği resim uygulaması.',
    detail:'Isınma yolları, adım adım çizimler, bilmeceli Sihirli Sandık, yarım resim tamamlama ve serbest çizim bölümleri var. Resimler yalnız cihazdaki galeride saklanır. Ev denemesi bekleyen ilk sürümdür.',
    primary:['Canlı betayı aç','https://urun-studyosu-ochre.vercel.app/resim-atolyesi/'], secondary:null
  },
  {
    icon:'Bİ', name:'Bip’le İngilizce', status:'Geliştiriliyor', state:'building', area:'education', category:'Çocuklar İçin İngilizce', added:true,
    availability:'Geliştirme aşamasında • herkese açık sürüm henüz yok',
    summary:'5-6 yaş için sesli İngilizce oyunu. Çocuk okumadan, robot Bip’i dinleyip dokunarak öğrenir.',
    desc:'Okuma bilmeyen çocuk için kısa oturumlu İngilizce oyunu.',
    detail:'Oyun dinleme ve dokunmayla ilerler, bir oturum 10 dakika sürer. İlerleme yalnız cihazda saklanır, kişisel bilgi istenmez.',
    waitlist:'Çıkınca haber ver',
    primary:null, secondary:null
  },
  {
    icon:'KB', name:'Kayıp Bavul', status:'Canlı beta', state:'pilot', area:'social', category:'Çiftler İçin Bulmaca', added:true,
    availability:'Vercel’de yayında • iki telefonla oynanır',
    summary:'İki kişinin iki ayrı telefondan ipuçlarını birbirine anlatarak çözdüğü bulmaca oyunu.',
    desc:'Ürün Stüdyosu’nun çiftler için hazırladığı ikinci ürün.',
    detail:'Her oyuncu kendi telefonunda farklı ipuçları görür. Bavulun sırrı ancak iki taraf gördüğünü anlatınca çözülür. Şu an deneme aşamasındadır.',
    primary:['Canlı betayı aç','https://urun-studyosu-ochre.vercel.app/kayip-bavul/'], secondary:null
  },
  {
    icon:'ÖT', name:'Ödeme Takip', status:'Canlı beta', state:'pilot', area:'productivity', category:'Aylık Ödeme Takibi', added:true,
    availability:'Vercel’de yayında • veriler cihazda kalır',
    summary:'Aylık sabit ödemeleri ve kart harcamalarını tek ekranda takip eder.',
    desc:'Ay içinde neyin ödendiğini, neyin kaldığını gösteren kişisel takip aracı.',
    detail:'Ödemeler yalnız kullanılan cihazda saklanır, kart ekstresi tarayıcının içinde okunur. İlk sürümdür.',
    primary:['Canlı betayı aç','https://odeme-takip-ebon.vercel.app'], secondary:null
  },
  {
    icon:'TH', name:'Tepe Hanı’nın Misafirleri', status:'Canlı beta', state:'pilot', area:'education', category:'Çocuk Hikâye Oyunu', added:true,
    availability:'Vercel’de yayında • tablet + telefon',
    summary:'Çocuğun tablette anlattığı misafiri, ebeveynin telefonda resimli kitapta bulduğu iki cihazlı hikâye oyunu.',
    desc:'Ürün Stüdyosu’nun ilk ürünü: aile içinde konuşmayı ve hayal gücünü başlatan etkileşimli masal.',
    detail:'Çocuk tablette kapıdan gelen misafirin hikâyesini anlatır, ebeveyn telefonda okuyup resimli kitapta o misafiri bulur. Yapay zekâ ajan ekibiyle bulunup üretilen ilk ürün.',
    primary:['Canlı demoyu aç','https://urun-studyosu-ochre.vercel.app'], secondary:null
  },
  {
    icon:'ER', name:'Emlak Radarı', status:'Canlı beta', state:'pilot', area:'business', category:'İcra & Banka İlanları', added:true,
    availability:'Vercel’de yayında • günlük tarama',
    summary:'İcra ve kurum ihalelerinde piyasa değerinin altındaki gayrimenkul ve araçları her gün tarar.',
    desc:'Ucuz fırsatı ilanlar arasında kaybolmadan bulmak için günlük fırsat radarı.',
    detail:'UYAP icra ve banka ilanlarını tarayıp piyasa değerine göre indirimli olanları öne çıkarır. Takip listesi için giriş isteğe bağlıdır.',
    primary:['Canlı demoyu aç','https://emlak-radar.vercel.app'], secondary:null
  },
  {
    icon:'MR', name:'Malzeme Robotu', status:'Canlı demo', state:'active', area:'naval', category:'Boru Malzeme Listesi', added:true,
    availability:'Vercel’de yayında',
    summary:'Sınıf, akışkan ve sisteme göre gemi boru malzeme listesini (valf, conta, cıvata, kelepçe) çıkarır.',
    desc:'Tersane ve yat projelerinde malzeme listesi hazırlamayı saatlerden dakikalara indiren seçim rehberi.',
    detail:'Klas kuralı, akışkan ve sistem seçimine göre Econosto kataloğundan valf önerir; conta, cıvata ve kelepçe kalemlerini proje bazında listeler.',
    primary:['Canlı demoyu aç','https://malzeme-robotu.vercel.app'], secondary:null
  },
  {
    icon:'SL', name:'Strategy Lab', status:'Canlı demo', state:'active', area:'trading', category:'Backtest Araştırması', added:true,
    availability:'Vercel’de yayında • canlı işlem kapalı',
    summary:'Trading stratejilerini canlı paraya dokunmadan geçmiş veride test eden araştırma paneli.',
    desc:'Fikirden önce kanıt: stratejiyi backtest ile ölç, sonra karar ver.',
    detail:'Yapay zekâ destekli strateji araştırma ve backtest paneli. Canlı işlem bilinçli olarak kapalıdır, yalnızca araştırma amaçlıdır.',
    primary:['Canlı demoyu aç','https://strategy-lab-blue.vercel.app'], secondary:null
  },
  {
    icon:'PM', name:'PropMatch', status:'Canlı demo', state:'active', area:'trading', category:'Seans Risk Hesaplayıcı', added:true,
    availability:'Vercel’de yayında • veriler tarayıcıda kalır',
    summary:'Prop firma challenge’larında her işlemin dolar riskini Masaniello mantığıyla hesaplar.',
    desc:'Seans ve hesap limitlerini aşmadan risk boyutlandırması yapan hesaplayıcı.',
    detail:'Masaniello tabanlı seans risk makinesi; seans ve hesap limitlerini izler. Yatırım tavsiyesi değildir.',
    primary:['Canlı demoyu aç','https://propmatch-zeta.vercel.app'], secondary:null
  },
  {
    icon:'HP', name:'Prop Hesap Takip', status:'Canlı demo', state:'active', area:'trading', category:'Hesap ve Limit Takibi', added:true,
    availability:'Vercel’de yayında • demo modu',
    summary:'Prop hesaplarının bakiye, maksimum kayıp ve günlük kâr/zarar durumunu tek ekranda izler.',
    desc:'Hesap limitlerini ve kalan kayıp payını gösteren takip paneli.',
    detail:'Her hesabın bakiyesini, maksimum kaybını, günlük kâr/zararını ve kalan limitini takip eder. Veriler tarayıcıda kalır, Excel yedeği alınabilir.',
    primary:['Canlı demoyu aç','https://hedge-takip.vercel.app'], secondary:null
  },
  {
    icon:'YK', name:'YorumKart', status:'Canlı beta', state:'pilot', area:'growth', category:'Google Yorum Artırma', added:true,
    availability:'Vercel’de yayında • 14 gün ücretsiz',
    summary:'QR/NFC kart ve WhatsApp mesajıyla işletmelerin müşterilerinden Google yorumu toplamasını sağlar.',
    desc:'Memnun müşteriyi yoruma, şikâyeti Google’a düşmeden önce geri bildirime çeviren panel.',
    detail:'Masadaki QR/NFC stand müşteriyi Google yorum ekranına götürür; WhatsApp hatırlatması ve özel not paneli içerir. Google İşletme Profili kurallarına uygun tasarlanmıştır.',
    primary:['Canlı demoyu aç','https://yorumkart.vercel.app'], secondary:null
  },
  {
    icon:'AR', name:'AppRadar', status:'Canlı demo', state:'active', area:'media', category:'Uygulama Güncelleme Rehberi', added:true,
    availability:'Vercel’de yayında',
    summary:'Popüler uygulamaların yeni sürümlerinde gerçekte neyin değiştiğini sade dille özetler.',
    desc:'Teknik sürüm notlarını eleyip işe yarayan değişiklikleri gösteren rehber.',
    detail:'Chrome, WhatsApp, Notion gibi uygulamaların yeni özelliklerini ve gözden kaçan ipuçlarını kart kart anlatır.',
    primary:['Canlı demoyu aç','https://app-radar-teal.vercel.app'], secondary:null
  },
  {
    icon:'DK', name:'Dert Kavanozu', status:'Canlı demo', state:'active', area:'social', category:'Anonim Empati', added:true,
    availability:'Vercel’de yayında • anonim',
    summary:'Derdini anonim bırakıp kavanozdan bir başkasının hikâyesini çektiğin empati deneyi.',
    desc:'Yargısız, isimsiz, insan insana küçük bir dayanışma alanı.',
    detail:'Kullanıcı önce kendi derdini bırakır, sonra başka birinin hikâyesine destek mesajı yazar. Profesyonel veya acil yardım hizmeti değildir.',
    primary:['Canlı demoyu aç','https://dert-kavanozu.vercel.app'], secondary:null
  },
  {
    icon:'SK', name:'SketchTrip', status:'Canlı demo', state:'active', area:'social', category:'Seyahat Eskiz Defteri', added:true,
    availability:'Vercel’de yayında',
    summary:'Gezi fotoğraflarını akrilik, suluboya ya da karakalem tarzında bir seyahat defterine dönüştürür.',
    desc:'Fotoğraflardan gezi albümü kurar, her sayfaya sanat tarzı ve not ekletir, albümü PDF olarak indirtir.',
    detail:'Galeriden toplu seçilen fotoğraflarla gezi albümü oluşturur. Her sayfaya beş tarzdan biri uygulanır (akrilik, Ege suluboya, karakalem, retro polaroid, pastel guaj) ve kaydırıcıyla orijinal fotoğrafla karşılaştırılır. Sayfalara başlık ve not eklenir, albüm defter görünümünde PDF olarak yazdırılır. Demoda albümler kaydedilmez, sayfa yenilenince sıfırlanır.',
    primary:['Canlı demoyu aç','https://sketchtrip.vercel.app'], secondary:null
  },
  {
    icon:'KM', name:'KM Takip', status:'İç kullanım', state:'active', area:'productivity', category:'Araç Km Takibi', added:true,
    availability:'Vercel’de yayında • iç kullanım',
    summary:'Ortak kullanılan şirket aracında yolculuk, teslim ve yakıt alımlarını kaydedip km dağılımını hesaplar.',
    desc:'Günlük iş payı ile kişisel kilometreyi ayıran, yakıt karşılığını gösteren takip aracı.',
    detail:'Yolculuk ve araç teslimlerini kaydeder, litre bazında yakıt alımlarını tutar; toplam mesafe, günlük iş payı ve kişisel km özetini çıkarır.',
    primary:['Canlı demoyu aç','https://km-takip.vercel.app'], secondary:null
  },
  {
    icon:'LD', name:'Legal Doc Generator', status:'Canlı demo', state:'active', area:'business', category:'Hukuki Belge Taslağı', added:true,
    availability:'Vercel’de yayında',
    summary:'Tahliye taahhütnamesi, kira sözleşmesi ve dilekçe gibi hukuki belgelerin taslağını formdan oluşturur.',
    desc:'Tekrar eden hukuki yazışmaları şablondan hızlıca hazırlamaya yönelik belge üretici.',
    detail:'Altı kategoride belge şablonu sunar; formu doldururken belgenin A4 önizlemesi canlı güncellenir ve yazdırılabilir.',
    primary:['Canlı demoyu aç','https://legal-doc-generator-gamma.vercel.app'], secondary:null
  },
  {
    icon:'SS', name:'Smart Stylist', status:'Canlı demo', state:'active', area:'social', category:'Yapay Zekâ Stil Asistanı', added:true,
    availability:'Vercel’de yayında',
    summary:'Boydan fotoğrafı inceleyip stil önerisi veren ve şık bir kombin görseli üreten asistan.',
    desc:'Kıyafet ve kombin seçiminde yapay zekâ destekli kişisel stil aracı.',
    detail:'Yüklenen fotoğrafı Gemini ile değerlendirir, Türkçe stil tavsiyesi yazar ve smart-casual tarzda bir kombin görseli oluşturur.',
    primary:['Canlı demoyu aç','https://smart-stylist-eta.vercel.app'], secondary:null
  },
  {
    icon:'VK', name:'Viennalife NFC Kart', status:'Canlı demo', state:'active', area:'business', category:'NFC Dijital Kartvizit',
    availability:'GitHub Pages • canlı demo',
    summary:'Tek dokunuşla rehbere kaydedilen NFC ve QR destekli mobil dijital kartvizit.',
    desc:'Fiziksel kartvizit ihtiyacını ortadan kaldıran, hızlı vCard indirme ve iletişim özellikli NFC kart çözümü.',
    detail:'Tek dokunuşla rehbere vCard kaydı, WhatsApp ve doğrudan arama butonları içeren mobil uyumlu NFC dijital kartvizit.',
    primary:['Canlı demoyu aç','https://erdempirci.github.io/viennalife-kart/'], secondary:null
  },
  {
    icon:'SR', name:'ShipReady', status:'Canlı demo', state:'active', area:'business', category:'Uygulama Yayın Süreci',
    availability:'Vercel’de yayında',
    summary:'App Store ve Google Play yayın sürecini tek kontrol akışına dönüştürür.',
    desc:'Mobil uygulama yayınlamayı teknik bir labirent olmaktan çıkaran yayın süreci aracı.',
    detail:'Derleme, mağaza gereksinimleri, yayın hazırlığı ve yayın kontrol noktalarını tek yerde anlaşılır hale getirir.',
    primary:['Canlı demoyu aç','https://shipready-mu.vercel.app'], secondary:null
  },
  {
    icon:'JF', name:'JobFit', status:'Canlı demo', state:'active', area:'career', category:'İş Başvuru Asistanı',
    availability:'Vercel’de yayında',
    summary:'CV ile iş ilanını karşılaştırıp başvuru uyumunu ve eksik noktaları hızlıca gösterir.',
    desc:'İş başvurusu öncesi “bu ilana ne kadar uyuyorum?” sorusuna hızlı ve somut cevap verir.',
    detail:'CV metni ile iş ilanını karşılaştırır; 0–100 eşleşme skoru, güçlü anahtar kelimeler ve başvuru önerileri üretir.',
    primary:['Canlı demoyu aç','https://job-fit-one.vercel.app'], secondary:null
  },
  {
    icon:'IF', name:'InternFlow', status:'Canlı demo', state:'active', area:'career', category:'Staj Eşleştirme',
    availability:'Vercel’de yayında',
    summary:'Mühendislik öğrencileri ile şirketlerin staj fırsatlarını yapay zeka ile eşleştirir.',
    desc:'Türkiye odaklı mühendislik staj eşleştirme ve yerleştirme platformu.',
    detail:'Öğrenci profili, yetenekler, bölüm, şehir ve şirket ihtiyaçlarını yapay zeka algoritması ile bir araya getirerek staj eşleşmesi sağlar.',
    primary:['Canlı demoyu aç','https://intern-flow-eta.vercel.app'], secondary:null
  },
  {
    icon:'MF', name:'MarineFlow', status:'Canlı demo', state:'active', area:'naval', category:'Hidrolik Hesap',
    availability:'Vercel’de yayında',
    summary:'Gemi boru hatlarında basınç kaybı ve gerekli pompa basma yüksekliğini hızlıca hesaplar.',
    desc:'Tek boru hattı için Darcy-Weisbach, fitting kayıpları ve toplam basma yüksekliği hesabını tek ekranda toplar.',
    detail:'Debi, çap, uzunluk, fitting ve statik yükseklik girdilerinden sürtünme ve yerel kayıplar ve gerekli pompa basma yüksekliği üretir.',
    primary:['Canlı demoyu aç','https://marine-flow-tau.vercel.app'], secondary:null
  },
  {
    icon:'FL', name:'ForexLab', status:'Canlı demo', state:'active', area:'trading', category:'Strateji ve Sinyal Laboratuvarı',
    availability:'Vercel’de yayında',
    summary:'H1 kapanış bazlı forex strateji sinyallerini, webhook ve panel akışında test eder.',
    desc:'Manuel stratejiyi ölçülebilir ve tekrar test edilebilir bir araştırma sistemine dönüştüren trading laboratuvarı.',
    detail:'H1 EBP sinyallerini TradingView Pine ile yakalar, webhook üzerinden sunucuda doğrular ve canlı panelde sunar.',
    primary:['Canlı demoyu aç','https://forex-lab-nine.vercel.app'], secondary:null
  },
  {
    icon:'TR', name:'TradeDeck', status:'Canlı demo', state:'active', area:'trading', category:'Hesap Risk Takibi',
    availability:'Vercel’de yayında',
    summary:'MT4, MT5 ve cTrader hesaplarını özsermaye, günlük kâr/zarar ve drawdown açısından tek panelde izler.',
    desc:'Prop ve kişisel trading hesaplarının risk kurallarını mobil odaklı tek ekranda toplar.',
    detail:'Portföy özsermayesi, günlük kâr/zarar, hesap kartları ve drawdown kullanımını tek ekranda takip eder.',
    primary:['Canlı demoyu aç','https://tradedeck-one.vercel.app'], secondary:null
  },
  {
    icon:'SM', name:'SpecMatch', status:'Canlı demo', state:'active', area:'business', category:'Teknik Şartname Eşleştirme',
    availability:'Vercel’de yayında',
    summary:'Teknik şartname ve ürün gereksinimlerini otomatik olarak karşılaştırıp eşleştirir.',
    desc:'Mühendislik ve ihale süreçlerinde şartname uyumluluk analizini hızlandıran karar aracı.',
    detail:'Şartname maddeleri ile ürün teknik föylerini eşleştirerek uygunluk ve sapma raporu üretir.',
    primary:['Canlı demoyu aç','https://specmatch-nine.vercel.app'], secondary:null
  },
  {
    icon:'ST', name:'SpoolTrack', status:'Canlı demo', state:'active', area:'naval', category:'Üretim Takibi',
    availability:'Vercel’de yayında • telefona kurulabilir',
    summary:'Spool ve ISO üretimini bölge, sistem, revizyon ve durum bazında sahadan takip eder.',
    desc:'Gemi ve yat projelerinde mekanik imalat ilerlemesini sahadan takip etmeye yönelik mobil araç.',
    detail:'Üretim ilerlemesini sistem, bölge, spool ve ISO bazında sahadan telefondan takip etmeyi sağlar.',
    primary:['Canlı demoyu aç','https://spooltrack-coral.vercel.app'], secondary:null
  },
  {
    icon:'PA', name:'P&ID Analyst', status:'Canlı demo', state:'active', area:'naval', category:'Teknik Doküman Analizi',
    availability:'Vercel’de yayında',
    summary:'P&ID PDF’lerini analiz edip ekipman, hat ve malzeme ilişkilerini daha hızlı incelemeye yardımcı olur.',
    desc:'Gemi mühendisliği ekipleri için P&ID inceleme ve ilk malzeme çıkarım aracıdır.',
    detail:'P&ID PDF analizi ve malzeme listesi çıkarma süreçlerindeki manuel emeği azaltır.',
    primary:['Canlı demoyu aç','https://pid-analist.vercel.app'], secondary:null
  },
  {
    icon:'TD', name:'TeacherDesk', status:'Canlı demo', state:'active', area:'education', category:'Öğretmen İş Takibi',
    availability:'Vercel’de yayında',
    summary:'Öğretmenlerin ders, nöbet ve görevlendirme listelerini tek yerde takip etmesini kolaylaştırır.',
    desc:'Öğretmenin günlük okul planını tek ekranda görünür hale getiren takip aracı.',
    detail:'Ders listeleri, nöbet planı ve öğretmen görevlendirmelerini tek yerde toplar.',
    primary:['Canlı demoyu aç','https://schoolflow-ai.vercel.app'], secondary:null
  },
  {
    icon:'MB', name:'MindBack', status:'Canlı demo', state:'active', area:'social', category:'Odak Farkındalığı',
    availability:'Vercel’de yayında • telefona kurulabilir',
    summary:'Zihnin dağıldığını tek dokunuşla kaydedip tekrar mevcut işe dönmeyi kolaylaştırır.',
    desc:'Dikkat dağınıklığını bastırmak yerine fark edip “sonra” listesine park eden kişisel odak aracı.',
    detail:'Günün tek odağı, tek dokunuşla zihin dağılması kaydı ve 7 günlük metrikler sunar.',
    primary:['Canlı demoyu aç','https://mindback-navy.vercel.app'], secondary:null
  },
  {
    icon:'RT', name:'Rutin', status:'Canlı demo', state:'active', area:'social', category:'Alışkanlık ve Rutin Takibi',
    availability:'Vercel’de yayında • telefona kurulabilir',
    summary:'Günlük alışkanlık, seri, kilo ve günün odağını tek mobil akışta takip eder.',
    desc:'Karmaşık planlama yerine günlük rutinin görülmesini ve tamamlanmasını kolaylaştırır.',
    detail:'Günlük alışkanlık listesi, tamamlanma oranı, seri ve kilo takibi sunar.',
    primary:['Canlı demoyu aç','https://rutin-drab.vercel.app'], secondary:null
  },
  {
    icon:'KP', name:'Kapış Live', status:'Canlı beta', state:'pilot', area:'social', category:'Sosyal Tahmin',
    availability:'Vercel’de yayında • beta',
    summary:'İki seçenek arasında hızlı tahmin/oy verme deneyimini canlı eşleşmelerle test eder.',
    desc:'Sağa/sola seçim mantığını sosyal tahmin ve karşılaştırma deneyimine dönüştüren canlı beta.',
    detail:'Profiller, oylar ve eşleşmeler üzerinden kullanıcı davranışını ölçen sosyal tahmin aracı.',
    primary:['Canlı betayı aç','https://kapis-live.vercel.app'], secondary:null
  },
  {
    icon:'KN', name:'Kalori Notu', status:'Canlı demo', state:'active', area:'social', category:'Kişisel Takip',
    availability:'Vercel’de yayında',
    summary:'Yemeğin fotoğrafından yaklaşık kalori tahminiyle hızlı günlük kayıt oluşturur.',
    desc:'Kalori takibini uzun formlar yerine hızlı fotoğraf kaydına indiren kişisel takip aracı.',
    detail:'Günlük yeme içme farkındalığını düşük sürtünmeli bir kayıt alışkanlığına dönüştürür.',
    primary:['Canlı demoyu aç','https://kalori-notu.vercel.app'], secondary:null
  },
  {
    icon:'MP', name:'MutfakPlan', status:'Canlı demo', state:'active', area:'social', category:'Ev Yardımcısı',
    availability:'Vercel’de yayında',
    summary:'Evdeki malzemelerden ne pişirilebileceğini gösterir ve eksikleri alışveriş listesine dönüştürür.',
    desc:'“Bugün ne pişirsem?” sorusunu birkaç dokunuşta plana dönüştüren günlük yaşam aracı.',
    detail:'Evdeki malzemeleri değerlendirip tarifler önerir ve eksik ürünleri listeye ekler.',
    primary:['Canlı demoyu aç','https://yemek-fikirleri.vercel.app'], secondary:null
  },
  {
    icon:'OT', name:'Oyun Alanı Takip', status:'Canlı demo', state:'active', area:'business', category:'İşletme Operasyonları',
    availability:'Vercel’de yayında • telefona kurulabilir',
    summary:'Çocuk oyun alanlarında giriş-çıkış, süre ve günlük operasyon takibini telefondan kolaylaştırır.',
    desc:'Oyun alanı işletmelerinin masa başı yerine sahadan yönetilmesine yardımcı olan mobil operasyon uygulaması.',
    detail:'Çocukların giriş-çıkış akışı, kullanım süresi ve günlük işletme takibini tek ekranda toplar.',
    primary:['Canlı demoyu aç','https://oyun-alani.vercel.app'], secondary:null
  },
  {
    icon:'PDF', name:'PDF Düzenleyici', status:'Canlı demo', state:'active', area:'productivity', category:'Belge Aracı',
    availability:'Vercel’de yayında',
    summary:'PDF içindeki metinleri çıkarmaya, incelemeye ve düzenleme akışını hızlandırmaya yardımcı olur.',
    desc:'Tarayıcı tabanlı PDF görüntüleme, metin çıkarma ve düzenleme aracı.',
    detail:'PDF sayfalarındaki metinleri çıkarıp düzenleme süreçlerini kolaylaştırır.',
    primary:['Canlı demoyu aç','https://pdf-duzenliyici.vercel.app'], secondary:null
  },
  {
    icon:'RV', name:'Review Analyzer', status:'Canlı demo', state:'active', area:'growth', category:'Müşteri İçgörüsü',
    availability:'Vercel’de yayında • demo',
    summary:'Müşteri yorumlarını inceleyip tekrar eden sorunları ve ürün sinyallerini görünür hale getirir.',
    desc:'Ham yorumları ürün kararına dönüşebilecek müşteri içgörülerine çevirir.',
    detail:'Tekrar eden sorunları, olumlu sinyalleri ve ürün geliştirme fırsatlarını raporlar.',
    primary:['Canlı demoyu aç','https://proof-coral-two.vercel.app'], secondary:null
  },
  {
    icon:'GE', name:'Growth Engine', status:'İç kullanım', state:'active', area:'growth', category:'Portföy Büyüme Operasyonları',
    availability:'Vercel’de yayında • iç kullanım, ilk sürüm',
    summary:'Project Factory ürünleri için büyüme, SEO, sosyal medya ve kampanya çalışmalarını tek panelde toplar.',
    desc:'Portföy genelinde büyüme işlerini proje bazında görünür hale getiren ortak büyüme paneli.',
    detail:'Proje bazlı skorlar, pazarlama ajanları ve günlük özet alanı sunar.',
    primary:['Canlı paneli aç','https://project-factory-growth-engine.vercel.app'], secondary:null
  },
  {
    icon:'YT', name:'YouTube Translator', status:'Beta', state:'pilot', area:'media', category:'Seslendirme ve Çeviri',
    availability:'Deneme sürümü • Windows + Chrome',
    summary:'İngilizce YouTube videolarını izlerken Türkçe seslendirme üretir.',
    desc:'Gerçek zamanlıya yakın Türkçe dublaj prototipi.',
    detail:'Konuşmayı yakalayıp Türkçe ses üretmek için yerel model ve metinden sese (TTS) akışı kullanır.',
    primary:['Deneme sürümünü indir','/downloads/YouTube-Translator-Beta-0.3.1.zip'],
    secondary:['Geri bildirim','mailto:hello@trendflowapp.com?subject=YouTube%20Translator%20Beta%20Geri%20Bildirim'],
    downloadPending:false
  },
  {
    icon:'AV', name:'Answer Visibility', status:'Pilot', state:'pilot', area:'growth', category:'Marka Görünürlüğü',
    availability:'Müşteri pilotu aktif • herkese açık sürüm henüz yok',
    summary:'Bir markanın cevap motorlarında rakiplere karşı ne kadar görünür olduğunu ölçer.',
    desc:'ChatGPT ve benzeri motorlardaki marka görünürlüğünü kıyaslayan analiz sistemi.',
    detail:'Marka ve rakip bazında görünürlük sorguları üreterek raporlar.',
    waitlist:'Pilota katıl',
    primary:null, secondary:null
  },
  {
    icon:'UG', name:'UGC Engine', status:'Canlı test', state:'pilot', area:'growth', category:'Müşteri Kazanımı',
    availability:'Gerçek müşteri mesajlarıyla test ediliyor',
    summary:'Marka bulma, mesaj hazırlama ve takip işini tek satış akışında toplar.',
    desc:'Küçük markalar için UGC fırsatı bulma ve takip operasyonunu hızlandırır.',
    detail:'Potansiyel müşteri bulma ve kişiselleştirilmiş mesaj takibini tek akışta toplar.',
    waitlist:'Pilota katıl',
    primary:null, secondary:null
  },
  {
    icon:'LO', name:'LifeOS', status:'Geliştiriliyor', state:'building', area:'productivity', category:'Odak ve Önceliklendirme',
    availability:'Geliştirme aşamasında • herkese açık sürüm henüz yok',
    summary:'Hangi projeye devam edip hangisini durdurman gerektiğini görünür hale getirir.',
    desc:'Projeleri sıralayan, gerektiğinde DUR / DEVAM kararı veren odak sistemi.',
    detail:'Fikir kasası, puanlama ve DUR/DEVAM akışıyla daha fazla iş bitirmeyi hedefler.',
    waitlist:'Çıkınca haber ver',
    primary:null, secondary:null
  },
  {
    icon:'MT', name:'MailTask', status:'Beta', state:'local', area:'productivity', category:'E-posta Verimliliği',
    availability:'Deneme sürümü • Windows + Outlook',
    summary:'Outlook maillerini görev, öncelik ve takip listesine dönüştürür.',
    desc:'Mail trafiğini yapılacak işe çeviren yerel masaüstü yardımcısı.',
    detail:'Mail içeriği yerelde işlenerek konuşma özeti ve görev listesi üretir.',
    waitlist:'Beta için sıraya gir',
    primary:null,
    secondary:null,
    downloadPending:true
  },
  {
    icon:'TF', name:'TrendFlow', status:'Yayında', state:'active', area:'growth', category:'Pazar İstihbaratı',
    availability:'Web sitesi aktif',
    summary:'Trend, uygulama ve ürün fırsatlarını keşfetmek için sinyalleri tek merkezde toplar.',
    desc:'Yeni fırsatları araştırmayı hızlandıran pazar keşif ürünü.',
    detail:'Trend ve ürün fırsatlarını tek merkezde toplayan istihbarat aracı.',
    primary:['Web sitesini aç','https://trendflowapp.com'], secondary:null
  },
  {
    icon:'MC', name:'Marine Calculation', status:'Araç seti', state:'local', area:'naval', category:'Mühendislik Hesapları',
    availability:'Hesaplama araç seti • web demosu henüz yok',
    summary:'Gemi ve yat projelerindeki mühendislik hesaplarını küçük araçlara dönüştürür.',
    desc:'Gemi mühendisliği hesaplarını hızlandırmak için geliştirilen araç seti.',
    detail:'Tekrar eden mühendislik hesaplarını standartlaştırmak için geliştirilmektedir.',
    waitlist:'Erken erişim iste',
    primary:null, secondary:null
  },
  {
    icon:'DA', name:'DosyaAsistanı', status:'Yerel', state:'local', area:'productivity', category:'Belge Otomasyonu',
    availability:'Yerel masaüstü aracı • web üzerinden açılmaz',
    summary:'Teknik dosyaları başlık ve antet bilgilerine göre otomatik isimlendirir ve sınıflandırır.',
    desc:'Dağınık teknik dokümanları sınıflandıran yerel dosya düzenleme yardımcısı.',
    detail:'PDF, Excel, DWG dosyalarını antet bilgilerine göre otomatik adlandırır.',
    waitlist:'Erken erişim iste',
    primary:null, secondary:null
  }
];


const AREAS = {
  all:'Tümü', yeni:'Yeni eklenenler', naval:'Gemi Mühendisliği', trading:'Trading', career:'Kariyer', business:'İş Araçları',
  growth:'Büyüme', social:'Günlük Yaşam', education:'Eğitim', productivity:'Verimlilik', media:'Medya'
};

// Üretim hattı: şu an üzerinde çalışılan projeler. Durum değişince yalnız "asama" değerini değiştir.
// 0 Geliştirme, 1 Test, 2 Yayın hazırlığı, 3 Canlı. Kaynak: Proje takip çizelgesi, 30 Aralık 2026.
const ASAMA = ['Geliştirme','Test','Yayın hazırlığı','Canlı'];
const HAT = [
  {ad:'YorumKart', urun:'YorumKart', asama:2, is:'İşletmeler için Google yorumu toplama'},
  {ad:'Malzeme Robotu', urun:'Malzeme Robotu', asama:1, is:'Gemi borulaması için malzeme listesi'},
  {ad:'Emlak Radarı', urun:'Emlak Radarı', asama:3, is:'İcra ve banka ilanlarında fırsat taraması'},
  {ad:'SpoolTrack', urun:'SpoolTrack', asama:0, is:'Tersanede spool ve ISO takibi'},
  {ad:'Ürün Stüdyosu', urun:'Tepe Hanı’nın Misafirleri', asama:0, is:'Aile ve çiftler için hikâye oyunları'},
  {ad:'Resim Atölyesi', urun:'Resim Atölyesi', asama:1, is:'5-6 yaş için sesli çizim atölyesi'},
  {ad:'Bip’le İngilizce', urun:'Bip’le İngilizce', asama:0, is:'5-6 yaş için sesli İngilizce oyunu'},
  {ad:'Ödeme Takip', urun:'Ödeme Takip', asama:3, is:'Aylık sabit ödemeler ve kart harcamaları'},
  {ad:'Strategy Lab', urun:'Strategy Lab', asama:3, is:'Trading stratejisi araştırma ve backtest'}
];
const BANT = ['Resim Atölyesi','Bip’le İngilizce','Kayıp Bavul','Malzeme Robotu','YorumKart','Emlak Radarı','Tepe Hanı’nın Misafirleri','SpoolTrack','Strategy Lab','ShipReady','SketchTrip','MarineFlow'];

// Ürün sayfalarından alınan küçük önizleme görselleri (previews/*.webp, 640x400)
const SHOTS = {
  'Resim Atölyesi':'resim-atolyesi',
  'Bip’le İngilizce':'bip',
  'Kayıp Bavul':'kayip-bavul',
  'Tepe Hanı’nın Misafirleri':'tepe-hani',
  'Emlak Radarı':'emlak-radar',
  'Malzeme Robotu':'malzeme-robotu',
  'Strategy Lab':'strategy-lab',
  'PropMatch':'propmatch',
  'YorumKart':'yorumkart',
  'AppRadar':'app-radar',
  'Dert Kavanozu':'dert-kavanozu',
  'SketchTrip':'sketchtrip',
  'ShipReady':'shipready',
  'JobFit':'job-fit',
  'InternFlow':'intern-flow',
  'MarineFlow':'marine-flow',
  'ForexLab':'forex-lab',
  'TradeDeck':'tradedeck',
  'SpecMatch':'specmatch',
  'SpoolTrack':'spooltrack',
  'P&ID Analyst':'pid-analist',
  'MindBack':'mindback',
  'Rutin':'rutin',
  'Kalori Notu':'kalori-notu',
  'MutfakPlan':'mutfakplan',
  'Oyun Alanı Takip':'oyun-alani',
  'PDF Düzenleyici':'pdf-duzenleyici',
  'Review Analyzer':'review-analyzer',
  'TrendFlow':'trendflow'
};
const shotOf = p => SHOTS[p.name] ? `./previews/${SHOTS[p.name]}.webp` : '';
const isLive = p => p.primary && p.primary[1].startsWith('http');
const $ = s => document.querySelector(s);
const grid = $('#product-grid'), modal = $('#product-modal'), modalContent = $('#modal-content');
const filters = $('#filters'), search = $('#search'), emptyState = $('#empty');
let currentFilter = 'all';

function esc(s){return String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const areaLabel = p => AREAS[p.area] || '';
const byName = n => products.find(p => p.name === n);
const inFilter = (p,k) => k==='all' || (k==='yeni' ? !!p.added : p.area===k);
// Görseli olmayan ürünlerde kısaltma plakası gösterilir
function shotMarkup(p, lazy=true){
  const src = shotOf(p), plate = `<span class="plate" aria-hidden="true">${esc(p.icon)}</span>`;
  return `<div class="shot">${plate}${src?`<img src="${src}" alt="" width="640" height="400" ${lazy?'loading="lazy"':''} decoding="async" onerror="this.remove()">`:''}</div>`;
}

function linkMarkup(link, cls='', p=null){
  if (!link) return '';
  const [label,url] = link, ext = url.startsWith('http'), zip = url.endsWith('.zip');
  return `<a class="${cls}" href="${esc(url)}" ${ext?'target="_blank" rel="noreferrer"':''} ${zip?'download':''}${trackAttr(p)}>${esc(label)}</a>`;
}

// Ziyaret ölçümü (Vercel Web Analytics). Hobby planında özel olay yok, bu yüzden
// detay açma ve link tıklamaları sanal sayfa görüntülemesi olarak sayılır:
//   /detay/<ürün>  -> ürünün detay penceresi açıldı
//   /tiklama/<ürün> -> ürünün demo, indirme ya da bekleme listesi linkine basıldı
const TR_MAP = {'ç':'c','ğ':'g','ı':'i','i̇':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
const slugOf = p => p.name.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>TR_MAP[c]||c)
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const trackAttr = p => p ? ` data-urun="${esc(slugOf(p))}"` : '';
function olc(tur, p){
  const slug = typeof p === 'string' ? p : (p ? slugOf(p) : '');
  if (!slug || typeof window.va !== 'function') return;
  try { window.va('pageview', { route: `/${tur}/[urun]`, path: `/${tur}/${slug}` }); } catch (_) {}
}

const CONTACT = 'hello@trendflowapp.com';
function waitlistHref(p){
  const subject = `Bekleme listesi: ${p.name}`;
  const body = `Merhaba,\n\n${p.name} kullanıma açıldığında bana haber verir misiniz?\n\nAdım:\nNe için kullanmak istiyorum (isteğe bağlı):\n`;
  return `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function waitlistMarkup(p, cls){
  if (!p.waitlist || p.primary) return '';
  return `<a class="${cls}" href="${esc(waitlistHref(p))}"${trackAttr(p)}>${esc(p.waitlist)}</a>`;
}

function cardMarkup(p){
  return `<article class="card">
    ${shotMarkup(p)}
    <div class="card-body">
      <h3><button type="button" class="open" data-product="${products.indexOf(p)}">${esc(p.name)}</button></h3>
      <p>${esc(p.summary)}</p>
      <div class="card-foot"><span class="badge ${esc(p.state)}">${esc(p.status)}</span>${p.primary?linkMarkup(p.primary,'go',p):waitlistMarkup(p,'go')}</div>
    </div>
  </article>`;
}

function render(){
  const q = search.value.trim().toLocaleLowerCase('tr');
  const list = products.filter(p => inFilter(p,currentFilter) &&
    (!q || [p.name,p.summary,p.desc,p.category,areaLabel(p)].join(' ').toLocaleLowerCase('tr').includes(q)));
  grid.innerHTML = list.map(cardMarkup).join('');
  emptyState.hidden = list.length > 0;
  $('#count').textContent = `${list.length} ürün gösteriliyor`;
}

function renderFilters(){
  const keys = Object.keys(AREAS).filter(k => products.some(p=>inFilter(p,k)));
  filters.innerHTML = keys.map(k=>`<button class="filter" data-filter="${k}" type="button" aria-pressed="${k===currentFilter}">${AREAS[k]} <span>${products.filter(p=>inFilter(p,k)).length}</span></button>`).join('');
}

function renderBelt(){
  const box = (p,copy) => `<button type="button" class="box" data-product="${products.indexOf(p)}"${copy?' tabindex="-1" aria-hidden="true"':''}>${shotMarkup(p,false)}<b>${esc(p.name)}</b></button>`;
  const list = BANT.map(byName).filter(Boolean);
  $('#belt').innerHTML = list.map(p=>box(p,false)).join('') + list.map(p=>box(p,true)).join('');
}

function renderLine(){
  $('#line').innerHTML = HAT.map(h=>{
    const p = byName(h.urun);
    return `<li class="job">
      <div class="job-name"><button type="button" class="open" data-product="${products.indexOf(p)}">${esc(h.ad)}</button><span>${esc(h.is)}</span></div>
      <ol class="track" aria-label="Aşama: ${ASAMA[h.asama]}">${ASAMA.map((a,i)=>`<li class="${i<h.asama?'done':i===h.asama?'now':''}"${i===h.asama?' aria-current="step"':''}><span>${a}</span></li>`).join('')}</ol>
    </li>`;
  }).join('');
}

function openModal(p){
  if (!p) return;
  modalContent.innerHTML = `${shotMarkup(p,false)}
    <div class="modal-body">
      <p class="modal-cat">${esc(areaLabel(p))}, ${esc(p.category)}</p>
      <h2 id="modal-title">${esc(p.name)}</h2>
      <p class="modal-lead">${esc(p.detail)}</p>
      <p class="modal-state"><span class="badge ${esc(p.state)}">${esc(p.status)}</span> ${esc(p.availability)}</p>
      ${p.downloadPending?'<p class="note">İndirilebilir beta paketi hazırlanıyor.</p>':''}
      ${p.waitlist && !p.primary?'<p class="note">Henüz herkese açık değil. Butona basınca hazır bir e-posta açılır, göndermen yeterli.</p>':''}
      <div class="actions">${linkMarkup(p.primary,'btn dark',p)}${waitlistMarkup(p,'btn dark')}${linkMarkup(p.secondary,'btn line',p)}</div>
    </div>`;
  modal.showModal(); document.body.classList.add('modal-open');
  olc('detay', p);
}
modal.addEventListener('close', ()=>document.body.classList.remove('modal-open'));
modal.addEventListener('click', e=>{ if (e.target===modal || e.target.closest('[data-close-modal]')) modal.close(); });

filters.addEventListener('click', e=>{
  const b = e.target.closest('.filter'); if(!b) return;
  currentFilter = b.dataset.filter; renderFilters(); render();
  filters.querySelector(`[data-filter="${currentFilter}"]`).focus();
});
search.addEventListener('input', render);
document.addEventListener('click', e=>{
  const a = e.target.closest('a');
  if (a) { if (a.dataset.urun) olc('tiklama', a.dataset.urun); return; }
  const el = e.target.closest('[data-product]');
  if (el) openModal(products[Number(el.dataset.product)]);
});
$('#belt-toggle').addEventListener('click', e=>{
  const dur = $('#belt').classList.toggle('dur');
  e.currentTarget.setAttribute('aria-pressed', dur); e.currentTarget.textContent = dur ? 'Bandı çalıştır' : 'Bandı durdur';
});
$('#stat-products').textContent = products.length;
$('#stat-live').textContent = products.filter(isLive).length;
$('#year').textContent = new Date().getFullYear();
renderBelt(); renderLine(); renderFilters(); render();
