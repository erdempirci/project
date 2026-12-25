const products = [
  {
    icon:'TH', name:'Tepe Hanı’nın Misafirleri', status:'Live beta', state:'pilot', area:'education', category:'Çocuk Hikâye Oyunu', added:true,
    availability:'Vercel production • tablet + telefon',
    summary:'Çocuğun tablette anlattığı misafiri, ebeveynin telefonda resimli kitapta bulduğu iki cihazlı hikâye oyunu.',
    desc:'Ürün Stüdyosu’nun ilk ürünü: aile içinde konuşmayı ve hayal gücünü başlatan etkileşimli masal.',
    detail:'Çocuk tablette kapıdan gelen misafirin hikâyesini anlatır, ebeveyn telefonda okuyup resimli kitapta o misafiri bulur. AI ajan ekibiyle bulunup üretilen ilk ürün.',
    primary:['Canlı demoyu aç','https://urun-studyosu-ochre.vercel.app'], secondary:null
  },
  {
    icon:'ER', name:'Emlak Radarı', status:'Live beta', state:'pilot', area:'business', category:'İcra & Banka İlanları', added:true,
    availability:'Vercel production • günlük tarama',
    summary:'İcra ve kurum ihalelerinde piyasa değerinin altındaki gayrimenkul ve araçları her gün tarar.',
    desc:'Ucuz fırsatı ilanlar arasında kaybolmadan bulmak için günlük fırsat radarı.',
    detail:'UYAP icra ve banka ilanlarını tarayıp piyasa değerine göre indirimli olanları öne çıkarır. Takip listesi için giriş isteğe bağlıdır.',
    primary:['Canlı demoyu aç','https://emlak-radar.vercel.app'], secondary:null
  },
  {
    icon:'MR', name:'Malzeme Robotu', status:'Live demo', state:'active', area:'naval', category:'Piping BOM', added:true,
    availability:'Vercel production • canlı',
    summary:'Sınıf, akışkan ve sisteme göre gemi boru malzeme listesini (valf, conta, cıvata, kelepçe) çıkarır.',
    desc:'Tersane ve yat projelerinde BOM hazırlamayı saatlerden dakikalara indiren seçim rehberi.',
    detail:'Klas kuralı, akışkan ve sistem seçimine göre Econosto kataloğundan valf önerir; conta, cıvata ve kelepçe kalemlerini proje bazında listeler.',
    primary:['Canlı demoyu aç','https://malzeme-robotu.vercel.app'], secondary:null
  },
  {
    icon:'SL', name:'Strategy Lab', status:'Live demo', state:'active', area:'trading', category:'Backtest Research', added:true,
    availability:'Vercel production • canlı işlem kapalı',
    summary:'Trading stratejilerini canlı paraya dokunmadan geçmiş veride test eden araştırma paneli.',
    desc:'Fikirden önce kanıt: stratejiyi backtest ile ölç, sonra karar ver.',
    detail:'AI destekli strateji araştırma ve backtest paneli. Canlı işlem bilinçli olarak kapalıdır, yalnızca araştırma amaçlıdır.',
    primary:['Canlı demoyu aç','https://strategy-lab-blue.vercel.app'], secondary:null
  },
  {
    icon:'PM', name:'PropMatch', status:'Live demo', state:'active', area:'trading', category:'Session Risk Calculator', added:true,
    availability:'Vercel production • veriler tarayıcıda kalır',
    summary:'Prop firma challenge’larında her işlemin dolar riskini Masaniello mantığıyla hesaplar.',
    desc:'Seans ve hesap limitlerini aşmadan risk boyutlandırması yapan hesaplayıcı.',
    detail:'Masaniello tabanlı seans risk makinesi; seans/hesap limitlerini izler ve küçük bir altın pozisyonuyla hedge senaryosu modeller. Yatırım tavsiyesi değildir.',
    primary:['Canlı demoyu aç','https://propmatch-zeta.vercel.app'], secondary:null
  },
  {
    icon:'HP', name:'Hedge Prop Takip', status:'Live demo', state:'active', area:'trading', category:'Prop Account Tracker', added:true,
    availability:'Vercel production • demo modu',
    summary:'Farklı firmalardaki eşleşmiş prop hesaplarının bakiye, max loss ve günlük P/L durumunu tek ekranda izler.',
    desc:'Hedge eşleşmelerinde güvenli lot önerisi veren hesap takip paneli.',
    detail:'Hesap bakiyesi, maksimum kayıp, günlük kâr/zarar ve açık pozisyonları takip eder; eşleşmiş hesaplar için güvenli işlem büyüklüğü önerir.',
    primary:['Canlı demoyu aç','https://hedge-takip.vercel.app'], secondary:null
  },
  {
    icon:'YK', name:'YorumKart', status:'Live beta', state:'pilot', area:'growth', category:'Google Review Growth', added:true,
    availability:'Vercel production • 14 gün ücretsiz',
    summary:'QR/NFC kart ve WhatsApp mesajıyla işletmelerin müşterilerinden Google yorumu toplamasını sağlar.',
    desc:'Memnun müşteriyi yoruma, şikâyeti Google’a düşmeden önce geri bildirime çeviren panel.',
    detail:'Masadaki QR/NFC stand müşteriyi Google yorum ekranına götürür; WhatsApp hatırlatması ve özel not paneli içerir. Google İşletme Profili kurallarına uygun tasarlanmıştır.',
    primary:['Canlı demoyu aç','https://yorumkart.vercel.app'], secondary:null
  },
  {
    icon:'AR', name:'AppRadar', status:'Live demo', state:'active', area:'media', category:'App Update Guide', added:true,
    availability:'Vercel production • canlı',
    summary:'Popüler uygulamaların yeni sürümlerinde gerçekte neyin değiştiğini sade dille özetler.',
    desc:'Teknik sürüm notlarını eleyip işe yarayan değişiklikleri gösteren rehber.',
    detail:'Chrome, WhatsApp, Notion gibi uygulamaların yeni özelliklerini ve gözden kaçan ipuçlarını kart kart anlatır.',
    primary:['Canlı demoyu aç','https://app-radar-teal.vercel.app'], secondary:null
  },
  {
    icon:'DK', name:'Dert Kavanozu', status:'Live demo', state:'active', area:'social', category:'Anonymous Empathy', added:true,
    availability:'Vercel production • anonim',
    summary:'Derdini anonim bırakıp kavanozdan bir başkasının hikâyesini çektiğin empati deneyi.',
    desc:'Yargısız, isimsiz, insan insana küçük bir dayanışma alanı.',
    detail:'Kullanıcı önce kendi derdini bırakır, sonra başka birinin hikâyesine destek mesajı yazar. Profesyonel veya acil yardım hizmeti değildir.',
    primary:['Canlı demoyu aç','https://dert-kavanozu.vercel.app'], secondary:null
  },
  {
    icon:'SK', name:'SketchTrip', status:'Live demo', state:'active', area:'social', category:'Travel Sketchbook', added:true,
    availability:'Vercel production • canlı',
    summary:'Gezi fotoğraflarını akrilik, suluboya ya da karakalem tarzında bir seyahat defterine dönüştürür.',
    desc:'Fotoğraflardan gezi albümü kurar, her sayfaya sanat tarzı ve not ekletir, albümü PDF olarak indirtir.',
    detail:'Galeriden toplu seçilen fotoğraflarla gezi albümü oluşturur. Her sayfaya beş tarzdan biri uygulanır (akrilik, Ege suluboya, karakalem, retro polaroid, pastel guaj) ve kaydırıcıyla orijinal fotoğrafla karşılaştırılır. Sayfalara başlık ve not eklenir, albüm defter görünümünde PDF olarak yazdırılır. Demoda albümler kaydedilmez, sayfa yenilenince sıfırlanır.',
    primary:['Canlı demoyu aç','https://sketchtrip.vercel.app'], secondary:null
  },
  {
    icon:'KM', name:'KM Takip', status:'Live internal', state:'active', area:'productivity', category:'Vehicle Mileage Tracking', added:true,
    availability:'Vercel production • iç kullanım',
    summary:'Ortak kullanılan şirket aracında yolculuk, teslim ve yakıt alımlarını kaydedip km dağılımını hesaplar.',
    desc:'Günlük iş payı ile kişisel kilometreyi ayıran, yakıt karşılığını gösteren takip aracı.',
    detail:'Yolculuk ve araç teslimlerini kaydeder, litre bazında yakıt alımlarını tutar; toplam mesafe, günlük iş payı ve kişisel km özetini çıkarır.',
    primary:['Canlı demoyu aç','https://km-takip.vercel.app'], secondary:null
  },
  {
    icon:'LD', name:'Legal Doc Generator', status:'Bakımda', state:'building', area:'business', category:'Legal Document Drafting', added:true,
    availability:'Yayın linki şu an kapalı • yeniden yayına alınacak',
    summary:'Alacaklı ve borçlu bilgilerinden hukuki belge taslağı oluşturur.',
    desc:'Tekrar eden hukuki yazışmaları şablondan hızlıca hazırlamaya yönelik belge üretici.',
    detail:'Alacaklı ve borçlu bilgilerini alıp belge taslağını otomatik doldurur. Canlı link yeniden açılana kadar demo kapalıdır.',
    primary:null, secondary:null
  },
  {
    icon:'SS', name:'Smart Stylist', status:'Bakımda', state:'building', area:'social', category:'AI Style Assistant', added:true,
    availability:'Yayın linki şu an kapalı • yeniden yayına alınacak',
    summary:'Kıyafet ve kombin seçiminde öneri veren stil asistanı.',
    desc:'Gardıroptaki parçalardan kombin fikri üretmeye yönelik kişisel stil aracı.',
    detail:'Kombin ve stil önerisi sunan asistan. Canlı link yeniden açılana kadar demo kapalıdır.',
    primary:null, secondary:null
  },
  {
    icon:'VK', name:'Viennalife NFC Kart', status:'Live demo', state:'active', area:'business', areaLabel:'Business Tools', category:'NFC & Digital Identity',
    availability:'GitHub Pages • canlı demo',
    summary:'Tek dokunuşla rehbere kaydedilen NFC ve QR destekli mobil dijital kartvizit.',
    desc:'Fiziksel kartvizit ihtiyacını ortadan kaldıran, hızlı vCard indirme ve iletişim özellikli NFC kart çözümü.',
    detail:'Erdem Pirci adına uyarlanan; telefon numarası (0552 832 62 13), tek dokunuşla rehbere vCard kaydı, WhatsApp ve doğrudan arama butonları içeren mobil uyumlu NFC dijital kartvizit.',
    primary:['Canlı demoyu aç','https://erdempirci.github.io/viennalife-kart/'], secondary:null
  },
  {
    icon:'SR', name:'ShipReady', status:'Live demo', state:'active', area:'business', areaLabel:'Business Tools', category:'App Release Operations',
    availability:'Vercel production • canlı',
    summary:'App Store ve Google Play yayın sürecini tek kontrol akışına dönüştürür.',
    desc:'Mobil uygulama yayınlamayı teknik bir labirent olmaktan çıkaran release operasyon aracı.',
    detail:'Build, mağaza gereksinimleri, yayın hazırlığı ve release kontrol noktalarını tek yerde anlaşılır hale getirir.',
    primary:['Canlı demoyu aç','https://shipready-mu.vercel.app'], secondary:null
  },
  {
    icon:'JF', name:'JobFit', status:'Live demo', state:'active', area:'career', areaLabel:'Career', category:'Job Application Assistant',
    availability:'Vercel production • canlı',
    summary:'CV ile iş ilanını karşılaştırıp başvuru uyumunu ve eksik noktaları hızlıca gösterir.',
    desc:'İş başvurusu öncesi “bu ilana ne kadar uyuyorum?” sorusuna hızlı ve somut cevap verir.',
    detail:'CV metni ile iş ilanını karşılaştırır; 0–100 eşleşme skoru, güçlü anahtar kelimeler ve başvuru önerileri üretir.',
    primary:['Canlı demoyu aç','https://job-fit-one.vercel.app'], secondary:null
  },
  {
    icon:'IF', name:'InternFlow', status:'Live demo', state:'active', area:'career', areaLabel:'Career', category:'Internship Matching',
    availability:'Vercel production • canlı',
    summary:'Mühendislik öğrencileri ile şirketlerin staj fırsatlarını yapay zeka ile eşleştirir.',
    desc:'Türkiye odaklı mühendislik staj eşleştirme ve yerleştirme platformu.',
    detail:'Öğrenci profili, yetenekler, bölüm, şehir ve şirket ihtiyaçlarını yapay zeka algoritması ile bir araya getirerek staj eşleşmesi sağlar.',
    primary:['Canlı demoyu aç','https://intern-flow-eta.vercel.app'], secondary:null
  },
  {
    icon:'MF', name:'MarineFlow', status:'Live demo', state:'active', area:'naval', areaLabel:'Naval Engineering', category:'Hydraulic Calculation',
    availability:'Vercel production • canlı',
    summary:'Marine piping hatlarında basınç kaybı ve gerekli pompa basma yüksekliğini hızlıca hesaplar.',
    desc:'Tek boru hattı için Darcy-Weisbach, fitting kayıpları ve toplam head hesabını tek ekranda toplar.',
    detail:'Debi, çap, uzunluk, fitting ve statik yükseklik girdilerinden major/minor kayıplar ve gerekli pompa basma yüksekliği üretir.',
    primary:['Canlı demoyu aç','https://marine-flow-tau.vercel.app'], secondary:null
  },
  {
    icon:'FL', name:'ForexLab', status:'Live demo', state:'active', area:'trading', areaLabel:'Trading', category:'Strategy & Signal Lab',
    availability:'Vercel production • canlı',
    summary:'H1 kapanış bazlı forex strateji sinyallerini, webhook ve dashboard akışında test eder.',
    desc:'Manuel stratejiyi ölçülebilir ve tekrar test edilebilir bir araştırma sistemine dönüştüren trading laboratuvarı.',
    detail:'H1 EBP sinyallerini TradingView Pine ile yakalar, webhook üzerinden sunucuda doğrular ve canlı panelde sunar.',
    primary:['Canlı demoyu aç','https://forex-lab-nine.vercel.app'], secondary:null
  },
  {
    icon:'TR', name:'TradeDeck', status:'Live demo', state:'active', area:'trading', areaLabel:'Trading', category:'Account Risk Monitor',
    availability:'Vercel production • canlı',
    summary:'MT4, MT5 ve cTrader hesaplarını equity, günlük P&L ve drawdown açısından tek panelde izler.',
    desc:'Prop ve kişisel trading hesaplarının risk kurallarını mobil odaklı tek ekranda toplar.',
    detail:'Portföy equity, günlük P&L, hesap kartları ve drawdown kullanımını tek ekranda takip eder.',
    primary:['Canlı demoyu aç','https://tradedeck-one.vercel.app'], secondary:null
  },
  {
    icon:'SM', name:'SpecMatch', status:'Live demo', state:'active', area:'business', areaLabel:'Business Tools', category:'Technical Specification Matcher',
    availability:'Vercel production • canlı',
    summary:'Teknik şartname ve ürün gereksinimlerini otomatik olarak karşılaştırıp eşleştirir.',
    desc:'Mühendislik ve ihale süreçlerinde şartname uyumluluk analizini hızlandıran karar aracı.',
    detail:'Şartname maddeleri ile ürün teknik föylerini eşleştirerek uygunluk ve sapma raporu üretir.',
    primary:['Canlı demoyu aç','https://specmatch-nine.vercel.app'], secondary:null
  },
  {
    icon:'ST', name:'SpoolTrack', status:'Live demo', state:'active', area:'naval', areaLabel:'Naval Engineering', category:'Production Tracking',
    availability:'Vercel production • canlı PWA',
    summary:'Spool ve ISO üretimini zone, sistem, revizyon ve durum bazında sahadan takip eder.',
    desc:'Gemi ve yat projelerinde mekanik imalat ilerlemesini sahadan takip etmeye yönelik mobil araç.',
    detail:'Üretim ilerlemesini sistem, zone, spool ve ISO bazında sahadan telefondan takip etmeyi sağlar.',
    primary:['Canlı demoyu aç','https://spooltrack-coral.vercel.app'], secondary:null
  },
  {
    icon:'PA', name:'P&ID Analyst', status:'Live demo', state:'active', area:'naval', areaLabel:'Naval Engineering', category:'Technical Document Analysis',
    availability:'Vercel production • canlı',
    summary:'P&ID PDF’lerini analiz edip ekipman, hat ve malzeme ilişkilerini daha hızlı incelemeye yardımcı olur.',
    desc:'Naval engineering ekipleri için P&ID inceleme ve ilk malzeme çıkarım aracıdır.',
    detail:'P&ID PDF analizi ve malzeme listesi çıkarma süreçlerindeki manuel emeği azaltır.',
    primary:['Canlı demoyu aç','https://pid-analist.vercel.app'], secondary:null
  },
  {
    icon:'TD', name:'TeacherDesk', status:'Live demo', state:'active', area:'education', areaLabel:'Education', category:'Teacher Operations',
    availability:'Vercel production • canlı',
    summary:'Öğretmenlerin ders, nöbet ve görevlendirme listelerini tek yerde takip etmesini kolaylaştırır.',
    desc:'Öğretmenin günlük okul planını tek ekranda görünür hale getiren takip aracı.',
    detail:'Ders listeleri, nöbet planı ve öğretmen görevlendirmelerini tek yerde toplar.',
    primary:['Canlı demoyu aç','https://schoolflow-ai.vercel.app'], secondary:null
  },
  {
    icon:'MB', name:'MindBack', status:'Live demo', state:'active', area:'social', areaLabel:'Social & Everyday', category:'Focus Awareness',
    availability:'Vercel production • canlı PWA',
    summary:'Zihnin dağıldığını tek dokunuşla kaydedip tekrar mevcut işe dönmeyi kolaylaştırır.',
    desc:'Dikkat dağınıklığını bastırmak yerine fark edip “sonra” listesine park eden kişisel odak aracı.',
    detail:'Günün tek odağı, tek dokunuşla zihin dağılması kaydı ve 7 günlük metrikler sunar.',
    primary:['Canlı demoyu aç','https://mindback-navy.vercel.app'], secondary:null
  },
  {
    icon:'RT', name:'Rutin', status:'Live demo', state:'active', area:'social', areaLabel:'Social & Everyday', category:'Habit & Routine Tracking',
    availability:'Vercel production • canlı PWA',
    summary:'Günlük alışkanlık, seri, kilo ve günün odağını tek mobil akışta takip eder.',
    desc:'Karmaşık planlama yerine günlük rutinin görülmesini ve tamamlanmasını kolaylaştırır.',
    detail:'Günlük alışkanlık listesi, tamamlanma oranı, streak ve kilo takibi sunar.',
    primary:['Canlı demoyu aç','https://rutin-drab.vercel.app'], secondary:null
  },
  {
    icon:'KP', name:'Kapış Live', status:'Live beta', state:'pilot', area:'social', areaLabel:'Social & Everyday', category:'Social Prediction',
    availability:'Vercel production • canlı beta',
    summary:'İki seçenek arasında hızlı tahmin/oy verme deneyimini canlı eşleşmelerle test eder.',
    desc:'Sağa/sola seçim mantığını sosyal tahmin ve karşılaştırma deneyimine dönüştüren canlı beta.',
    detail:'Profiller, oylar ve eşleşmeler üzerinden kullanıcı davranışını ölçen sosyal tahmin aracı.',
    primary:['Canlı betayı aç','https://kapis-live.vercel.app'], secondary:null
  },
  {
    icon:'KN', name:'Kalori Notu', status:'Live demo', state:'active', area:'social', areaLabel:'Social & Everyday', category:'Personal Tracking',
    availability:'Vercel production • canlı',
    summary:'Yemeğin fotoğrafından yaklaşık kalori tahminiyle hızlı günlük kayıt oluşturur.',
    desc:'Kalori takibini uzun formlar yerine hızlı fotoğraf kaydına indiren kişisel takip aracı.',
    detail:'Günlük yeme içme farkındalığını düşük sürtünmeli bir kayıt alışkanlığına dönüştürür.',
    primary:['Canlı demoyu aç','https://kalori-notu.vercel.app'], secondary:null
  },
  {
    icon:'MP', name:'MutfakPlan', status:'Live demo', state:'active', area:'social', areaLabel:'Social & Everyday', category:'Home Utility',
    availability:'Vercel production • canlı',
    summary:'Evdeki malzemelerden ne pişirilebileceğini gösterir ve eksikleri alışveriş listesine dönüştürür.',
    desc:'“Bugün ne pişirsem?” sorusunu birkaç dokunuşta plana dönüştüren günlük yaşam aracı.',
    detail:'Evdeki malzemeleri değerlendirip tarifler önerir ve eksik ürünleri listeye ekler.',
    primary:['Canlı demoyu aç','https://yemek-fikirleri.vercel.app'], secondary:null
  },
  {
    icon:'OT', name:'Oyun Alanı Takip', status:'Live demo', state:'active', area:'business', areaLabel:'Business Tools', category:'Venue Operations',
    availability:'Vercel production • canlı PWA',
    summary:'Çocuk oyun alanlarında giriş-çıkış, süre ve günlük operasyon takibini telefondan kolaylaştırır.',
    desc:'Oyun alanı işletmelerinin masa başı yerine sahadan yönetilmesine yardımcı olan mobil operasyon uygulaması.',
    detail:'Çocukların giriş-çıkış akışı, kullanım süresi ve günlük işletme takibini tek ekranda toplar.',
    primary:['Canlı demoyu aç','https://oyun-alani.vercel.app'], secondary:null
  },
  {
    icon:'PDF', name:'PDF Düzenleyici', status:'Live demo', state:'active', area:'productivity', areaLabel:'Productivity', category:'Document Tool',
    availability:'Vercel production • canlı',
    summary:'PDF içindeki metinleri çıkarmaya, incelemeye ve düzenleme akışını hızlandırmaya yardımcı olur.',
    desc:'Tarayıcı tabanlı PDF görüntüleme, metin çıkarma ve düzenleme aracı.',
    detail:'PDF sayfalarındaki metinleri çıkarıp düzenleme süreçlerini kolaylaştırır.',
    primary:['Canlı demoyu aç','https://pdf-duzenliyici.vercel.app'], secondary:null
  },
  {
    icon:'RV', name:'Review Analyzer', status:'Live demo', state:'active', area:'growth', areaLabel:'Growth', category:'Customer Insight',
    availability:'Vercel production • canlı demo',
    summary:'Müşteri yorumlarını inceleyip tekrar eden sorunları ve ürün sinyallerini görünür hale getirir.',
    desc:'Ham yorumları ürün kararına dönüşebilecek müşteri içgörülerine çevirir.',
    detail:'Tekrar eden pain point, olumlu sinyal ve ürün geliştirme fırsatlarını raporlar.',
    primary:['Canlı demoyu aç','https://proof-coral-two.vercel.app'], secondary:null
  },
  {
    icon:'GE', name:'Growth Engine', status:'Live internal', state:'active', area:'growth', areaLabel:'Growth', category:'Portfolio Growth Operations',
    availability:'Vercel production • internal MVP',
    summary:'Project Factory ürünleri için growth, SEO, social ve kampanya çalışmalarını tek panelde toplar.',
    desc:'Portföy genelinde büyüme işlerini proje bazında görünür hale getiren ortak growth paneli.',
    detail:'Proje bazlı skorlar, CMO ajanları ve günlük brief alanı sunar.',
    primary:['Canlı paneli aç','https://project-factory-growth-engine.vercel.app'], secondary:null
  },
  {
    icon:'YT', name:'YouTube Translator', status:'Beta', state:'pilot', area:'media', areaLabel:'Media', category:'Voice & Translation',
    availability:'Deneme sürümü • Windows + Chrome',
    summary:'İngilizce YouTube videolarını izlerken Türkçe seslendirme üretir.',
    desc:'Gerçek zamanlıya yakın Türkçe dublaj prototipi.',
    detail:'Konuşmayı yakalayıp Türkçe ses üretmek için yerel model ve TTS akışı kullanır.',
    primary:['Deneme sürümünü indir','/downloads/YouTube-Translator-Beta-0.3.1.zip'],
    secondary:['Geri bildirim','mailto:hello@trendflowapp.com?subject=YouTube%20Translator%20Beta%20Geri%20Bildirim'],
    downloadPending:false
  },
  {
    icon:'AV', name:'Answer Visibility', status:'Pilot', state:'pilot', area:'growth', areaLabel:'Growth', category:'Brand Visibility',
    availability:'Müşteri pilotu aktif • public app henüz yok',
    summary:'Bir markanın cevap motorlarında rakiplere karşı ne kadar görünür olduğunu ölçer.',
    desc:'ChatGPT ve benzeri motorlardaki marka görünürlüğünü kıyaslayan analiz sistemi.',
    detail:'Marka ve rakip bazında görünürlük sorguları üreterek raporlar.',
    waitlist:'Pilota katıl',
    primary:null, secondary:null
  },
  {
    icon:'UG', name:'UGC Engine', status:'Live test', state:'pilot', area:'growth', areaLabel:'Growth', category:'Customer Acquisition',
    availability:'Gerçek outreach üzerinde test ediliyor',
    summary:'Marka bulma, mesaj hazırlama ve takip işini tek satış akışında toplar.',
    desc:'Küçük markalar için UGC fırsatı bulma ve takip operasyonunu hızlandırır.',
    detail:'Lead bulma ve kişiselleştirilmiş outreach yönetimini tek akışta toplar.',
    waitlist:'Pilota katıl',
    primary:null, secondary:null
  },
  {
    icon:'LO', name:'LifeOS', status:'Building', state:'building', area:'productivity', areaLabel:'Productivity', category:'Focus & Prioritization',
    availability:'Geliştirme aşamasında • public app henüz yok',
    summary:'Hangi projeye devam edip hangisini durdurman gerektiğini görünür hale getirir.',
    desc:'Projeleri sıralayan, gerektiğinde STOP / GO kararı veren odak sistemi.',
    detail:'Idea Vault, Score ve STOP/GO akışıyla daha fazla iş bitirmeyi hedefler.',
    waitlist:'Çıkınca haber ver',
    primary:null, secondary:null
  },
  {
    icon:'MT', name:'MailTask', status:'Beta', state:'local', area:'productivity', areaLabel:'Productivity', category:'Email Productivity',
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
    icon:'TF', name:'TrendFlow', status:'Product', state:'active', area:'growth', areaLabel:'Growth', category:'Market Intelligence',
    availability:'Web sitesi aktif',
    summary:'Trend, uygulama ve ürün fırsatlarını keşfetmek için sinyalleri tek merkezde toplar.',
    desc:'Yeni fırsatları araştırmayı hızlandıran pazar keşif ürünü.',
    detail:'Trend ve ürün fırsatlarını tek merkezde toplayan istihbarat aracı.',
    primary:['Web sitesini aç','https://trendflowapp.com'], secondary:null
  },
  {
    icon:'MC', name:'Marine Calculation', status:'Toolset', state:'local', area:'naval', areaLabel:'Naval Engineering', category:'Engineering Calculations',
    availability:'Hesaplama araç seti • web demosu henüz yok',
    summary:'Gemi ve yat projelerindeki mühendislik hesaplarını küçük araçlara dönüştürür.',
    desc:'Naval engineering hesaplarını hızlandırmak için geliştirilen araç seti.',
    detail:'Tekrar eden mühendislik hesaplarını standartlaştırmak için geliştirilmektedir.',
    waitlist:'Erken erişim iste',
    primary:null, secondary:null
  },
  {
    icon:'DA', name:'DosyaAsistanı', status:'Local', state:'local', area:'productivity', areaLabel:'Productivity', category:'Document Automation',
    availability:'Yerel masaüstü aracı • web üzerinden açılmaz',
    summary:'Teknik dosyaları başlık ve antet bilgilerine göre otomatik isimlendirir ve sınıflandırır.',
    desc:'Dağınık teknik dokümanları sınıflandıran yerel dosya düzenleme yardımcısı.',
    detail:'PDF, Excel, DWG dosyalarını antet bilgilerine göre otomatik adlandırır.',
    waitlist:'Erken erişim iste',
    primary:null, secondary:null
  }
];


