# LOYIHA TOPSHIRISH PAKETI — HANDOVER CHECKLIST

Ushbu hujjat loyiha yakuniy topshirilganda (deploy qilingandan va mijoz tasdiqlagandan keyin) mijozga qanday hujjat va materiallar berilishi kerakligini belgilaydi. Maqsad — loyiha tugagach mijoz saytni/tizimni **ijrochisiz ham tushuna oladigan va boshqara oladigan** darajada to'liq paket olishini ta'minlash.

> **Qoida:** Yakuniy to'lov qabul qilingandan so'ng ushbu checklistdagi barcha bandlar bajarilmagunча loyiha "yopiq" deb hisoblanmaydi.

---

## 1. README (TEXNIK HUJJAT)

- [ ] Loyiha nima ekanligi, texnologiyalar (stack) ro'yxati va papka strukturasi qisqacha tavsifi
- [ ] Lokal muhitda ishga tushirish (`install` va `run` buyruqlari) qadamlari
- [ ] Muhim fayllar/papkalar qayerda joylashgani (masalan, kontent qayerdan tahrirlanadi)

README — bu loyihaning "texnik pasporti": kelajakda boshqa dasturchi (yoki mijozning o'zi) loyihani ochganda birinchi o'qiydigan hujjat. U hech qanday og'zaki tushuntirishsiz ham loyihani tushunish imkonini berishi kerak.

---

## 2. DEPLOY (O'RNATISH) YO'RIQNOMASI

- [ ] Saytni serverga/hostingga qayta joylashtirish (deploy) bosqichlari, qadam-baqadam
- [ ] Muhit o'zgaruvchilari (`.env`) ro'yxati — har birining vazifasi tushuntirilgan holda
- [ ] Backup va rollback (avvalgi versiyaga qaytish) tartibi

Bu hujjat mijoz kelajakda boshqa ijrochi bilan ishlasa ham, sayt qanday "jonli" qilinganini tushunib, xatosiz qayta deploy qila olishi uchun kerak. Bu yerda maxfiy qiymatlarning o'zi emas, balki **ularni qayerdan olish va qayerga qo'yish kerakligi** tavsiflanadi.

---

## 3. CREDENTIALS RO'YXATI (KIM EGASI EKANLIGI BILAN)

| Xizmat | Login / Username | Parol qayerda saqlanadi | Kimga tegishli (Owner) | Izoh |
|---|---|---|---|---|
| Domen registrator | | | | |
| Hosting / Server | | | | |
| Admin panel | | | | |
| Ma'lumotlar bazasi | | | | |
| Email / SMTP xizmati | | | | |
| To'lov tizimi (agar bo'lsa) | | | | |
| Analytics (Google Analytics va h.k.) | | | | |
| Repozitoriy (GitHub/GitLab) | | | | |
| Uchinchi tomon API kalitlari | | | | |

