import { Language, TrilingualText } from '../types';

export function pickTrilingual(text: TrilingualText | undefined, lang: Language, fallback = ''): string {
  if (!text) return fallback;
  const val = text[lang]?.trim();
  if (val) return val;
  return text.ms?.trim() || text.th?.trim() || text.jawi?.trim() || fallback;
}

export interface UIStrings {
  brandName: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  nav: {
    home: string;
    prayer: string;
    finance: string;
    history: string;
    announcements: string;
    calendar: string;
    members: string;
    admin: string;
    more: string;
  };
  auth: {
    signIn: string;
    signOut: string;
    adminLoginTitle: string;
    adminLoginDesc: string;
    continueGoogle: string;
    publicAccessNote: string;
    superAdminBadge: string;
    adminBadge: string;
    memberBadge: string;
    signedInAs: string;
    accessDenied: string;
    superAdminSetupHint: string;
  };
  home: {
    prayerCardTitle: string;
    financeCardTitle: string;
    announcementsCardTitle: string;
    eventsCardTitle: string;
    historyCardTitle: string;
    viewAll: string;
    viewHistory: string;
    exploreTimeline: string;
    nextPrayer: string;
    countdown: string;
    hijriDate: string;
    noAnnouncements: string;
    noEvents: string;
  };
  prayer: {
    title: string;
    subtitle: string;
    subuh: string;
    syuruk: string;
    zohor: string;
    asar: string;
    maghrib: string;
    isyak: string;
    location: string;
    method: string;
    timezone: string;
    refresh: string;
    errorUnavailable: string;
    loading: string;
    dailyInfoTitle: string;
    dailyInfoBody: string;
  };
  finance: {
    title: string;
    subtitle: string;
    totalIncome: string;
    totalExpense: string;
    balance: string;
    monthlySummary: string;
    yearlySummary: string;
    txId: string;
    date: string;
    type: string;
    category: string;
    description: string;
    amount: string;
    recordedBy: string;
    receipt: string;
    viewReceipt: string;
    income: string;
    expense: string;
    searchPlaceholder: string;
    allCategories: string;
    allTypes: string;
    showVoided: string;
    voidedBadge: string;
    emptyTitle: string;
    emptyBody: string;
    formulaNote: string;
    categories: Record<string, string>;
  };
  history: {
    title: string;
    subtitle: string;
    approxDate: string;
    explanation: string;
    keyEvents: string;
    verifiedFigures: string;
    historiographyLabel: string;
    sourcesLabel: string;
    referenceBadge: string;
  };
  announcements: {
    title: string;
    subtitle: string;
    pinnedBadge: string;
    allCategories: string;
    emptyTitle: string;
    emptyBody: string;
    byAuthor: string;
    categories: Record<string, string>;
  };
  calendar: {
    title: string;
    subtitle: string;
    monthly: string;
    weekly: string;
    daily: string;
    upcoming: string;
    location: string;
    time: string;
    createdBy: string;
    emptyTitle: string;
    emptyBody: string;
    categories: Record<string, string>;
  };
  members: {
    title: string;
    subtitle: string;
    allCategories: string;
    responsibilities: string;
    contactConsent: string;
    contactPrivate: string;
    editMyProfile: string;
    emptyTitle: string;
    emptyBody: string;
    categories: Record<string, string>;
  };
  notifications: {
    title: string;
    empty: string;
    markAllRead: string;
    pushTitle: string;
    pushEnable: string;
    pushEnabled: string;
    pushDenied: string;
    pushUnsupported: string;
    unread: string;
  };
  admin: {
    title: string;
    subtitle: string;
    tabs: {
      overview: string;
      announcements: string;
      finance: string;
      calendar: string;
      history: string;
      members: string;
      audit: string;
      superAdmin: string;
    };
    addNew: string;
    save: string;
    cancel: string;
    edit: string;
    deleteBtn: string;
    voidBtn: string;
    confirmDelete: string;
    confirmVoid: string;
    voidReasonPrompt: string;
    thLabel: string;
    msLabel: string;
    jawiLabel: string;
    uploadImage: string;
    uploading: string;
    storageFallbackHint: string;
    publishImmediately: string;
    pinImportant: string;
    sendPushNote: string;
    superAdminOnly: string;
    grantAdminTitle: string;
    adminEmailPlaceholder: string;
    adminNamePlaceholder: string;
    grantAdminBtn: string;
    revokeBtn: string;
    settingsTitle: string;
    seedHistoryBtn: string;
    seedHistorySuccess: string;
    auditEmpty: string;
  };
  common: {
    loading: string;
    error: string;
    retry: string;
    close: string;
    thb: string;
    today: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  th: {
    brandName: 'SAHABAT KALUPAN',
    welcomeTitle: 'ยินดีต้อนรับสู่ SAHABAT KALUPAN',
    welcomeSubtitle: 'พื้นที่แห่งมิตรภาพและความสามัคคีของชุมชน',
    nav: {
      home: 'หน้าหลัก',
      prayer: 'เวลาละหมาด',
      finance: 'การเงินชุมชน',
      history: 'ประวัติศาสตร์ปาตานี',
      announcements: 'ประกาศชุมชน',
      calendar: 'ปฏิทินกิจกรรม',
      members: 'สมาชิกชุมชน',
      admin: 'ผู้ดูแลระบบ',
      more: 'เมนูเพิ่มเติม',
    },
    auth: {
      signIn: 'เข้าสู่ระบบ',
      signOut: 'ออกจากระบบ',
      adminLoginTitle: 'เข้าสู่ระบบสำหรับสมาชิกและผู้ดูแล',
      adminLoginDesc: 'บุคคลทั่วไปสามารถเข้าชมข้อมูลชุมชนได้โดยไม่ต้องลงทะเบียน ผู้ดูแลระบบกรุณาเข้าสู่ระบบด้วยบัญชี Google ที่ได้รับสิทธิ์',
      continueGoogle: 'เข้าสู่ระบบด้วย Google',
      publicAccessNote: 'เปิดให้ประชาชนเข้าถึงข้อมูลสาธารณะได้อย่างโปร่งใส',
      superAdminBadge: 'ผู้ดูแลสูงสุด (Super Admin)',
      adminBadge: 'ผู้ดูแลระบบ (Admin)',
      memberBadge: 'สมาชิกชุมชน',
      signedInAs: 'เข้าสู่ระบบในชื่อ',
      accessDenied: 'เฉพาะผู้ดูแลระบบที่ได้รับอนุญาตเท่านั้น',
      superAdminSetupHint: 'บัญชี Super Admin เริ่มต้นถูกกำหนดไว้สำหรับผู้ก่อตั้งระบบอย่างปลอดภัย สามารถแต่งตั้งผู้ดูแลเพิ่มเติมได้ในแท็บผู้ดูแลสูงสุด',
    },
    home: {
      prayerCardTitle: 'เวลาละหมาดวันนี้',
      financeCardTitle: 'ความโปร่งใสทางการเงิน',
      announcementsCardTitle: 'ประกาศล่าสุด',
      eventsCardTitle: 'กิจกรรมที่กำลังจะมาถึง',
      historyCardTitle: 'ประวัติศาสตร์ปาตานี',
      viewAll: 'ดูทั้งหมด',
      viewHistory: 'ดูประวัติการเงิน',
      exploreTimeline: 'สำรวจเส้นเวลาประวัติศาสตร์',
      nextPrayer: 'เวลาละหมาดถัดไป',
      countdown: 'นับถอยหลัง',
      hijriDate: 'วันที่ฮิจเราะห์',
      noAnnouncements: 'ยังไม่มีประกาศในขณะนี้',
      noEvents: 'ยังไม่มีกำหนดการกิจกรรมในขณะนี้',
    },
    prayer: {
      title: 'เวลาละหมาดประจำหมู่บ้าน',
      subtitle: 'ตารางเวลาละหมาด 5 เวลา และปฏิทินอิสลาม (เขตเวลาเอเชีย/กรุงเทพฯ)',
      subuh: 'ซุบฮิ (Fajr)',
      syuruk: 'ชุรูก (ดวงอาทิตย์ขึ้น)',
      zohor: 'ซุฮ์ริ (Dhuhr)',
      asar: 'อัศริ (Asr)',
      maghrib: 'มัฆริบ (Maghrib)',
      isyak: 'อิชาอ์ (Isha)',
      location: 'พื้นที่อ้างอิง',
      method: 'วิธีการคำนวณ',
      timezone: 'เขตเวลา',
      refresh: 'อัปเดตเวลา',
      errorUnavailable: 'ไม่สามารถดึงข้อมูลเวลาละหมาดได้ในขณะนี้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่อีกครั้ง',
      loading: 'กำลังโหลดข้อมูลเวลาละหมาด...',
      dailyInfoTitle: 'ข้อมูลเวลาละหมาดประจำวัน',
      dailyInfoBody: 'เวลาละหมาดคำนวณจากพิกัดทางภูมิศาสตร์จริงของชุมชนโดยไม่ใช้ค่าประมาณการ',
    },
    finance: {
      title: 'การเงินชุมชนโปร่งใส',
      subtitle: 'บันทึกรายรับ รายจ่าย และหลักฐานใบเสร็จของชุมชนกัลปัน',
      totalIncome: 'รายรับรวม',
      totalExpense: 'รายจ่ายรวม',
      balance: 'ยอดคงเหลือสุทธิ',
      monthlySummary: 'สรุปรายเดือน',
      yearlySummary: 'สรุปรายปี',
      txId: 'รหัสรายการ',
      date: 'วันที่',
      type: 'ประเภท',
      category: 'หมวดหมู่',
      description: 'รายละเอียด',
      amount: 'จำนวนเงิน (บาท)',
      recordedBy: 'ผู้บันทึก',
      receipt: 'ใบเสร็จ',
      viewReceipt: 'ดูใบเสร็จ',
      income: 'รายรับ',
      expense: 'รายจ่าย',
      searchPlaceholder: 'ค้นหารหัสหรือรายละเอียด...',
      allCategories: 'ทุกหมวดหมู่',
      allTypes: 'ทั้งหมด',
      showVoided: 'แสดงรายการที่ยกเลิกแล้ว',
      voidedBadge: 'ยกเลิกแล้ว (คงประวัติตรวจสอบ)',
      emptyTitle: 'ยังไม่มีรายการทางการเงินในฐานข้อมูล',
      emptyBody: 'ข้อมูลรายรับ-รายจ่ายจริงจะแสดงที่นี่เมื่อผู้ดูแลระบบบันทึกข้อมูลพร้อมหลักฐาน',
      formulaNote: 'สูตรการคำนวณ: ยอดคงเหลือ = รายรับรวม − รายจ่ายรวม (ไม่ลบประวัติถาวร)',
      categories: {
        donation: 'เงินบริจาคทั่วไป',
        zakat_infak: 'ซะกาตและอินฟาก',
        pemuda_fund: 'กองทุนเยาวชน (เปอมูดา)',
        event_expense: 'ค่าใช้จ่ายกิจกรรมชุมชน',
        maintenance: 'ซ่อมบำรุงสาธารณสมบัติ',
        welfare: 'สวัสดิการและช่วยเหลือสังคม',
        other: 'อื่นๆ',
      },
    },
    history: {
      title: 'เส้นเวลาประวัติศาสตร์ปาตานี',
      subtitle: 'แหล่งเรียนรู้ทางประวัติศาสตร์ตั้งแต่สมัยลังกาสุกะถึงปาตานีร่วมสมัย พร้อมการอ้างอิงหลักฐาน',
      approxDate: 'ช่วงเวลาโดยประมาณ',
      explanation: 'คำอธิบายทางประวัติศาสตร์',
      keyEvents: 'เหตุการณ์สำคัญ',
      verifiedFigures: 'บุคคลสำคัญที่ปรากฏในหลักฐาน',
      historiographyLabel: 'หมายเหตุทางหลักฐานและประวัติศาสตร์นิพนธ์',
      sourcesLabel: 'เอกสารอ้างอิงและแหล่งข้อมูล',
      referenceBadge: 'ข้อมูลวิชาการอ้างอิง',
    },
    announcements: {
      title: 'ประกาศและข่าวสารชุมชน',
      subtitle: 'ติดตามประกาศสำคัญ กิจกรรมเปอมูดา และข่าวสารหมู่บ้านแบบเรียลไทม์',
      pinnedBadge: 'ปักหมุดสำคัญ',
      allCategories: 'ทุกหมวดหมู่',
      emptyTitle: 'ยังไม่มีประกาศที่เผยแพร่',
      emptyBody: 'เมื่อผู้ดูแลระบบเผยแพร่ประกาศใหม่ ข้อมูลจะปรากฏขึ้นที่นี่ทันที',
      byAuthor: 'โดย',
      categories: {
        general: 'ข่าวทั่วไป',
        community: 'กิจกรรมชุมชน',
        meetings: 'การประชุม',
        religious: 'กิจกรรมศาสนา',
        emergency: 'ข่าวด่วน',
        pemuda: 'กิจกรรมเปอมูดา',
      },
    },
    calendar: {
      title: 'ปฏิทินกิจกรรมชุมชน',
      subtitle: 'ตารางนัดหมายการประชุมเปอมูดา กิจกรรมอาสา และวันสำคัญของหมู่บ้าน',
      monthly: 'รายเดือน',
      weekly: 'รายสัปดาห์',
      daily: 'รายวัน',
      upcoming: 'กิจกรรมถัดไป',
      location: 'สถานที่',
      time: 'เวลา',
      createdBy: 'ผู้สร้างกิจกรรม',
      emptyTitle: 'ยังไม่มีกิจกรรมในช่วงเวลานี้',
      emptyBody: 'ปฏิทินจะเชื่อมข้อมูลตรงกันสำหรับสมาชิกทุกคนเมื่อผู้ดูแลเพิ่มกิจกรรม',
      categories: {
        pemuda_meeting: 'ประชุมเปอมูดา',
        village_meeting: 'ประชุมหมู่บ้าน',
        religious: 'กิจกรรมศาสนา',
        volunteer: 'จิตอาสา / โกตงโรยง',
        community_project: 'โครงการพัฒนาชุมชน',
        special: 'กิจกรรมพิเศษ',
      },
    },
    members: {
      title: 'ทำเนียบสมาชิกชุมชน',
      subtitle: 'คณะกรรมการ เยาวชนเปอมูดา และสมาชิกที่ร่วมขับเคลื่อนชุมชนกัลปัน',
      allCategories: 'ทุกกลุ่ม',
      responsibilities: 'หน้าที่ความรับผิดชอบ',
      contactConsent: 'ช่องทางติดต่อสาธารณะ (ได้รับความยินยอม)',
      contactPrivate: 'ข้อมูลติดต่อถูกสงวนไว้เพื่อความเป็นส่วนตัว',
      editMyProfile: 'แก้ไขโปรไฟล์ของฉัน',
      emptyTitle: 'ยังไม่มีข้อมูลสมาชิกในทำเนียบ',
      emptyBody: 'สมาชิกที่เข้าสู่ระบบหรือได้รับการบันทึกจากผู้ดูแลจะปรากฏที่นี่',
      categories: {
        super_admin: 'ผู้ดูแลสูงสุด',
        admin: 'ผู้ดูแลระบบ',
        committee: 'คณะกรรมการหมู่บ้าน',
        pemuda: 'เยาวชนเปอมูดา',
        member: 'สมาชิกทั่วไป',
      },
    },
    notifications: {
      title: 'ศูนย์แจ้งเตือนชุมชน',
      empty: 'ยังไม่มีการแจ้งเตือนใหม่',
      markAllRead: 'ทำเครื่องหมายว่าอ่านแล้วทั้งหมด',
      pushTitle: 'การแจ้งเตือนแบบพุช (Push)',
      pushEnable: 'เปิดรับแจ้งเตือนบนอุปกรณ์',
      pushEnabled: 'เปิดรับการแจ้งเตือนแล้ว',
      pushDenied: 'เบราว์เซอร์ปิดกั้นการแจ้งเตือน',
      pushUnsupported: 'อุปกรณ์นี้ไม่รองรับการแจ้งเตือนแบบพุช',
      unread: 'ยังไม่อ่าน',
    },
    admin: {
      title: 'ศูนย์บริหารจัดการ SAHABAT KALUPAN',
      subtitle: 'จัดการเนื้อหา 3 ภาษา การเงิน ปฏิทิน สมาชิก และบันทึกการตรวจสอบ',
      tabs: {
        overview: 'ภาพรวม',
        announcements: 'ประกาศ',
        finance: 'การเงิน',
        calendar: 'ปฏิทิน',
        history: 'ประวัติศาสตร์',
        members: 'สมาชิก',
        audit: 'บันทึกตรวจสอบ',
        superAdmin: 'ผู้ดูแลสูงสุด',
      },
      addNew: 'เพิ่มรายการใหม่',
      save: 'บันทึกข้อมูล',
      cancel: 'ยกเลิก',
      edit: 'แก้ไข',
      deleteBtn: 'ลบ',
      voidBtn: 'ยกเลิกรายการ',
      confirmDelete: 'ยืนยันการลบรายการนี้อย่างถาวร?',
      confirmVoid: 'ยืนยันการยกเลิกรายการทางการเงินนี้? ประวัติจะถูกเก็บไว้ในระบบตรวจสอบ',
      voidReasonPrompt: 'ระบุเหตุผลการยกเลิก (จำเป็น)',
      thLabel: 'ภาษาไทย (TH)',
      msLabel: 'ภาษามลายูรูมี (MS)',
      jawiLabel: 'ภาษามลายูยาวี (JAWI - ขวาไปซ้าย)',
      uploadImage: 'อัปโหลดรูปภาพ / ใบเสร็จ',
      uploading: 'กำลังอัปโหลด...',
      storageFallbackHint: 'หรือวางลิงก์รูปภาพโดยตรง (หาก Firebase Storage ยังไม่เปิดใช้กฎสาธารณะ)',
      publishImmediately: 'เผยแพร่ทันที',
      pinImportant: 'ปักหมุดประกาศสำคัญ',
      sendPushNote: 'ส่งการแจ้งเตือนเข้าศูนย์แจ้งเตือนชุมชนด้วย',
      superAdminOnly: 'ส่วนควบคุมเฉพาะ Super Admin เท่านั้น',
      grantAdminTitle: 'แต่งตั้งผู้ดูแลระบบ (Admin)',
      adminEmailPlaceholder: 'อีเมล Google ของผู้ดูแล (เช่น name@gmail.com)',
      adminNamePlaceholder: 'ชื่อ-นามสกุลผู้ดูแล',
      grantAdminBtn: 'แต่งตั้ง Admin',
      revokeBtn: 'ถอดถอนสิทธิ์',
      settingsTitle: 'ตั้งค่าหมู่บ้านและเวลาละหมาด',
      seedHistoryBtn: 'บันทึกข้อมูลประวัติศาสตร์ปาตานี 6 ยุคลง Firestore',
      seedHistorySuccess: 'บันทึกชุดข้อมูลประวัติศาสตร์ปาตานีทั้ง 6 ยุคลงฐานข้อมูลเรียบร้อยแล้ว',
      auditEmpty: 'ยังไม่มีบันทึกกิจกรรมผู้ดูแลระบบ',
    },
    common: {
      loading: 'กำลังโหลดข้อมูล...',
      error: 'เกิดข้อผิดพลาด',
      retry: 'ลองใหม่',
      close: 'ปิด',
      thb: 'บาท',
      today: 'วันนี้',
      languageLabel: 'ภาษา',
    },
  },
  ms: {
    brandName: 'SAHABAT KALUPAN',
    welcomeTitle: 'Selamat Datang ke SAHABAT KALUPAN',
    welcomeSubtitle: 'Ruang Persahabatan, Perpaduan, dan Ketelusan Komuniti',
    nav: {
      home: 'Utama',
      prayer: 'Waktu Solat',
      finance: 'Kewangan',
      history: 'Sejarah Patani',
      announcements: 'Pengumuman',
      calendar: 'Kalendar',
      members: 'Ahli Komuniti',
      admin: 'Pentadbiran',
      more: 'Menu Lain',
    },
    auth: {
      signIn: 'Log Masuk',
      signOut: 'Log Keluar',
      adminLoginTitle: 'Log Masuk Ahli & Pentadbir',
      adminLoginDesc: 'Orang awam boleh melayari maklumat komuniti tanpa pendaftaran. Pentadbir perlu log masuk menggunakan akaun Google yang dibenarkan.',
      continueGoogle: 'Teruskan dengan Google',
      publicAccessNote: 'Akses terbuka dan telus untuk seluruh masyarakat kampung',
      superAdminBadge: 'Super Admin',
      adminBadge: 'Pentadbir (Admin)',
      memberBadge: 'Ahli Komuniti',
      signedInAs: 'Log masuk sebagai',
      accessDenied: 'Akses terhad kepada pentadbir yang diberi kuasa sahaja.',
      superAdminSetupHint: 'Akaun Super Admin awal dikonfigurasi secara selamat. Pelantikan Admin tambahan hanya boleh dibuat oleh Super Admin.',
    },
    home: {
      prayerCardTitle: 'Waktu Solat Hari Ini',
      financeCardTitle: 'Ketelusan Kewangan',
      announcementsCardTitle: 'Pengumuman Terkini',
      eventsCardTitle: 'Acara Akan Datang',
      historyCardTitle: 'Sejarah Patani',
      viewAll: 'Lihat Semua',
      viewHistory: 'Lihat Rekod Kewangan',
      exploreTimeline: 'Teroka Garis Masa',
      nextPrayer: 'Solat Seterusnya',
      countdown: 'Baki Masa',
      hijriDate: 'Tarikh Hijriah',
      noAnnouncements: 'Tiada pengumuman diterbitkan buat masa ini',
      noEvents: 'Tiada acara dijadualkan buat masa ini',
    },
    prayer: {
      title: 'Jadual Waktu Solat Kampung',
      subtitle: 'Waktu solat harian 5 waktu dan tarikh Hijriah (Zon Waktu Asia/Bangkok)',
      subuh: 'Subuh (Fajr)',
      syuruk: 'Syuruk',
      zohor: 'Zohor (Dhuhr)',
      asar: 'Asar (Asr)',
      maghrib: 'Maghrib',
      isyak: 'Isyak (Isha)',
      location: 'Lokasi Rujukan',
      method: 'Kaedah Kiraan',
      timezone: 'Zon Waktu',
      refresh: 'Muat Semula',
      errorUnavailable: 'Data waktu solat tidak dapat dicapai buat masa ini. Sila semak sambungan internet anda dan cuba lagi.',
      loading: 'Memuatkan jadual waktu solat...',
      dailyInfoTitle: 'Maklumat Waktu Solat Harian',
      dailyInfoBody: 'Waktu solat diperoleh terus daripada perkhidmatan kiraan astronomi mengikut koordinat kampung.',
    },
    finance: {
      title: 'Kewangan Komuniti Telus',
      subtitle: 'Rekod pendapatan, perbelanjaan, dan resit rasmi Persatuan Pemuda & Kampung Kalupan',
      totalIncome: 'Jumlah Pendapatan',
      totalExpense: 'Jumlah Perbelanjaan',
      balance: 'Baki Semasa',
      monthlySummary: 'Ringkasan Bulanan',
      yearlySummary: 'Ringkasan Tahunan',
      txId: 'Kod Transaksi',
      date: 'Tarikh',
      type: 'Jenis',
      category: 'Kategori',
      description: 'Keterangan',
      amount: 'Jumlah (THB)',
      recordedBy: 'Direkod Oleh',
      receipt: 'Resit',
      viewReceipt: 'Lihat Resit',
      income: 'Pendapatan',
      expense: 'Perbelanjaan',
      searchPlaceholder: 'Cari kod atau keterangan...',
      allCategories: 'Semua Kategori',
      allTypes: 'Semua Jenis',
      showVoided: 'Papar rekod terbatal',
      voidedBadge: 'Dibatalkan (Rekod Audit Kekal)',
      emptyTitle: 'Belum ada transaksi kewangan direkodkan',
      emptyBody: 'Transaksi pendapatan dan perbelanjaan sebenar akan dipaparkan di sini setelah direkod oleh pentadbir.',
      formulaNote: 'Formula Kewangan: Baki Semasa = Jumlah Pendapatan − Jumlah Perbelanjaan',
      categories: {
        donation: 'Sumbangan Umum',
        zakat_infak: 'Zakat & Infak',
        pemuda_fund: 'Tabung Pemuda',
        event_expense: 'Perbelanjaan Program',
        maintenance: 'Penyelenggaraan Kemudahan',
        welfare: 'Kebajikan Komuniti',
        other: 'Lain-lain',
      },
    },
    history: {
      title: 'Garis Masa Sejarah Patani',
      subtitle: 'Rujukan pendidikan dari era Langkasuka hingga Patani masa kini dengan sumber sejarah yang disahkan',
      approxDate: 'Anggaran Zaman',
      explanation: 'Huraian Sejarah',
      keyEvents: 'Peristiwa Penting',
      verifiedFigures: 'Tokoh Dalam Rekod Sejarah',
      historiographyLabel: 'Catatan Bukti Sejarah & Tradisi Lisan',
      sourcesLabel: 'Rujukan & Sumber Ilmiah',
      referenceBadge: 'Kurikulum Rujukan Sahih',
    },
    announcements: {
      title: 'Pengumuman Komuniti',
      subtitle: 'Berita kampung, aktiviti Pemuda, mesyuarat, dan makluman kecemasan secara langsung',
      pinnedBadge: 'Pengumuman Penting',
      allCategories: 'Semua Kategori',
      emptyTitle: 'Tiada pengumuman diterbitkan',
      emptyBody: 'Pengumuman baharu yang diterbitkan oleh pentadbir akan muncul di sini serta-merta.',
      byAuthor: 'Oleh',
      categories: {
        general: 'Berita Umum',
        community: 'Aktiviti Komuniti',
        meetings: 'Mesyuarat',
        religious: 'Aktiviti Keagamaan',
        emergency: 'Berita Kecemasan',
        pemuda: 'Aktiviti Pemuda',
      },
    },
    calendar: {
      title: 'Kalendar Komuniti',
      subtitle: 'Jadual bersama mesyuarat Pemuda, gotong-royong, dan aktiviti masyarakat',
      monthly: 'Bulanan',
      weekly: 'Mingguan',
      daily: 'Harian',
      upcoming: 'Akan Datang',
      location: 'Lokasi',
      time: 'Masa',
      createdBy: 'Dicipta Oleh',
      emptyTitle: 'Tiada acara dalam paparan ini',
      emptyBody: 'Semua acara disegerakkan secara langsung untuk seluruh ahli komuniti.',
      categories: {
        pemuda_meeting: 'Mesyuarat Pemuda',
        village_meeting: 'Mesyuarat Kampung',
        religious: 'Aktiviti Keagamaan',
        volunteer: 'Sukarelawan / Gotong-royong',
        community_project: 'Projek Komuniti',
        special: 'Acara Khas',
      },
    },
    members: {
      title: 'Direktori Ahli Komuniti',
      subtitle: 'Barisan jawatankuasa, Pemuda, dan warga komuniti Kalupan',
      allCategories: 'Semua Kategori',
      responsibilities: 'Tanggungjawab Komuniti',
      contactConsent: 'Hubungan Awam (Dengan Keizinan)',
      contactPrivate: 'Maklumat hubungan dilindungi privasi',
      editMyProfile: 'Sunting Profil Saya',
      emptyTitle: 'Tiada ahli dalam direktori lagi',
      emptyBody: 'Ahli yang mendaftar atau ditambah oleh pentadbir akan dipaparkan di sini.',
      categories: {
        super_admin: 'Super Admin',
        admin: 'Pentadbir',
        committee: 'Ahli Jawatankuasa',
        pemuda: 'Ahli Pemuda',
        member: 'Ahli Biasa',
      },
    },
    notifications: {
      title: 'Pusat Pemberitahuan',
      empty: 'Tiada pemberitahuan baharu',
      markAllRead: 'Tandakan semua dibaca',
      pushTitle: 'Pemberitahuan Tolak (Push)',
      pushEnable: 'Aktifkan Pemberitahuan Peranti',
      pushEnabled: 'Pemberitahuan Peranti Aktif',
      pushDenied: 'Kebenaran pemberitahuan disekat pelayar',
      pushUnsupported: 'Pelayar tidak menyokong pemberitahuan tolak',
      unread: 'Belum dibaca',
    },
    admin: {
      title: 'Panel Pentadbiran SAHABAT KALUPAN',
      subtitle: 'Urus kandungan 3 bahasa, kewangan, kalendar, ahli, dan log audit',
      tabs: {
        overview: 'Ringkasan',
        announcements: 'Pengumuman',
        finance: 'Kewangan',
        calendar: 'Kalendar',
        history: 'Sejarah',
        members: 'Ahli',
        audit: 'Log Audit',
        superAdmin: 'Super Admin',
      },
      addNew: 'Tambah Baharu',
      save: 'Simpan',
      cancel: 'Batal',
      edit: 'Sunting',
      deleteBtn: 'Padam',
      voidBtn: 'Batalkan Rekod',
      confirmDelete: 'Adakah anda pasti mahu memadam rekod ini?',
      confirmVoid: 'Batalkan transaksi kewangan ini? Rekod akan dikekalkan dalam sejarah dan log audit.',
      voidReasonPrompt: 'Nyatakan sebab pembatalan (wajib)',
      thLabel: 'Bahasa Thai (TH)',
      msLabel: 'Bahasa Melayu Rumi (MS)',
      jawiLabel: 'Bahasa Melayu Jawi (JAWI - RTL)',
      uploadImage: 'Muat Naik Gambar / Resit',
      uploading: 'Sedang memuat naik...',
      storageFallbackHint: 'Atau masukkan URL gambar secara terus',
      publishImmediately: 'Terbitkan serta-merta',
      pinImportant: 'Sematkan sebagai pengumuman penting',
      sendPushNote: 'Hantar notifikasi ke pusat pemberitahuan',
      superAdminOnly: 'Kawalan eksklusif Super Admin sahaja',
      grantAdminTitle: 'Lantik Pentadbir Baharu (Admin)',
      adminEmailPlaceholder: 'E-mel Google pentadbir (cth. nama@gmail.com)',
      adminNamePlaceholder: 'Nama penuh pentadbir',
      grantAdminBtn: 'Lantik Admin',
      revokeBtn: 'Tarik Balik Kuasa',
      settingsTitle: 'Tetapan Kampung & Waktu Solat',
      seedHistoryBtn: 'Muatkan 6 Era Sejarah Patani ke Firestore',
      seedHistorySuccess: 'Semua 6 era sejarah Patani berjaya disimpan ke Firestore.',
      auditEmpty: 'Belum ada rekod aktiviti pentadbir.',
    },
    common: {
      loading: 'Sedang memuatkan...',
      error: 'Ralat berlaku',
      retry: 'Cuba Lagi',
      close: 'Tutup',
      thb: 'THB',
      today: 'Hari Ini',
      languageLabel: 'Bahasa',
    },
  },
  jawi: {
    brandName: 'صحابت کلوڤن · SAHABAT KALUPAN',
    welcomeTitle: 'سلامت داتڠ ک SAHABAT KALUPAN',
    welcomeSubtitle: 'رواڠ ڤرصحابتن، ڤرڤادوان، دان کتلوسن کومونيتي',
    nav: {
      home: 'اوتام',
      prayer: 'وقتو صلاة',
      finance: 'کواڠن',
      history: 'سجاره ڤطاني',
      announcements: 'ڤڠومومن',
      calendar: 'کليندر',
      members: 'اهلي کومونيتي',
      admin: 'ڤنتدبيرن',
      more: 'مينو لاءين',
    },
    auth: {
      signIn: 'لوݢ ماسوق',
      signOut: 'لوݢ کلوار',
      adminLoginTitle: 'لوݢ ماسوق اهلي دان ڤنتدبير',
      adminLoginDesc: 'اورڠ عوام بوليه ملايري معلومت کومونيتي تنڤا ڤندفترن. ڤنتدبير ڤرلو لوݢ ماسوق مڠݢوناکن اکاءون Google يڠ دبنرکن.',
      continueGoogle: 'تروسکن دڠن Google',
      publicAccessNote: 'اکسيس تربوک دان تلوس اونتوق سلوروه مشاركت کامڤوڠ',
      superAdminBadge: 'سوڤر ادمين',
      adminBadge: 'ڤنتدبير',
      memberBadge: 'اهلي کومونيتي',
      signedInAs: 'لوݢ ماسوق سباݢاي',
      accessDenied: 'اکسيس ترحد کڤد ڤنتدبير يڠ دبري کواس سهاج.',
      superAdminSetupHint: 'اکاءون سوڤر ادمين اول دکونفيݢوراسي سچارا سلامت. ڤلنتيكن ادمين تمبهن هاڽ بوليه دبوات اوليه سوڤر ادمين.',
    },
    home: {
      prayerCardTitle: 'وقتو صلاة هاري اين',
      financeCardTitle: 'کتلوسن کواڠن',
      announcementsCardTitle: 'ڤڠومومن ترکيني',
      eventsCardTitle: 'اچارا اکن داتڠ',
      historyCardTitle: 'سجاره ڤطاني',
      viewAll: 'ليهت سموا',
      viewHistory: 'ليهت ريکود کواڠن',
      exploreTimeline: 'تروک ݢاريس ماس',
      nextPrayer: 'صلاة ستروسڽ',
      countdown: 'باقي ماس',
      hijriDate: 'تاريخ هجرية',
      noAnnouncements: 'تياد ڤڠومومن دتربيتکن بوات ماس اين',
      noEvents: 'تياد اچارا دجدوالکن بوات ماس اين',
    },
    prayer: {
      title: 'جدوال وقتو صلاة کامڤوڠ',
      subtitle: 'وقتو صلاة هارين ٥ وقتو دان تاريخ هجرية (زون وقتو اسيا/بڠکوک)',
      subuh: 'صبح',
      syuruk: 'شروق',
      zohor: 'ظهر',
      asar: 'عصر',
      maghrib: 'مغرب',
      isyak: 'عشاء',
      location: 'لوکاسي روجوعن',
      method: 'قاعده کيراان',
      timezone: 'زون وقتو',
      refresh: 'موات سمولا',
      errorUnavailable: 'داتا وقتو صلاة تيدق داڤت دچاڤاي بوات ماس اين. سيلا سيمق سمبوڠن اينترنيت اندا.',
      loading: 'ممواتکن جدوال وقتو صلاة...',
      dailyInfoTitle: 'معلومت وقتو صلاة هارين',
      dailyInfoBody: 'وقتو صلاة دأوليه تروس درڤد ڤرخدمتن کيراان استرونومي مڠيکوت کأوردينت کامڤوڠ.',
    },
    finance: {
      title: 'کواڠن کومونيتي تلوس',
      subtitle: 'ريکود ڤندڤتن، ڤربلنجاءن، دان ريسيت رسمي ڤرساتوان ڤمودا کلوڤن',
      totalIncome: 'جومله ڤندڤتن',
      totalExpense: 'جومله ڤربلنجاءن',
      balance: 'باقي سماس',
      monthlySummary: 'ريڠکسن بولنن',
      yearlySummary: 'ريڠکسن تاهونن',
      txId: 'کود ترنسکسي',
      date: 'تاريخ',
      type: 'جنيس',
      category: 'کاتݢوري',
      description: 'کترڠن',
      amount: 'جومله (THB)',
      recordedBy: 'دريکود اوليه',
      receipt: 'ريسيت',
      viewReceipt: 'ليهت ريسيت',
      income: 'ڤندڤتن',
      expense: 'ڤربلنجاءن',
      searchPlaceholder: 'چاري کود اتاو کترڠن...',
      allCategories: 'سموا کاتݢوري',
      allTypes: 'سموا جنيس',
      showVoided: 'ڤاڤر ريکود تربطل',
      voidedBadge: 'دبطلکن (ريکود اءوديت ککل)',
      emptyTitle: 'بلوم اد ترنسکسي کواڠن دريکودکن',
      emptyBody: 'ترنسکسي ڤندڤتن دان ڤربلنجاءن سبنر اکن دڤاڤرکن دسيني ستله دريکود اوليه ڤنتدبير.',
      formulaNote: 'فورمولا کواڠن: باقي سماس = جومله ڤندڤتن − جومله ڤربلنجاءن',
      categories: {
        donation: 'سومبڠن عموم',
        zakat_infak: 'زكاة دان انفاق',
        pemuda_fund: 'تابوڠ ڤمودا',
        event_expense: 'ڤربلنجاءن ڤروݢرم',
        maintenance: 'ڤڽلڠݢاراءن کمودهن',
        welfare: 'کباجيکن کومونيتي',
        other: 'لاءين-لاءين',
      },
    },
    history: {
      title: 'ݢاريس ماس سجاره ڤطاني',
      subtitle: 'روجوعن ڤنديديقن دري ايرا لڠکاسوک هيڠݢ ڤطاني ماس کيني دڠن سومبر سجاره يڠ صح',
      approxDate: 'اڠݢرن زمان',
      explanation: 'هوراين سجاره',
      keyEvents: 'ڤريستيوا ڤنتيڠ',
      verifiedFigures: 'توكوه دالم ريکود سجاره',
      historiographyLabel: 'چاتتن بوقتي سجاره دان تراديسي ليسن',
      sourcesLabel: 'روجوعن دان سومبر علميه',
      referenceBadge: 'کوريكولوم روجوعن صحيح',
    },
    announcements: {
      title: 'ڤڠومومن کومونيتي',
      subtitle: 'بريتا کامڤوڠ، اکتيۏيتي ڤمودا، مشوارت، دان معلومن کچمسن سچارا لڠسوڠ',
      pinnedBadge: 'ڤڠومومن ڤنتيڠ',
      allCategories: 'سموا کاتݢوري',
      emptyTitle: 'تياد ڤڠومومن دتربيتکن',
      emptyBody: 'ڤڠومومن بهارو يڠ دتربيتکن اوليه ڤنتدبير اکن مونچول دسيني سرتا-مرتا.',
      byAuthor: 'اوليه',
      categories: {
        general: 'بريتا عموم',
        community: 'اکتيۏيتي کومونيتي',
        meetings: 'مشوارت',
        religious: 'اکتيۏيتي کأݢاماءن',
        emergency: 'بريتا کچمسن',
        pemuda: 'اکتيۏيتي ڤمودا',
      },
    },
    calendar: {
      title: 'کليندر کومونيتي',
      subtitle: 'جدوال برسام مشوارت ڤمودا، ݢوتوڠ-رويوڠ، دان اکتيۏيتي مشاركت',
      monthly: 'بولنن',
      weekly: 'ميڠݢوان',
      daily: 'هارين',
      upcoming: 'اکن داتڠ',
      location: 'لوکاسي',
      time: 'ماس',
      createdBy: 'دچيڤتا اوليه',
      emptyTitle: 'تياد اچارا دالم ڤاڤرن اين',
      emptyBody: 'سموا اچارا دسݢراکن سچارا لڠسوڠ اونتوق سلوروه اهلي کومونيتي.',
      categories: {
        pemuda_meeting: 'مشوارت ڤمودا',
        village_meeting: 'مشوارت کامڤوڠ',
        religious: 'اکتيۏيتي کأݢاماءن',
        volunteer: 'سوکاريلاون / ݢوتوڠ-رويوڠ',
        community_project: 'ڤروجيک کومونيتي',
        special: 'اچارا خاص',
      },
    },
    members: {
      title: 'ديريکتوري اهلي کومونيتي',
      subtitle: 'باريسن جاوتنکواس، ڤمودا، دان ورݢ کومونيتي کلوڤن',
      allCategories: 'سموا کاتݢوري',
      responsibilities: 'تڠݢوڠجواب کومونيتي',
      contactConsent: 'هوبوڠن عوام (دڠن کإيذينن)',
      contactPrivate: 'معلومت هوبوڠن دليندوڠي ڤريۏاسي',
      editMyProfile: 'سونتيڠ ڤروفيل ساي',
      emptyTitle: 'تياد اهلي دالم ديريکتوري لاݢي',
      emptyBody: 'اهلي يڠ مندفتر اتاو دتمبه اوليه ڤنتدبير اکن دڤاڤرکن دسيني.',
      categories: {
        super_admin: 'سوڤر ادمين',
        admin: 'ڤنتدبير',
        committee: 'اهلي جاوتنکواس',
        pemuda: 'اهلي ڤمودا',
        member: 'اهلي بياسا',
      },
    },
    notifications: {
      title: 'ڤوست ڤمبريتاهوان',
      empty: 'تياد ڤمبريتاهوان بهارو',
      markAllRead: 'تنداکن سموا دباچ',
      pushTitle: 'ڤمبريتاهوان تولق',
      pushEnable: 'اکتيفکن ڤمبريتاهوان ڤرانتي',
      pushEnabled: 'ڤمبريتاهوان ڤرانتي اکتيف',
      pushDenied: 'کبنرن ڤمبريتاهوان دسکت ڤلاير',
      pushUnsupported: 'ڤلاير تيدق مڽوکوڠ ڤمبريتاهوان تولق',
      unread: 'بلوم دباچ',
    },
    admin: {
      title: 'ڤانيل ڤنتدبيرن SAHABAT KALUPAN',
      subtitle: 'اوروس کندوڠن ٣ بهاس، کواڠن، کليندر، اهلي، دان لوݢ اءوديت',
      tabs: {
        overview: 'ريڠکسن',
        announcements: 'ڤڠومومن',
        finance: 'کواڠن',
        calendar: 'کليندر',
        history: 'سجاره',
        members: 'اهلي',
        audit: 'لوݢ اءوديت',
        superAdmin: 'سوڤر ادمين',
      },
      addNew: 'تمبه بهارو',
      save: 'سيمڤن',
      cancel: 'بطل',
      edit: 'سونتيڠ',
      deleteBtn: 'ڤادم',
      voidBtn: 'بطلکن ريکود',
      confirmDelete: 'اداکه اندا ڤستي ماهو ممادم ريکود اين؟',
      confirmVoid: 'بطلکن ترنسکسي کواڠن اين؟ ريکود اکن دککلکن دالم سجاره دان لوݢ اءوديت.',
      voidReasonPrompt: 'ڽاتاکن سبب ڤمبطلن (واجب)',
      thLabel: 'بهاس تاي (TH)',
      msLabel: 'بهاس ملايو رومي (MS)',
      jawiLabel: 'بهاس ملايو جاوي (JAWI - RTL)',
      uploadImage: 'موات ناءيق ݢمبر / ريسيت',
      uploading: 'سدڠ مموات ناءيق...',
      storageFallbackHint: 'اتاو ماسوقکن URL ݢمبر سچارا تروس',
      publishImmediately: 'تربيتکن سرتا-مرتا',
      pinImportant: 'سمتکن سباݢاي ڤڠومومن ڤنتيڠ',
      sendPushNote: 'هنتر نوتيفيكاسي ک ڤوست ڤمبريتاهوان',
      superAdminOnly: 'کاولن ايکسکلوسيف سوڤر ادمين سهاج',
      grantAdminTitle: 'لنتيق ڤنتدبير بهارو',
      adminEmailPlaceholder: 'ايميل Google ڤنتدبير',
      adminNamePlaceholder: 'نام ڤنوه ڤنتدبير',
      grantAdminBtn: 'لنتيق ادمين',
      revokeBtn: 'تاريق باليق کواس',
      settingsTitle: 'تتڤن کامڤوڠ دان وقتو صلاة',
      seedHistoryBtn: 'مواتکن ٦ ايرا سجاره ڤطاني ک Firestore',
      seedHistorySuccess: 'سموا ٦ ايرا سجاره ڤطاني برجاي دسيمڤن ک Firestore.',
      auditEmpty: 'بلوم اد ريکود اکتيۏيتي ڤنتدبير.',
    },
    common: {
      loading: 'سدڠ ممواتکن...',
      error: 'رالت برلاکو',
      retry: 'چوبا لاݢي',
      close: 'توتوڤ',
      thb: 'THB',
      today: 'هاري اين',
      languageLabel: 'بهاس',
    },
  },
};
