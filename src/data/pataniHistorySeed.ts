import { AppSettings, HistoricalPeriod } from '../types';

export const DEFAULT_APP_SETTINGS: AppSettings = {
  villageName: 'Kampung Kalupan (SAHABAT KALUPAN)',
  locationLabel: {
    th: 'ชุมชนกัลปัน · ปัตตานี, ประเทศไทย',
    ms: 'Kampung Kalupan · Patani, Thailand',
    jawi: 'کامڤوڠ کلوڤن · ڤطاني، تايلند',
  },
  latitude: 6.8695,
  longitude: 101.2501,
  prayerMethod: 17,
  timezone: 'Asia/Bangkok',
  fcmEnabled: true,
};

export const VERIFIED_PATANI_HISTORY: Omit<HistoricalPeriod, 'updatedByUid' | 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'period-1-langkasuka',
    order: 1,
    slug: 'langkasuka',
    eraLabel: {
      th: 'ยุคที่ 1 · อาณาจักรลังกาสุกะ',
      ms: 'Era 1 · Kerajaan Langkasuka',
      jawi: 'ايرا ١ · کراجاءن لڠکاسوک',
    },
    title: {
      th: 'ลังกาสุกะ: รัฐท่าเรือโบราณบนเส้นทางการค้าทางทะเล',
      ms: 'Langkasuka: Kerajaan Pelabuhan Awal di Laluan Maritim',
      jawi: 'لڠکاسوک: کراجاءن ڤلابوهن اول د لالوان ماريتيم',
    },
    approxDate: {
      th: 'ประมาณพุทธศตวรรษที่ 7–19 (ค.ศ. 100–1400)',
      ms: 'Sekitar Abad ke-2 hingga ke-14 Masihi',
      jawi: 'سكيتر ابد ک-٢ هيڠݢ ک-١٤ مسيحي',
    },
    summary: {
      th: 'อาณาจักรโบราณที่ปรากฏในจดหมายเหตุจีนและหลักฐานโบราณคดียะรัง จังหวัดปัตตานี',
      ms: 'Kerajaan maritim awal yang direkodkan dalam catatan China dan dibuktikan di tapak arkeologi Yarang, Patani.',
      jawi: 'کراجاءن ماريتيم اول يڠ دريکودکن دالم چاتتن چينا دان دبوقتيکن د تاڤق ارکيولوݢي يارڠ، ڤطاني.',
    },
    explanation: {
      th: 'ลังกาสุกะเป็นหนึ่งในรัฐโบราณที่เก่าแก่ที่สุดบนคาบสมุทรมลายู จดหมายเหตุราชวงศ์เหลียง (เหลียงซู) ของจีนบันทึกถึง "หลังหยาซิว" (Lang-ya-xiu) ตั้งแต่คริสต์ศตวรรษที่ 6 โดยกล่าวถึงกำแพงเมืองอิฐ การส่งทูตไปจีน และการค้าขายเครื่องหอมและการบูร หลักฐานทางโบราณคดีที่เมืองโบราณยะรัง (อ.ยะรัง จ.ปัตตานี) พบซากโบราณสถานก่ออิฐ คูน้ำคันดิน และศิลปวัตถุที่สะท้อนอิทธิพลศาสนาฮินดู-พุทธในภูมิภาค',
      ms: 'Langkasuka merupakan antara kerajaan maritim terawal di Semenanjung Tanah Melayu. Catatan Dinasti Liang China (Liangshu, abad ke-6 M) merujuknya sebagai "Lang-ya-xiu", sebuah kota bertembok bata yang mengirim utusan ke China serta memperdagangkan kapur barus dan gaharu. Penemuan arkeologi di Tapak Yarang, Patani mendedahkan struktur bata purba, parit kota, dan artifak berunsur Hindu-Buddha.',
      jawi: 'لڠکاسوک مروڤاکن انتارا کراجاءن ماريتيم تراول د سمننجوڠ تانه ملايو. چاتتن دينستي لياڠ چينا (لياڠشو، ابد ک-٦ م) مروجوعڽ سباݢاي "لڠ-يا-شيو"، سبواه کوتا برتمبوق باتا يڠ مڠيريم اوتوسن ک چينا سرتا ممڤرداݢڠکن کاڤور باروس دان ݢهارو. ڤنموان ارکيولوݢي د تاڤق يارڠ، ڤطاني منددهکن ستروکتور باتا ڤوربا، ڤاريت کوتا، دان ارتيفک برأونسور هيندو-بودا.',
    },
    historiographyNote: {
      th: 'การจำแนกหลักฐาน: การมีอยู่ของลังกาสุกะและซากโบราณสถานยะรังมีหลักฐานทางโบราณคดีและจดหมายเหตุจีนรองรับ ส่วนรายละเอียดเชิงตำนานจากบันทึกสมัยหลังอย่าง "ฮิกายัตมะโรงมหาวังสา" จัดเป็นวรรณกรรมมุขปาฐะ/ตำนานซึ่งนักประวัติศาสตร์แยกออกจากข้อเท็จจริงทางโบราณคดี และขอบเขตอาณาเขตที่แน่นอนยังคงเป็นประเด็นศึกษาทางวิชาการ',
      ms: 'Pemisahan Bukti: Kewujudan Langkasuka disokong oleh catatan Liangshu, inskripsi Chola (Ilangasoka), dan ekskavasi arkeologi Yarang. Sebaliknya, kisah mitos dalam Hikayat Merong Mahawangsa diklasifikasikan sebagai tradisi sastera lisan istana yang berbeza daripada bukti empirikal.',
      jawi: 'ڤميسهن بوقتي: کوجودن لڠکاسوک ديسوکوڠ اوليه چاتتن لياڠشو، اينسکريڤسي چولا، دان ايکسکاواسي ارکيولوݢي يارڠ. سباليقڽ، قيصه ميتوس دالم حکاية مروڠ مهاوڠسا دکلاسيفيکاسيکن سباݢاي تراديسي سسترا ليسن يڠ بربيذا درڤد بوقتي ايمڤيريکل.',
    },
    keyEventsTh: [
      'บันทึก "หลังหยาซิว" ในจดหมายเหตุราชวงศ์เหลียงของจีน (คริสต์ศตวรรษที่ 6)',
      'การส่งคณะทูตติดต่อทางการค้าและบรรณาการกับราชสำนักจีน (ค.ศ. 515–568)',
      'จารึกตันจอร์ของอาณาจักรโจฬะ (ค.ศ. 1025) กล่าวถึง "อิลังคาโศกะ" (Ilangasoka)',
      'การค้นพบกลุ่มโบราณสถานเมืองโบราณยะรังในปัตตานี (บ้านจาเละ บ้านประแว บ้านวัด)',
    ],
    keyEventsMs: [
      'Catatan "Lang-ya-xiu" dalam rekod Dinasti Liang China (abad ke-6 M)',
      'Utusan diplomatik dan perdagangan ke istana China (515–568 M)',
      'Inskripsi Tanjore Empayar Chola (1025 M) menyebut "Ilangasoka"',
      'Penemuan kompleks tapak arkeologi Yarang di Patani (Ban Chale, Ban Prawae, Ban Wat)',
    ],
    keyEventsJawi: [
      'چاتتن "لڠ-يا-شيو" دالم ريکود دينستي لياڠ چينا (ابد ک-٦ م)',
      'اوتوسن ديڤلوماتيک دان ڤرداݢڠن ک ايستان چينا (٥١٥–٥٦٨ م)',
      'اينسکريڤسي تنجور امڤاير چولا (١٠٢٥ م) مڽبوت "ايلڠکاسوکا"',
      'ڤنموان کومڤليکس تاڤق ارکيولوݢي يارڠ د ڤطاني',
    ],
    verifiedFiguresTh: [
      'พระเจ้าภควทัต (Bhagadatta) — กษัตริย์แห่งลังกาสุกะที่ปรากฏพระนามในจดหมายเหตุเหลียงซู (ค.ศ. 515)',
      'อี้จิง (Yijing) — พระภิกษุนักเดินทางชาวจีนผู้บันทึกเส้นทางผ่านลังกาสุกะในคริสต์ศตวรรษที่ 7',
    ],
    verifiedFiguresMs: [
      'Raja Bhagadatta — disebut dalam catatan Dinasti Liang (515 M) sebagai penguasa Langkasuka',
      'Yijing — pengembara Buddha China abad ke-7 yang mencatatkan pelabuhan Langkasuka',
    ],
    verifiedFiguresJawi: [
      'راج بݢدتا — دسبوت دالم چاتتن دينستي لياڠ (٥١٥ م) سباݢاي ڤڠواسا لڠکاسوک',
      'ييجيڠ — ڤڠمبارا چينا ابد ک-٧ يڠ منچاتتکن ڤلابوهن لڠکاسوک',
    ],
    sources: [
      'Wheatley, Paul (1961). The Golden Khersonese: Studies in the Historical Geography of the Malay Peninsula before A.D. 1500.',
      'Jacq-Hergoualc’h, Michel (2002). The Malay Peninsula: Crossroads of the Maritime Silk Road (100 BC–1300 AD).',
      'Fine Arts Department of Thailand — Yarang Ancient Town Archaeological Survey Reports.',
    ],
    imageUrl: '/src/assets/images/history_langkasuka_1796736921187.jpg',
    published: true,
  },
  {
    id: 'period-2-early-patani',
    order: 2,
    slug: 'early-patani',
    eraLabel: {
      th: 'ยุคที่ 2 · ปาตานีตอนต้นและการรับอิสลาม',
      ms: 'Era 2 · Sejarah Awal Patani & Pengislaman',
      jawi: 'ايرا ٢ · سجاره اول ڤطاني دان ڤڠسلامن',
    },
    title: {
      th: 'การเปลี่ยนผ่านสู่เมืองท่าปาตานีและการสถาปนาศาสนาอิสลาม',
      ms: 'Kemunculan Kota Pelabuhan Patani dan Kedatangan Islam',
      jawi: 'کمنچولن کوتا ڤلابوهن ڤطاني دان کداثڠن اسلام',
    },
    approxDate: {
      th: 'ประมาณคริสต์ศตวรรษที่ 14–15 (พ.ศ. 1850–2040)',
      ms: 'Sekitar Abad ke-14 hingga Akhir Abad ke-15 Masihi',
      jawi: 'سكيتر ابد ک-١٤ هيڠݢ اخير ابد ک-١٥ مسيحي',
    },
    summary: {
      th: 'การย้ายศูนย์กลางการค้าจากเขตยะรังเข้าสู่ชายฝั่งอ่าวปัตตานี และการเปลี่ยนผ่านสู่รัฐอิสลาม',
      ms: 'Peralihan pusat perdagangan dari pedalaman ke pesisir pantai Patani serta penerimaan Islam di istana.',
      jawi: 'ڤراليهن ڤوست ڤرداݢڠن دري ڤدالمن ک ڤسيسير ڤنتاي ڤطاني سرتا ڤنريماءن اسلام د ايستان.',
    },
    explanation: {
      th: 'ภายหลังความร่วงโรยของศูนย์กลางโบราณในแถบยะรัง ศูนย์กลางการค้าชายฝั่งบริเวณเมืองปาตานี (แถบกรือเซะในปัจจุบัน) เติบโตขึ้นในฐานะเมืองท่าแลกเปลี่ยนสินค้าระหว่างจีน มลายู อินเดีย และโลกอาหรับ จุดเปลี่ยนสำคัญคือการรับศาสนาอิสลามของราชสำนัก โดยเอกสารพื้นถิ่นอย่าง "ฮิกายัตปาตานี" เล่าถึงพญาตูนักปา (ราชาอินทิรา) ที่ทรงเปลี่ยนมานับถือศาสนาอิสลามและทรงพระนามว่า "สุลต่านอิสมาอีล ชะห์" ผ่านการเผยแผ่ของชัยค์ซาอีดจากปาไซ',
      ms: 'Berikutan penyusutan pusat pedalaman Yarang, pelabuhan pesisir Patani (kawasan Kerisik) muncul sebagai pusat perdagangan antarabangsa. Menurut Hikayat Patani, pengislaman rasmi istana berlaku apabila Phaya Tu Nakpa memeluk Islam melalui dakwah Syeikh Said dari Pasai dan memakai gelaran Sultan Ismail Syah, menandakan kelahiran kesultanan Melayu-Islam Patani.',
      jawi: 'برايکوتن ڤڽوسوتن ڤوست ڤدالمن يارڠ، ڤلابوهن ڤسيسير ڤطاني (کاواسن کريسيق) مونچول سباݢاي ڤوست ڤرداݢڠن انتارابڠسا. منوروت حکاية ڤطاني، ڤڠسلامن رسمي ايستان برلاکو اڤابيلا ڤايا تو نقڤا مملوق اسلام ملالوءي دعوة شيخ سعيد دري ڤاساي دان مماکاي ݢلرن سلطان اسماعيل شاه.',
    },
    historiographyNote: {
      th: 'การจำแนกหลักฐาน: ปีที่แน่นอนของการรับอิสลามของกษัตริย์ปาตานียังไม่ปรากฏหลักฐานร่วมสมัยที่ระบุตรงกัน นักประวัติศาสตร์ประเมินจากบริบทการค้าและบันทึกราชวงศ์หมิงว่าอยู่ราวกลางถึงปลายคริสต์ศตวรรษที่ 15 (ก่อน ค.ศ. 1500) ส่วนเรื่องเล่าเกี่ยวกับ "ปะ ตานี" และกวางขาวในฮิกายัตปาตานีจัดเป็นมุขปาฐะ/นิทานอธิบายนามสถานที่',
      ms: 'Pemisahan Bukti: Tarikh tepat pengislaman istana Patani masih diperdebatkan oleh sejarawan (dianggarkan pertengahan hingga akhir abad ke-15 M berdasarkan konteks arkib Ming dan Portugis). Kisah "Pak Tani" dan pelanduk putih dalam Hikayat Patani adalah tradisi lisan asal-usul nama tempat.',
      jawi: 'ڤميسهن بوقتي: تاريخ تڤت ڤڠسلامن ايستان ڤطاني ماسيه دڤردبتکن اوليه سجاراون (دأڠݢرکن ڤرتڠهن هيڠݢ اخير ابد ک-١٥ م). قيصه "ڤق تاني" دالم حکاية ڤطاني اداله تراديسي ليسن اصل-اصول نام تمڤت.',
    },
    keyEventsTh: [
      'การขยายตัวของชุมชนท่าเรือชายฝั่งอ่าวปัตตานี (กรือเซะ)',
      'ความสัมพันธ์ทางการค้ากับพ่อค้ามุสลิมจากปาไซ อินเดีย และอาหรับ',
      'พญาตูนักปาทรงเข้ารับอิสลามในพระนาม สุลต่านอิสมาอีล ชะห์ (ตามฮิกายัตปาตานี)',
      'บันทึกของนักเดินเรือโปรตุเกสช่วงต้นคริสต์ศตวรรษที่ 16 (ค.ศ. 1511–1516) ระบุว่าปาตานีเป็นรัฐมุสลิมแล้ว',
    ],
    keyEventsMs: [
      'Pertumbuhan pelabuhan pesisir Kerisik di Teluk Patani',
      'Jaringan perdagangan dengan pedagang Muslim dari Pasai, India, dan Arab',
      'Pengislaman Phaya Tu Nakpa menjadi Sultan Ismail Syah menurut Hikayat Patani',
      'Catatan awal Portugis (1511–1516 M) mengesahkan Patani sebagai negeri Islam yang aktif berdagang',
    ],
    keyEventsJawi: [
      'ڤرتومبوهن ڤلابوهن ڤسيسير کريسيق د تلوق ڤطاني',
      'جاريڠن ڤرداݢڠن دڠن ڤداݢڠ مسلم دري ڤاساي، اينديا، دان عرب',
      'ڤڠسلامن ڤايا تو نقڤا منجادي سلطان اسماعيل شاه منوروت حکاية ڤطاني',
      'چاتتن اول ڤورتوݢيس (١٥١١–١٥١٦ م) مڠصحکن ڤطاني سباݢاي نݢري اسلام',
    ],
    verifiedFiguresTh: [
      'สุลต่านอิสมาอีล ชะห์ (พญาตูนักปา) — ปฐมกษัตริย์มุสลิมตามจารีตฮิกายัตปาตานี',
      'ชัยค์ซาอีด (Syeikh Said) — ผู้เผยแผ่อิสลามจากปาไซ (ตามบันทึกฮิกายัตปาตานี)',
    ],
    verifiedFiguresMs: [
      'Sultan Ismail Syah (Phaya Tu Nakpa) — pengasas tradisi Kesultanan Islam Patani dalam Hikayat Patani',
      'Syeikh Said dari Pasai — ulama pendakwah yang disebut dalam tradisi Hikayat Patani',
    ],
    verifiedFiguresJawi: [
      'سلطان اسماعيل شاه (ڤايا تو نقڤا) — ڤڠاساس تراديسي کسلطانن اسلام ڤطاني',
      'شيخ سعيد دري ڤاساي — علماء ڤندعوه يڠ دسبوت دالم حکاية ڤطاني',
    ],
    sources: [
      'Teeuw, A. & Wyatt, D. K. (1970). Hikayat Patani: The Story of Patani. Martinus Nijhoff.',
      'Cortesão, Armando (ed.) (1944). The Suma Oriental of Tomé Pires.',
      'Reid, Anthony (1993). Southeast Asia in the Age of Commerce 1450–1680.',
    ],
    imageUrl: '/src/assets/images/history_sultanate_1796736921980.jpg',
    published: true,
  },
  {
    id: 'period-3-patani-sultanate',
    order: 3,
    slug: 'patani-sultanate',
    eraLabel: {
      th: 'ยุคที่ 3 · รัฐสุลต่านปาตานี (ยุคทอง)',
      ms: 'Era 3 · Kesultanan Melayu Patani (Zaman Keemasan)',
      jawi: 'ايرا ٣ · کسلطانن ملايو ڤطاني (زمان کأمسن)',
    },
    title: {
      th: 'ยุคทองแห่งราชินีทั้งสี่และศูนย์กลางการค้า-วิชาการอิสลาม',
      ms: 'Zaman Keemasan Raja-Raja Perempuan dan Pusat Keilmuan Islam',
      jawi: 'زمان کأمسن راج-راج ڤرمڤوان دان ڤوست کعلموان اسلام',
    },
    approxDate: {
      th: 'คริสต์ศตวรรษที่ 16–17 (ค.ศ. 1516–1688)',
      ms: 'Abad ke-16 hingga ke-17 Masihi (1516–1688 M)',
      jawi: 'ابد ک-١٦ هيڠݢ ک-١٧ مسيحي (١٥١٦–١٦٨٨ م)',
    },
    summary: {
      th: 'สมัยราชินี 4 พระองค์ (ราตูฮีเยา บีรู อูงู กูนิง) ความรุ่งเรืองทางพาณิชย์ และปืนใหญ่พญาตานี',
      ms: 'Era pemerintahan empat Raja Perempuan (Ratu Hijau, Biru, Ungu, Kuning), perdagangan VOC/Inggeris, dan kegemilangan keilmuan.',
      jawi: 'ايرا ڤمرينتهن امڤت راج ڤرمڤوان (راتو هيجاو، بيرو، اوڠو، کونيڠ) دان کݢميلڠن کعلموان.',
    },
    explanation: {
      th: 'ปลายคริสต์ศตวรรษที่ 16 ถึงต้นศตวรรษที่ 17 เป็นยุคที่รุ่งเรืองที่สุดของรัฐสุลต่านปาตานี โดยเฉพาะในรัชสมัยสี่ราชาสตรี (ราชินีฮีเยา 1584–1616, ราชินีบีรู 1616–1624, ราชินีอูงู 1624–1635, และราชินีกูนิง 1635–1651) ปาตานีเปิดสถานีการค้ากับบริษัทอินเดียตะวันออกของดัตช์ (VOC) อังกฤษ จีน และญี่ปุ่น มีการหล่อปืนใหญ่สำริดอันเลื่องชื่อ (เช่น นางพญาตานี) และเริ่มวางรากฐานสถาบันปอเนาะและปราชญ์สายมลายู-ยาวี',
      ms: 'Penghujung abad ke-16 hingga awal abad ke-17 menandakan zaman kegemilangan Kesultanan Patani di bawah pemerintahan empat Raja Perempuan: Raja Hijau (1584–1616), Raja Biru (1616–1624), Raja Ungu (1624–1635), dan Raja Kuning (1635–1651). Patani menjadi pelabuhan entrepot utama bagi pedagang China, Jepun, Belanda (VOC), dan Inggeris, serta terkenal dengan seni pembuatan meriam gangsa seperti Seri Patani.',
      jawi: 'ڤڠهوجوڠ ابد ک-١٦ هيڠݢ اول ابد ک-١٧ مننداکن زمان کݢميلڠن کسلطانن ڤطاني دباوه ڤمرينتهن امڤت راج ڤرمڤوان: راج هيجاو، راج بيرو، راج اوڠو، دان راج کونيڠ. ڤطاني منجادي ڤلابوهن اوتام باݢي ڤداݢڠ چينا، جڤون، بلندا، دان ايڠݢريس.',
    },
    historiographyNote: {
      th: 'การจำแนกหลักฐาน: รายพระนามราชินี การตั้งคลังสินค้าของ VOC/อังกฤษ (ค.ศ. 1602–1623) และบันทึกความขัดแย้งทางทะเลกับอยุธยาใน ค.ศ. 1630–1634 มีหลักฐานจดหมายเหตุของพ่อค้ายุโรปและพงศาวดารรองรับชัดเจน ขณะที่รายละเอียดคำพยากรณ์หรือปาฏิหาริย์รอบมัสยิดกรือเซะเป็นส่วนของมุขปาฐะท้องถิ่น',
      ms: 'Pemisahan Bukti: Pemerintahan Raja-Raja Perempuan dan aktiviti perdagangan antarabangsa disahkan oleh arkib VOC Belanda, East India Company Inggeris, dan rekod Ayutthaya. Kisah legenda pembinaan Masjid Kerisik dan tokoh Tok Panjang adalah tradisi lisan masyarakat.',
      jawi: 'ڤميسهن بوقتي: ڤمرينتهن راج-راج ڤرمڤوان دان اکتيۏيتي ڤرداݢڠن انتارابڠسا دصحکن اوليه ارکيب VOC بلندا دان ريکود ايوثيا. قيصه ليݢيندا مسجد کريسيق اداله تراديسي ليسن مشاركت.',
    },
    keyEventsTh: [
      'ราชินีฮีเยาขึ้นครองราชย์ (ค.ศ. 1584) และขุดคลองส่งน้ำเพื่อการเกษตรและการค้า',
      'บริษัท VOC (ดัตช์) และ EIC (อังกฤษ) เปิดสถานีการค้าที่ปาตานี (ค.ศ. 1602 และ 1612)',
      'การหล่อปืนใหญ่ขนาดใหญ่ในสมัยราชินีบีรู เช่น "ศรีปาตานี" (พญาตานี)',
      'การเปลี่ยนผ่านสู่ราชวงศ์กลันตันในปาตานีหลัง ค.ศ. 1651',
    ],
    keyEventsMs: [
      'Raja Hijau menaiki takhta (1584 M) dan membina terusan pengairan pelabuhan',
      'Syarikat Hindia Timur Belanda (VOC, 1602) dan Inggeris (EIC, 1612) membuka loji dagangan di Patani',
      'Pembuatan meriam besar Seri Patani pada era Raja Biru',
      'Peralihan ke Dinasti Kelantan di Patani selepas pertengahan abad ke-17',
    ],
    keyEventsJawi: [
      'راج هيجاو مناءيقي تختا (١٥٨٤ م) دان ممبينا تروسن ڤڠاءيرن',
      'VOC بلندا (١٦٠٢) دان EIC ايڠݢريس (١٦١٢) ممبوک لوجي داݢڠن د ڤطاني',
      'ڤمبواتن مريم بسر سري ڤطاني ڤد ايرا راج بيرو',
      'ڤراليهن ک دينستي کلنتن د ڤطاني سلڤس ڤرتڠهن ابد ک-١٧',
    ],
    verifiedFiguresTh: [
      'ราชินีฮีเยา (Raja Hijau, ครองราชย์ 1584–1616)',
      'ราชินีบีรู (Raja Biru, ครองราชย์ 1616–1624)',
      'ราชินีอูงู (Raja Ungu, ครองราชย์ 1624–1635)',
      'ราชินีกูนิง (Raja Kuning, ครองราชย์ 1635–1651)',
      'ปีเตอร์ ฟลอริส (Peter Floris) — พ่อค้าชาวดัตช์ผู้บันทึกเหตุการณ์ในปาตานี ค.ศ. 1612–1613',
    ],
    verifiedFiguresMs: [
      'Raja Hijau (1584–1616 M)',
      'Raja Biru (1616–1624 M)',
      'Raja Ungu (1624–1635 M)',
      'Raja Kuning (1635–1651 M)',
      'Peter Floris — pedagang yang mencatat kehidupan istana Patani pada 1612–1613 M',
    ],
    verifiedFiguresJawi: [
      'راج هيجاو (١٥٨٤–١٦١٦ م)',
      'راج بيرو (١٦١٦–١٦٢٤ م)',
      'راج اوڠو (١٦٢٤–١٦٣٥ م)',
      'راج کونيڠ (١٦٣٥–١٦٥١ م)',
      'ڤيتر فلوريس — ڤداݢڠ يڠ منچاتت کهيدوڤن ايستان ڤطاني (١٦١٢–١٦١٣ م)',
    ],
    sources: [
      'Amirell, Stefan (2011). "The Blessings and Perils of Female Rule: New Perspectives on the Reigning Queens of Patani, c. 1584–1718". Journal of Southeast Asian Studies.',
      'Andaya, Barbara Watson (2006). The Flaming Womb: Repositioning Women in Early Modern Southeast Asia.',
      'Floris, Peter (1934). Peter Floris: His Voyage to the East Indies in the Globe 1611–1615. Hakluyt Society.',
    ],
    imageUrl: '/src/assets/images/history_sultanate_1796736921980.jpg',
    published: true,
  },
  {
    id: 'period-4-political-transformations',
    order: 4,
    slug: 'political-transformations',
    eraLabel: {
      th: 'ยุคที่ 4 · การเปลี่ยนแปลงทางการเมืองและวิชาการศาสนา',
      ms: 'Era 4 · Transformasi Politik & Jaringan Ulama Patani',
      jawi: 'ايرا ٤ · ترنسفورماسي ڤوليتيک دان جاريڠن علماء ڤطاني',
    },
    title: {
      th: 'การปรับโครงสร้างหัวเมืองมลายู-สยาม และการเบ่งบานของสำนักวิชาการยาวี',
      ms: 'Penstrukturan Politik Wilayah & Kebangkitan Tradisi Kitab Jawi',
      jawi: 'ڤنستروکتورون ڤوليتيک ولايه دان کبڠکيتن تراديسي کتاب جاوي',
    },
    approxDate: {
      th: 'ปลายคริสต์ศตวรรษที่ 18 ถึงต้นศตวรรษที่ 20 (ค.ศ. 1785–1909)',
      ms: 'Akhir Abad ke-18 hingga Awal Abad ke-20 (1785–1909 M)',
      jawi: 'اخير ابد ک-١٨ هيڠݢ اول ابد ک-٢٠ (١٧٨٥–١٩٠٩ م)',
    },
    summary: {
      th: 'การแบ่งเป็นเจ็ดหัวเมืองมลายู การปฏิรูปมณฑลปัตตานี และยุคทองของปราชญ์ปาตานีในมักกะฮ์',
      ms: 'Pembahagian Tujuh Wilayah Melayu, pembentukan Monthon Patani, serta era kegemilangan ulama Patani di Makkah.',
      jawi: 'ڤمبهاݢين توجوه ولايه ملايو، ڤمبنتوکن مونتول ڤطاني، سرتا ايرا علماء ڤطاني د مکه.',
    },
    explanation: {
      th: 'ตั้งแต่ ค.ศ. 1785–1832 หลังสงครามระหว่างราชสำนักกรุงเทพฯ และหัวเมืองปาตานี สยามได้จัดระเบียบการปกครองโดยแบ่งปาตานีออกเป็นเจ็ดหัวเมือง (ปัตตานี ยะหริ่ง สายบุรี รามัน ยะลา ระแงะ และหนองจิก) ต่อมาในรัชสมัยพระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว รัฐบาลสยามดำเนินการปฏิรูปเทศาภิบาลจัดตั้ง "มณฑลปัตตานี" (ค.ศ. 1906) และลงนามสนธิสัญญาแองโกล-สยาม ค.ศ. 1909 ขณะเดียวกันในมิติสังคม-วัฒนธรรม ปาตานีได้ผลิตปราชญ์อิสลามระดับภูมิภาค โดยเฉพาะชัยค์ดาวูด อัล-ฟาฏอนี ผู้รจนาตำราภาษามลายูอักษรยาวีจำนวนมากจากมักกะฮ์',
      ms: 'Antara tahun 1785 hingga 1832, wilayah Patani disusun semula di bawah pentadbiran Siam menjadi tujuh negeri kecil (Patani, Jering, Saiburi, Raman, Yala, Legeh, dan Nongchik). Pada tahun 1906, reformasi pentadbiran mewujudkan Monthon Patani, diikuti Perjanjian Inggeris-Siam 1909 yang menetapkan sempadan moden Siam-Tanah Melayu British. Pada zaman yang sama, ulama seperti Syeikh Daud bin Abdullah al-Fatani melahirkan puluhan karya kitab Jawi yang menjadi rujukan utama Nusantara.',
      jawi: 'انتارا تاهون ١٧٨٥ هيڠݢ ١٨٣٢، ولايه ڤطاني دسوسون سمولا منجادي توجوه نݢري کچيل. ڤد تاهون ١٩٠٦، مونتول ڤطاني دتوبوهکن دأيکوتي ڤرجنجين ايڠݢريس-سيام ١٩٠٩. ڤد زمان يڠ سام، علماء سڤرتي شيخ داود بن عبدالله الفطاني ملاهيرکن ڤولوهن کاريا کتاب جاوي يڠ منجادي روجوعن نوسنتارا.',
    },
    historiographyNote: {
      th: 'การจำแนกหลักฐาน: เอกสารจดหมายเหตุรัชกาลที่ 1–5 สนธิสัญญา 1909 และต้นฉบับตัวเขียนของชัยค์ดาวูด อัล-ฟาฏอนี (มีวันเดือนปีและสถานที่แต่งระบุท้ายเล่มหรือโคโลฟอนชัดเจน) เป็นหลักฐานชั้นต้นทางประวัติศาสตร์ นักวิชาการร่วมสมัยมีมุมมองวิเคราะห์ต่างกันในประเด็นดุลอำนาจศูนย์กลางกับท้องถิ่น',
      ms: 'Pemisahan Bukti: Rekod arkib Bangkok, Perjanjian 1909, dan manuskrip bertarikh (kolofon) karya Syeikh Daud al-Fatani merupakan sumber primer sejarah yang sahih. Tafsiran mengenai kesan politik antara pusat dan wilayah berbeza mengikut pendekatan sejarawan.',
      jawi: 'ڤميسهن بوقتي: ريکود ارکيب بڠکوک، ڤرجنجين ١٩٠٩، دان مانوسکريڤ برتاريخ کاريا شيخ داود الفطاني مروڤاکن سومبر ڤريمر سجاره يڠ صحيح.',
    },
    keyEventsTh: [
      'ค.ศ. 1785–1832: การแบ่งเขตการปกครองเจ็ดหัวเมืองมลายูประเทศราช',
      'ค.ศ. 1809–1847: ชัยค์ดาวูด อัล-ฟาฏอนี รจนาตำราวิชาการอิสลามอักษรยาวี (เช่น มุญัช มุศอลลี และฟุรูอ์ อัล-มาซาอิล)',
      'ค.ศ. 1906: การจัดตั้งมณฑลปัตตานีตามระบบเทศาภิบาล',
      'ค.ศ. 1909: สนธิสัญญาแองโกล-สยาม กำหนดพรมแดนระหว่างสยามและบริติชมลายา',
    ],
    keyEventsMs: [
      '1785–1832 M: Penyusunan tujuh wilayah Melayu di bawah naungan Bangkok',
      '1809–1847 M: Syeikh Daud al-Fatani menulis karya agung Jawi (Munyat al-Musalli, Furu’ al-Masa’il)',
      '1906 M: Penubuhan pentadbiran berpusat Monthon Patani',
      '1909 M: Perjanjian Bangkok (Inggeris-Siam) memuktamadkan sempadan negeri Melayu utara',
    ],
    keyEventsJawi: [
      '١٧٨٥–١٨٣٢ م: ڤڽوسونن توجوه ولايه ملايو دباوه ناوڠن بڠکوک',
      '١٨٠٩–١٨٤٧ م: شيخ داود الفطاني منوليس کاريا اݢوڠ جاوي',
      '١٩٠٦ م: ڤنوبوهن ڤنتدبيرن مونتول ڤطاني',
      '١٩٠٩ م: ڤرجنجين بڠکوک ممنتڤکن سمڤادن نݢري ملايو اوتارا',
    ],
    verifiedFiguresTh: [
      'ชัยค์ดาวูด บิน อับดุลลอฮ์ อัล-ฟาฏอนี (ค.ศ. 1769–1847) — ปราชญ์อิสลามผู้วางรากฐานตำรายาวี',
      'ชัยค์อะห์มัด บิน มุฮัมมัด เซน อัล-ฟาฏอนี (ค.ศ. 1856–1908) — ผู้บุกเบิกการพิมพ์หนังสือยาวีในมักกะฮ์และอียิปต์',
      'ตนกูอับดุลกอเดร์ กามารุดดิน — เจ้าเมืองปัตตานีองค์สุดท้ายก่อนการปฏิรูป ค.ศ. 1902',
    ],
    verifiedFiguresMs: [
      'Syeikh Daud bin Abdullah al-Fatani (1769–1847 M) — pelopor penulisan kitab Jawi di Makkah',
      'Syeikh Ahmad bin Muhammad Zain al-Fatani (1856–1908 M) — tokoh percetakan kitab Jawi Nusantara',
      'Tengku Abdul Kadir Kamaruddin — Raja Patani terakhir sebelum pemusatan pentadbiran 1902',
    ],
    verifiedFiguresJawi: [
      'شيخ داود بن عبدالله الفطاني (١٧٦٩–١٨٤٧ م) — ڤلوڤور ڤنوليسن کتاب جاوي د مکه',
      'شيخ احمد بن محمد زين الفطاني (١٨٥٦–١٩٠٨ م) — توکوه ڤرچيتقن کتاب جاوي',
      'تڠکو عبدالقادر قمرالدين — راج ڤطاني تراخير سبلوم ١٩٠٢',
    ],
    sources: [
      'Bradley, Francis R. (2016). Forging Islamic Power and Place: The Legacy of Shaykh Da’ud bin ‘Abd Allah al-Fatani in Mecca and Southeast Asia.',
      'Ibrahim Syukri (1985). History of the Malay Kingdom of Patani (trans. Conner Bailey & John N. Miksic).',
      'Kobkua Suwannathat-Pian (1988). Thai-Malay Relations: Traditional Intra-Regional Relations from the Seventeenth to the Early Twentieth Centuries.',
    ],
    published: true,
  },
  {
    id: 'period-5-modern-developments',
    order: 5,
    slug: 'modern-developments',
    eraLabel: {
      th: 'ยุคที่ 5 · พัฒนาการทางประวัติศาสตร์สมัยใหม่',
      ms: 'Era 5 · Perkembangan Sejarah Moden',
      jawi: 'ايرا ٥ · ڤرکمبڠن سجاره مودن',
    },
    title: {
      th: 'ยุคประชาธิปไตย การศึกษาปอเนาะ-โรงเรียนเอกชนสอนศาสนา และสังคมสมัยใหม่',
      ms: 'Era Moden: Pendidikan Pondok, Hak Budaya & Pembangunan Masyarakat',
      jawi: 'ايرا مودن: ڤنديديقن ڤوندوق، حق بودايا دان ڤمباڠونن مشاركت',
    },
    approxDate: {
      th: 'กลางคริสต์ศตวรรษที่ 20 ถึงปลายศตวรรษที่ 20 (ค.ศ. 1932–1999)',
      ms: 'Pertengahan hingga Akhir Abad ke-20 (1932–1999 M)',
      jawi: 'ڤرتڠهن هيڠݢ اخير ابد ک-٢٠ (١٩٣٢–١٩٩٩ م)',
    },
    summary: {
      th: 'การเปลี่ยนแปลงหลัง พ.ศ. 2475 กฎหมายอิสลามท้องถิ่น พัฒนาการสถาบันการศึกษา และบทบาทผู้นำชุมชน',
      ms: 'Perubahan pasca-1932, pengiktirafan undang-undang keluarga Islam, serta transformasi pondok ke sekolah agama bersepadu.',
      jawi: 'ڤراوبهن ڤسچا-١٩٣٢، ڤڠيعترافن اوندڠ-اوندڠ کلوارݢ اسلام، سرتا ترنسفورماسي ڤوندوق.',
    },
    explanation: {
      th: 'หลังการเปลี่ยนแปลงการปกครอง พ.ศ. 2475 มณฑลปัตตานีถูกปรับเป็นจังหวัดปัตตานี ยะลา และนราธิวาส ในช่วงคริสต์ทศวรรษ 1940–1960 เกิดการอภิปรายสำคัญเรื่องอัตลักษณ์ ภาษามลายู และการใช้กฎหมายครอบครัว-มรดกอิสลาม (พ.ร.บ. ว่าด้วยการใช้กฎหมายอิสลามฯ พ.ศ. 2489) รวมถึงการปรับตัวของสถาบันปอเนาะดั้งเดิมสู่โรงเรียนเอกชนสอนศาสนาอิสลามและการจัดตั้งมหาวิทยาลัยสงขลานครินทร์ วิทยาเขตปัตตานี (พ.ศ. 2511) เพื่อขยายโอกาสทางการศึกษาสมัยใหม่ควบคู่กับศาสนา',
      ms: 'Selepas perubahan perlembagaan Siam 1932, wilayah ini dibahagikan kepada provinsi Patani, Yala, dan Narathiwat. Pada era 1940-an hingga 1960-an, tokoh masyarakat seperti Haji Sulong Abdul Kadir memperjuangkan hak pendidikan bahasa Melayu dan pentadbiran undang-undang keluarga Islam (Akta Undang-Undang Islam 1946). Menjelang 1960-an, sistem pondok mengalami pemodenan dengan penggabungan kurikulum akademik di samping penubuhan Kampus Patani Universiti Prince of Songkla (1968).',
      jawi: 'سلڤس ڤراوبهن ڤرلمباݢاءن ١٩٣٢، ولايه اين دبهاݢيکن کڤد ڤروۏينسي ڤطاني، يالا، دان ناراتيوات. ڤد ايرا ١٩٤٠-ان، توکوه مشاركت سڤرتي حاج سولوڠ عبدالقادر ممڤرجواڠکن حق ڤنديديقن بهاس ملايو دان اوندڠ-اوندڠ کلوارݢ اسلام (١٩٤٦).',
    },
    historiographyNote: {
      th: 'การจำแนกหลักฐาน: ข้อเท็จจริงในยุคนี้บันทึกจากพระราชบัญญัติ พ.ศ. 2489 เอกสารคำร้อง 7 ข้อ พ.ศ. 2490 และสถิติทางการศึกษาของกระทรวงศึกษาธิการ นักวิชาการรัฐศาสตร์และประวัติศาสตร์ตีความพลวัตทางการเมืองในยุคนี้อย่างหลากหลายตามบริบทสงครามเย็นและการสร้างรัฐชาติ',
      ms: 'Pemisahan Bukti: Fakta utama disokong oleh dokumen perundangan (Akta 1946), Petisyen Tujuh Perkara 1947, serta arkib pendidikan rasmi. Analisis politik mengenai dinamika era pasca-perang dan Perang Dingin mempunyai pelbagai tafsiran akademik.',
      jawi: 'ڤميسهن بوقتي: فکتا اوتام ديسوکوڠ اوليه دوکومن ڤروندڠن (اکتا ١٩٤٦)، ڤتيسين توجوه ڤرکارا ١٩٤٧، دان ارکيب ڤنديديقن رسمي.',
    },
    keyEventsTh: [
      'ค.ศ. 1932–1933: ยกเลิกมณฑลปัตตานี จัดตั้งจังหวัดปัตตานี ยะลา นราธิวาส',
      'ค.ศ. 1946: ประกาศใช้ พ.ร.บ. ว่าด้วยการใช้กฎหมายอิสลามในเขต 4 จังหวัดภาคใต้',
      'ค.ศ. 1947: หะยีสุหลง อับดุลกาเดร์ และผู้นำศาสนาเสนอข้อเรียกร้อง 7 ประการด้านภาษา ศาสนา และการปกครองท้องถิ่น',
      'ค.ศ. 1961–1968: นโยบายปรับปรุงปอเนาะเป็นโรงเรียนราษฎร์สอนศาสนาอิสลาม และเปิด ม.อ. ปัตตานี',
    ],
    keyEventsMs: [
      '1932–1933 M: Pembubaran Monthon Patani dan pembentukan wilayah moden Patani, Yala, Narathiwat',
      '1946 M: Penggubalan Akta Penerapan Undang-Undang Islam di empat wilayah selatan',
      '1947 M: Haji Sulong mengemukakan Tuntutan Tujuh Perkara berkaitan hak budaya, bahasa Melayu, dan mahkamah syariah',
      '1961–1968 M: Transformasi institusi pondok kepada sekolah agama swasta berdaftar dan penubuhan PSU Patani',
    ],
    keyEventsJawi: [
      '١٩٣٢–١٩٣٣ م: ڤمبوبرن مونتول ڤطاني دان ڤمبنتوکن ولايه مودن',
      '١٩٤٦ م: اکتا ڤنرڤن اوندڠ-اوندڠ اسلام د امڤت ولايه سلاتن',
      '١٩٤٧ م: حاج سولوڠ مڠموکاکن تونتوتن توجوه ڤرکارا',
      '١٩٦١–١٩٦٨ م: ترنسفورماسي ڤوندوق دان ڤنوبوهن اونيۏرسيتي سڠکلا نکرين ڤطاني',
    ],
    verifiedFiguresTh: [
      'หะยีสุหลง อับดุลกาเดร์ โต๊ะมีนา (ค.ศ. 1895–1954) — นักวิชาการอิสลามและประธานคณะกรรมการอิสลามจังหวัดปัตตานี',
      'อารีฟีน บินจิ — นักการศึกษาและผู้ประสานงานการพัฒนาสถาบันการศึกษาท้องถิ่น',
    ],
    verifiedFiguresMs: [
      'Haji Sulong Abdul Kadir (1895–1954 M) — ulama dan Pengerusi Majlis Agama Islam Wilayah Patani',
      'Tokoh-tokoh pendidikan pondok yang menerajui peralihan ke sistem sekolah agama bersepadu',
    ],
    verifiedFiguresJawi: [
      'حاج سولوڠ عبدالقادر (١٨٩٥–١٩٥٤ م) — علماء دان ڤڠروسي مجليس اݢام اسلام ڤطاني',
      'توکوه-توکوه ڤنديديقن ڤوندوق يڠ منراجوي ڤمباروان سيكوله اݢام',
    ],
    sources: [
      'Suhrke, Astri (1977). "Loyalists and Separatists: The Muslims in Southern Thailand". Asian Survey.',
      'Surin Pitsuwan (1985). Islam and Malay Nationalism: A Case Study of the Malay-Muslims of Southern Thailand.',
      'Davisakd Puaksom (2008). "Of a Higher Order: The Making of a Muslim Community in Patani".',
    ],
    published: true,
  },
  {
    id: 'period-6-present-day',
    order: 6,
    slug: 'present-day',
    eraLabel: {
      th: 'ยุคที่ 6 · ปาตานีในปัจจุบัน',
      ms: 'Era 6 · Patani Masa Kini',
      jawi: 'ايرا ٦ · ڤطاني ماس کيني',
    },
    title: {
      th: 'ชุมชนร่วมสมัย พหุภาษา เยาวชนเปอมูดา และนวัตกรรมดิจิทัลเพื่อสังคม',
      ms: 'Komuniti Kontemporari, Kepelbagaian Bahasa & Kepimpinan Pemuda',
      jawi: 'کومونيتي کونتمڤوراري، کڤلباݢاين بهاس دان کڤيمڤينن ڤمودا',
    },
    approxDate: {
      th: 'คริสต์ศตวรรษที่ 21 (ค.ศ. 2000–ปัจจุบัน)',
      ms: 'Abad ke-21 (Tahun 2000 hingga Kini)',
      jawi: 'ابد ک-٢١ (تاهون ٢٠٠٠ هيڠݢ کيني)',
    },
    summary: {
      th: 'การฟื้นฟูมรดกอักษรยาวี งานพัฒนาชุมชนโดยกลุ่มเยาวชนเปอมูดา และความร่วมมือเพื่อสันติสุขและโปร่งใส',
      ms: 'Pemeliharaan warisan Jawi, pembangunan sosial oleh belia Pemuda kampung, dan inovasi digital untuk ketelusan komuniti.',
      jawi: 'ڤمليهاراءن واريثن جاوي، ڤمباڠونن سوسيال اوليه بليا ڤمودا کامڤوڠ، دان اينوۏاسي ديݢيتل.',
    },
    explanation: {
      th: 'ในศตวรรษที่ 21 ชุมชนในจังหวัดปัตตานีและใกล้เคียงขับเคลื่อนการพัฒนาสังคมผ่านความร่วมมือระหว่างผู้นำศาสนา องค์กรปกครองส่วนท้องถิ่น นักวิชาการ และกลุ่มเยาวชนหมู่บ้าน (Pemuda) มีการฟื้นฟูการเรียนรู้อักษรยาวี-มลายูควบคู่ภาษาไทย การอนุรักษ์มรดกสถาปัตยกรรมชุมชน กิจกรรมจิตอาสา "โกตงโรยง" และการใช้เทคโนโลยีดิจิทัลเพื่อบริหารจัดการกองทุนหมู่บ้านอย่างโปร่งใสตรวจสอบได้',
      ms: 'Pada abad ke-21, masyarakat Patani memperkukuh pembangunan komuniti melalui kerjasama antara pemimpin agama, cendekiawan, dan pertubuhan belia kampung (Pemuda). Usaha semasa merangkumi pemeliharaan tulisan Jawi dan bahasa Melayu Patani di samping bahasa Thai, pemuliharaan warisan tempatan, budaya gotong-royong, serta penggunaan teknologi digital bagi mengurus dana komuniti secara telus dan beramanah.',
      jawi: 'ڤد ابد ک-٢١، مشاركت ڤطاني ممڤرکوكوه ڤمباڠونن کومونيتي ملالوءي کرجاسام انتارا ڤميمڤين اݢام دان ڤرتوبوهن بليا کامڤوڠ (ڤمودا). اوسها سماس مرڠکومي ڤمليهاراءن توليسن جاوي، بودايا ݢوتوڠ-رويوڠ، سرتا ڤڠݢوناءن تيکنولوݢي ديݢيتل اونتوق کتلوسن دانا کومونيتي.',
    },
    historiographyNote: {
      th: 'ข้อมูลร่วมสมัย: อ้างอิงจากโครงการอนุรักษ์เอกสารยาวีในภูมิภาค (เช่น หอสมุดและศูนย์ศึกษาวัฒนธรรม ม.อ. ปัตตานี) รายงานพัฒนาชุมชนท้องถิ่น และกิจกรรมจริงขององค์กรเยาวชนในหมู่บ้าน',
      ms: 'Rujukan Kontemporari: Berpandukan projek pendigitalan manuskrip Jawi serantau, program pembangunan belia kampung, dan inisiatif masyarakat sivil yang sedang berjalan.',
      jawi: 'روجوعن کونتمڤوراري: برڤندوکن ڤروجيک ڤنديݢيتلن مانوسکريڤ جاوي سرنتاو دان اينيسياتيف مشاركت سيويل.',
    },
    keyEventsTh: [
      'โครงการอนุรักษ์และจัดทำดิจิทัลเอกสารตัวเขียนภาษามลายู-ยาวีในภาคใต้',
      'การเติบโตของเครือข่ายเยาวชนอาสา (Pemuda-Pemudi) ในการพัฒนาสาธารณประโยชน์ระดับหมู่บ้าน',
      'การส่งเสริมระบบเศรษฐกิจชุมชนและการบริจาคเพื่อสวัสดิการที่โปร่งใส',
    ],
    keyEventsMs: [
      'Projek pendigitalan dan pemeliharaan manuskrip Jawi di Patani dan Nusantara',
      'Pengukuhan rangkaian sukarelawan belia (Pemuda-Pemudi) di peringkat kampung',
      'Penerapan pengurusan kewangan komuniti dan kebajikan secara telus',
    ],
    keyEventsJawi: [
      'ڤروجيک ڤنديݢيتلن دان ڤمليهاراءن مانوسکريڤ جاوي د ڤطاني',
      'ڤڠوکوهن رڠکاين سوکاريلاون بليا (ڤمودا-ڤمودي) د ڤريڠکت کامڤوڠ',
      'ڤنرڤن ڤڠوروسن کواڠن کومونيتي سچارا تلوس',
    ],
    verifiedFiguresTh: [
      'เครือข่ายนักวิชาการและผู้ดูแลหอจดหมายเหตุท้องถิ่น มหาวิทยาลัยสงขลานครินทร์ และมหาวิทยาลัยฟาฏอนี',
      'องค์กรเยาวชนหมู่บ้าน (Persatuan Pemuda-Pemudi) และคณะกรรมการมัสยิดประจำชุมชน',
    ],
    verifiedFiguresMs: [
      'Penyelidik dan pemelihara arkib Jawi di institusi pengajian tinggi di Patani',
      'Persatuan Pemuda-Pemudi Kampung dan Jawatankuasa Masjid tempatan',
    ],
    verifiedFiguresJawi: [
      'ڤڽليديق دان ڤمليهارا ارکيب جاوي د اينستيتوسي ڤڠاجين تيڠݢي د ڤطاني',
      'ڤرساتوان ڤمودا-ڤمودي کامڤوڠ دان جاوتنکواس مسجد تمڤتن',
    ],
    sources: [
      'Jory, Patrick (ed.) (2013). Ghosts of the Past in Southern Thailand: Essays on the History and Historiography of Patani.',
      'Centre for Southern Thailand Studies & Jawi Manuscript Preservation Projects, Prince of Songkla University (Pattani).',
      'Local Community Youth Development Charters (SAHABAT KALUPAN).',
    ],
    imageUrl: '/src/assets/images/hero_kalupan_mosque_1796736918083.jpg',
    published: true,
  },
];
