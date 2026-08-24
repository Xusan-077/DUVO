# SAYT TOPSHIRILGANDAN KEYINGI SUPPORT SIYOSATI

Ushbu hujjat loyiha yakuniy topshirilgandan (deploy qilingandan) keyin ko'rsatiladigan texnik yordam (support) shartlarini belgilaydi. Bu shartnomaning 3.1-bandidagi "bepul texnik yordam" xizmatini batafsil tushuntiradi.

---

## 1. BEPUL BUG-FIX DAVRI

**Muddat:** Sayt yakuniy topshirilgan (deploy qilingan) kundan boshlab **____ kun / ____ oy** davomida.

**Bu davrda nima bepul tuzatiladi:**

- Sayt topshirilishidan oldin mavjud bo'lmagan, lekin ishlatish jarayonida aniqlangan xatoliklar (bug'lar)
- Ijrochi tomonidan yozilgan kodning noto'g'ri ishlashi natijasida yuzaga kelgan muammolar
- Brauzer yoki qurilmalarda (mobil, planshet, desktop) noto'g'ri ko'rinish, agar bu dastlab kelishilgan qurilmalar ro'yxatiga kirsa

**Bepul davr tugagandan keyin:**

- Yangi aniqlangan bug'lar ham, agar ular ijrochining kodidagi xatolik bo'lsa, kelishilgan soatlik narxda tuzatiladi
- Yoki alohida oylik support shartnomasi (agar kerak bo'lsa) tuziladi

> **Muhim:** Bepul bug-fix davri faqat **kodning o'zidagi xatoliklarga** taalluqli. Hosting, domen, uchinchi tomon xizmatlari (masalan, to'lov tizimi, email xizmati) tomonidan yuzaga kelgan muammolar bu davrga kirmaydi.

---

## 2. "BUG" VA "YANGI FEATURE" O'RTASIDAGI FARQ

Ko'p mijozlar bug bilan yangi funksiyani chalkashtirib yuboradi. Quyida aniq farq va misollar keltirilgan:

### 🔴 Bug (xatolik) — bepul tuzatiladi

Bug — bu shartnomada/texnik topshiriqda kelishilgan funksiya **kutilganidek ishlamasligi**.

**Misollar:**
- "Bog'lanish" formasini to'ldirib yuborsam, email kelmayapti (lekin bu funksiya ishlashi kerak edi)
- Mobil telefonda menyu tugmasi bosilmayapti
- Mahsulot narxi noto'g'ri hisoblanmoqda (masalan, chegirma qo'shilganda summa xato chiqadi)
- Sahifa ba'zi brauzerlarda (Chrome/Safari) buzilib ko'rinmoqda
- Saytga kirishda xatolik (error 500, oq ekran va h.k.) chiqmoqda
- Rasm yuklanmayapti, lekin u to'g'ri formatda va o'lchamda joylashtirilgan edi

### 🟢 Yangi feature (yangi funksiya) — qo'shimcha to'lov asosida

Yangi feature — bu **boshidan kelishilmagan**, saytga qo'shimcha imkoniyat qo'shishni talab qiladigan so'rov.

**Misollar:**
- "Bog'lanish" formasiga endi fayl yuklash imkoniyatini qo'shish
- Yangi til qo'shish (masalan, saytga ingliz tili versiyasini qo'shish)
- Yangi sahifa yaratish (masalan, "Blog" bo'limini qo'shish)
- To'lov tizimini integratsiya qilish, agar bu dastlab kelishuvda bo'lmagan bo'lsa
- Dizaynni butunlay o'zgartirish yoki yangi rang sxemasiga o'tish
- Admin panelga yangi boshqaruv funksiyasini qo'shish

> **Qisqacha qoida:** Agar savol "bu **ishlashi kerak edi**, lekin ishlamayapti" bo'lsa — bu bug. Agar savol "buni **qo'shsak bo'ladimi**?" bo'lsa — bu yangi feature.

Chalkash holatlarda (masalan, talqin turlicha bo'lishi mumkin bo'lgan holatlar) ijrochi va mijoz birgalikda ko'rib chiqib, yozma ravishda kelishib oladi.

---

## 3. SUPPORT SO'ROVLARIGA JAVOB BERISH SLA JADVALI

Barcha support so'rovlari kelishilgan kanal orqali (email / messenger / ticket tizimi: _____________) yuboriladi. Har bir so'rov muhimlik darajasiga (priority) qarab quyidagi muddatlarda ko'rib chiqiladi:

| Daraja | Ta'rif | Misollar | Birinchi javob vaqti | Hal qilish muddati |
|---|---|---|---|---|
| 🔴 **Critical** | Sayt ishlamay qoladi yoki asosiy funksiya butunlay to'xtaydi | Sayt ochilmayapti, to'lov o'tmayapti, ma'lumotlar bazasi ishlamayapti | **2-4 soat ichida** | **24 soat ichida** |
| 🟠 **Normal** | Asosiy funksiya qisman ishlamayapti, lekin sayt umuman ishlayapti | Forma xato yuboradi, bitta sahifa noto'g'ri ko'rinadi, filtr ishlamayapti | **1 ish kuni ichida** | **3 ish kuni ichida** |
| 🟢 **Low** | Kichik, kritik bo'lmagan muammolar | Matn xatosi, kichik dizayn nomutanosibligi, rang/shrift muammosi | **2 ish kuni ichida** | **5-7 ish kuni ichida** |

**Izohlar:**
- "Javob vaqti" — bu so'rov ko'rib chiqilgani va tasdiqlangani haqida birinchi xabar berish muddati (muammo hali hal qilinmagan bo'lishi mumkin).
- "Hal qilish muddati" — muammo to'liq tuzatilib, mijozga tasdiqlash uchun taqdim etiladigan muddat.
- SLA muddatlari ish kunlari (dushanba-juma, bayram kunlaridan tashqari) hisobida beriladi, agar boshqacha kelishilmagan bo'lsa.
- Ish vaqti: _____________ (masalan, 09:00–18:00, Toshkent vaqti)
- Agar muammo murakkab bo'lib, ko'rsatilgan muddatda hal qilib bo'lmasa, mijozga sabab va yangi taxminiy muddat haqida xabar beriladi.

---

## 4. SUPPORT SO'ROVINI YUBORISH TARTIBI

Tezroq va aniq yordam olish uchun so'rov yuborishda quyidagilarni ko'rsating:

1. Muammoning qisqacha tavsifi
2. Qaysi sahifada/bo'limda yuz bergani (link bilan)
3. Skrinshot yoki video (agar mumkin bo'lsa)
4. Qaysi qurilma va brauzerda kuzatilgani (masalan, iPhone, Safari)
5. Muammo qachondan beri kuzatilayotgani

> To'liq ma'lumot bilan yuborilgan so'rovlar tezroq ko'rib chiqiladi.