const AREAS = {
  all:'Tümü', naval:'Gemi Mühendisliği', trading:'Trading', career:'Kariyer', business:'İş Araçları',
  growth:'Büyüme', social:'Günlük Yaşam', education:'Eğitim', productivity:'Verimlilik', media:'Medya'
};
const FEATURED = ['ShipReady','Malzeme Robotu','Strategy Lab','YorumKart'];
// Ürün sayfalarından alınan küçük önizleme görselleri (previews/*.webp, 640x400)
const SHOTS = {
  'Tepe Hanı’nın Misafirleri':'tepe-hani',
  'Emlak Radarı':'emlak-radar',
  'Malzeme Robotu':'malzeme-robotu',
  'Strategy Lab':'strategy-lab',
  'PropMatch':'propmatch',
  'Hedge Prop Takip':'hedge-takip',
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
const shotOf = p => SHOTS[p.name] ? `/previews/${SHOTS[p.name]}.webp` : '';
function shotMarkup(p, cls='card-shot'){
  const src = shotOf(p); if (!src) return '';
  return `<div class="${cls}"><img src="${src}" alt="${esc(p.name)} ekran görüntüsü" width="640" height="400" loading="lazy" decoding="async" onerror="this.parentNode.remove()"></div>`;
}
const isLive = p => p.primary && p.primary[1].startsWith('http');

const $ = s => document.querySelector(s);
const grid = $('#product-grid'), modal = $('#product-modal'), modalContent = $('#modal-content');
const filters = $('#filters'), search = $('#search'), emptyState = $('#empty');
let currentFilter = 'all';

function esc(s){return String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const areaLabel = p => AREAS[p.area] || p.areaLabel || '';

function setStats(){
  const live = products.filter(isLive).length;
  const areas = new Set(products.map(p=>p.area)).size;
  const fresh = products.filter(p=>p.added).length;
  const set = (id,v)=>{const el=document.getElementById(id); if(el) el.textContent=v};
  set('stat-products', products.length); set('stat-live', live); set('stat-areas', areas); set('stat-new', fresh);
  set('count-all', products.length);
}

function linkMarkup(link, cls=''){
  if (!link) return '';
  const [label,url] = link, ext = url.startsWith('http'), zip = url.endsWith('.zip');
  return `<a class="${cls}" href="${esc(url)}" ${ext?'target="_blank" rel="noreferrer"':''} ${zip?'download':''}>${esc(label)} <span aria-hidden="true">${zip?'↓':ext?'↗':'→'}</span></a>`;
}

const CONTACT = 'hello@trendflowapp.com';
function waitlistHref(p){
  const subject = `Bekleme listesi: ${p.name}`;
  const body = `Merhaba,\n\n${p.name} kullanıma açıldığında bana haber verir misiniz?\n\nAdım:\nNe için kullanmak istiyorum (isteğe bağlı):\n`;
  return `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function waitlistMarkup(p, cls){
  if (!p.waitlist || p.primary) return '';
  return `<a class="${cls}" href="${esc(waitlistHref(p))}">${esc(p.waitlist)} <span aria-hidden="true">✉</span></a>`;
}

function cardMarkup(p){
  const i = products.indexOf(p);
  return `<article class="card${shotOf(p)?' has-shot':''}" data-product="${i}" tabindex="0" aria-label="${esc(p.name)} detayı">
    ${shotMarkup(p)}
    <div class="card-top"><span class="icon">${esc(p.icon)}</span>
      <div class="badges">${p.added?'<span class="badge new">Yeni</span>':''}<span class="badge ${p.state}">${esc(p.status)}</span></div></div>
    <div class="card-meta">${esc(areaLabel(p))} · ${esc(p.category)}</div>
    <h3>${esc(p.name)}</h3>
    <p class="card-summary">${esc(p.summary)}</p>
    <div class="card-foot">
      <span class="availability">${esc(p.availability)}</span>
      <div class="card-links">${p.primary?linkMarkup(p.primary,'go'):waitlistMarkup(p,'go waitlist')}<button class="detail-link" type="button">Detay</button></div>
    </div>
  </article>`;
}

function render(){
  if (!grid) return;
  const q = (search?.value || '').trim().toLocaleLowerCase('tr');
  const list = products.filter(p => (currentFilter==='all' || p.area===currentFilter) &&
    (!q || [p.name,p.summary,p.desc,p.category,areaLabel(p)].join(' ').toLocaleLowerCase('tr').includes(q)));
  grid.innerHTML = list.map(cardMarkup).join('');
  if (emptyState) emptyState.hidden = list.length > 0;
}

function renderFilters(){
  if (!filters) return;
  const keys = Object.keys(AREAS).filter(k => k==='all' || products.some(p=>p.area===k));
  filters.innerHTML = keys.map(k=>{
    const n = k==='all'?products.length:products.filter(p=>p.area===k).length;
    return `<button class="filter${k===currentFilter?' active':''}" data-filter="${k}" type="button">${AREAS[k]} <span>${n}</span></button>`;
  }).join('');
}

function renderNew(){
  const box = $('#new-grid'); if (!box) return;
  box.innerHTML = products.filter(p=>p.added).map(p=>`
    <button class="new-item" type="button" data-product="${products.indexOf(p)}">
      <span class="icon sm">${esc(p.icon)}</span>
      <span class="new-copy"><strong>${esc(p.name)}</strong><small>${esc(areaLabel(p))}</small></span>
      <span class="arrow" aria-hidden="true">→</span>
    </button>`).join('');
}

function renderFeatured(){
  const box = $('#featured-grid'); if (!box) return;
  box.innerHTML = FEATURED.map(n=>products.find(p=>p.name===n)).filter(Boolean).map((p,i)=>`
    <a class="feature${i===0?' feature-hero':''}" href="${esc(p.primary[1])}" target="_blank" rel="noreferrer">
      ${shotMarkup(p,'feature-shot')}
      <div class="feature-top"><span class="icon">${esc(p.icon)}</span><span class="live"><i></i>Canlı</span></div>
      <div class="feature-copy"><span class="card-meta">${esc(areaLabel(p))} · ${esc(p.category)}</span>
        <h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p></div>
      <span class="feature-link">Canlı demoyu aç <span aria-hidden="true">↗</span></span>
    </a>`).join('');
}

function openModal(p){
  if (!modal || !modalContent || !p) return;
  modalContent.innerHTML = `
    <div class="modal-head"><span class="icon big">${esc(p.icon)}</span>
      <div class="badges">${p.added?'<span class="badge new">Yeni</span>':''}<span class="badge ${p.state}">${esc(p.status)}</span></div></div>
    <span class="card-meta">${esc(areaLabel(p))} · ${esc(p.category)}</span>
    <h2 id="modal-title">${esc(p.name)}</h2>
    <p class="modal-summary">${esc(p.summary)}</p>
    <p class="modal-lead">${esc(p.detail)}</p>
    ${shotMarkup(p,'modal-shot')}
    ${p.downloadPending?'<div class="beta-notice"><strong>Deneme sürümü</strong><span>İndirilebilir beta paketi hazırlanıyor.</span></div>':''}
    <div class="modal-meta"><div><span>Durum</span><strong>${esc(p.availability)}</strong></div><div><span>Alan</span><strong>${esc(areaLabel(p))}</strong></div></div>
    ${p.waitlist && !p.primary?`<div class="waitlist-box"><strong>Henüz herkese açık değil</strong><span>Açıldığında ilk sen haberdar ol. Butona basınca hazır bir e-posta açılır, göndermen yeterli.</span></div>`:''}
    <div class="modal-actions">${linkMarkup(p.primary,'btn primary')}${waitlistMarkup(p,'btn primary')}${linkMarkup(p.secondary,'btn ghost')}</div>`;
  modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.classList.add('modal-open');
  modal.querySelector('.modal-close')?.focus();
}
function closeModal(){ if(!modal) return; modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.classList.remove('modal-open'); }

filters?.addEventListener('click', e=>{
  const b = e.target.closest('.filter'); if(!b) return;
  currentFilter = b.dataset.filter; renderFilters(); render();
});
search?.addEventListener('input', render);
document.addEventListener('click', e=>{
  if (e.target.closest('a')) return;
  const el = e.target.closest('[data-product]');
  if (el) openModal(products[Number(el.dataset.product)]);
});
grid?.addEventListener('keydown', e=>{
  const c = e.target.closest('.card');
  if (c && (e.key==='Enter'||e.key===' ')) { e.preventDefault(); openModal(products[Number(c.dataset.product)]); }
});
document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
const yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();

setStats(); renderFeatured(); renderNew(); renderFilters(); render();