- [ ] Har bir xizmat uchun akkaunt **mijoz nomiga** (yoki mijoz nazorat qiladigan email/tashkilotga) qayta ro'yxatdan o'tkazilgan yoki egalik huquqi o'tkazilgan
- [ ] Parollar mijozga xavfsiz kanal orqali uzatilgan (parol menejeri havolasi yoki shifrlangan fayl — oddiy chatga ochiq matnda yozilmaydi)
- [ ] Topshirishdan keyin ijrochining shaxsiy/vaqtinchalik kirish huquqlari (agar kerak bo'lmasa) bekor qilingan

Bu ro'yxat — eng ko'p unutiladigan, lekin eng muhim qism: mijoz kimningdir shaxsiy akkauntiga "qaram" bo'lib qolmasligi kerak. "Kimga tegishli" ustuni bitta narsani aniq ko'rsatishi kerak — akkauntning **yuridik egasi** kim (mijoz, ijrochi vaqtincha boshqarayapti, yoki uchinchi tomon).

---

## 4. ADMIN PANEL VIDEO WALKTHROUGH — SCRIPT

- [ ] Ekran yozuvi (Loom yoki shunga o'xshash) tayyorlangan va mijozga havola sifatida yuborilgan

**Video uchun script skeleti (5-10 daqiqa):**

1. **Kirish (30 sek):** Video nima haqida, admin panelga qanday kirish (link + login) ko'rsatiladi
2. **Umumiy tuzilma (1 daq):** Panelning asosiy bo'limlari (menyu) bir-bir sanab o'tiladi — nima uchun har biri kerak
3. **Kontent boshqaruvi (2-3 daq):** Eng ko'p ishlatiladigan amal — masalan, yangi post/mahsulot qo'shish, tahrirlash, o'chirish — real vaqtda ko'rsatiladi
4. **Foydalanuvchi/buyurtma boshqaruvi (1-2 daq, agar bo'lsa):** Kelib tushgan so'rovlar, foydalanuvchilar ro'yxati qayerdan ko'riladi
5. **Sozlamalar (1 daq):** Sayt sozlamalari (kontakt ma'lumotlari, SEO matnlari va h.k.) qayerdan o'zgartiriladi
6. **Yakun (30 sek):** Muammo yuzaga kelsa nima qilish kerakligi — [Support siyosati](Support-Siyosati.md) hujjatiga havola va murojaat kanali eslatiladi

Video — matnli qo'llanmadan farqli o'laroq, mijozning texnik bo'lmagan xodimlari uchun ham tushunarli bo'ladi. Skript oldindan tayyorlanishi kerak, chunki tayyorlanmagan video ko'pincha chalkash va uzun bo'lib chiqadi.

---

## 5. YURIDIK VA MOLIYAVIY HUJJATLAR

- [ ] Yakuniy topshirish akti (ikkala tomon imzolagan, loyiha qabul qilinganini tasdiqlovchi hujjat)
- [ ] Yakuniy invoys/hisob-faktura va to'lov tasdiqi
- [ ] Shartnomaning imzolangan yakuniy nusxasi ([Freelance-Shartnoma-Shabloni.md](Freelance-Shartnoma-Shabloni.md) asosida)

Bu hujjatlar loyiha rasman tugaganini tasdiqlaydi va kelajakda "bu ish qilib berilganmi yoki yo'qmi" degan bahsning oldini oladi — ayniqsa bepul support davri qachon boshlanganini hisoblash uchun ham asos bo'ladi.

---

## 6. QO'SHIMCHA HUJJATLAR

- [ ] [Support siyosati](Support-Siyosati.md) — topshirilgandan keyingi bepul bug-fix davri va SLA shartlari
- [ ] [Muloqot protokoli](Muloqot-Protokoli.md) yoki oddiy kontakt ro'yxati — kelajakda savol tug'ilsa kimga murojaat qilish
- [ ] Kelajakdagi rivojlanish bo'yicha tavsiyalar (ixtiyoriy) — masalan, "keyingi bosqichda quyidagilarni qo'shish tavsiya etiladi" ro'yxati

Bu bandlar majburiy emas, lekin mijozga professional taassurot qoldiradi va kelajakda takroriy loyihalar (upsell) uchun tabiiy asos yaratadi.

---

## 7. YAKUNIY TOPSHIRISH TARTIBI

1. Yuqoridagi barcha hujjatlar bitta papka yoki havola (Google Drive, Notion va h.k.) ichida to'planadi
2. Paket mijozga rasmiy kanal orqali yuboriladi ([Muloqot-Protokoli.md](Muloqot-Protokoli.md)dagi rasmiy kanal orqali)
3. Mijoz paketni ko'rib chiqib, yakuniy topshirish aktini imzolaydi/tasdiqlaydi
4. Tasdiqdan so'ng bepul support davri hisobi boshlanadi

> **Muhim:** Video va credentials ro'yxati kabi maxfiy/og'ir materiallar umumiy chatga emas, balki alohida, kirish huquqi cheklangan papkaga joylashtirilishi tavsiya etiladi.
