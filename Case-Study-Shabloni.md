# PORTFOLIO CASE STUDY YOZISH SHABLONI

Ushbu shablon portfolio loyihalari uchun case study yozishda ishlatiladi. Struktura uch qismdan iborat: **Challenge → Solution → Result**. Har bir bo'lim ostidagi savollarga javob berish orqali matn tayyorlanadi — savollarning o'zi case study'ga kiritilmaydi, ular faqat yo'naltiruvchi.

---

## 1. CHALLENGE (Muammo)

Mijoz nima bilan kelgani va nega bu muammo muhim bo'lgani tasvirlanadi.

**Yo'naltiruvchi savollar:**
1. Mijoz qanday muammo bilan keldi va bu muammo biznesiga qanday ta'sir qilardi (yo'qotilgan vaqt, pul, imkoniyat)?
2. Oldingi yechim (agar mavjud bo'lsa — masalan qo'lda jarayon, eskirgan tizim, boshqa tool) nima edi va nega yetarli emas edi?
3. Qanday texnik yoki biznes cheklovlar mavjud edi (byudjet, muddat, mavjud tizimlar bilan integratsiya, jamoa hajmi)?

---

## 2. SOLUTION (Yechim)

Qanday yondashuv tanlangani va nega aynan shu yo'l tanlangani tushuntiriladi — kod darajasidagi detallar emas, qaror va sabab muhim.

**Yo'naltiruvchi savollar:**
1. Qanday texnik yechim/arxitektura tanlandi va nega aynan shu (muqobil variantlarga nisbatan)?
2. Loyihaning eng murakkab yoki eng muhim qismi nima edi va u qanday hal qilindi?
3. Yechim mijozning real ishchi jarayoniga (workflow) qanday moslashtirildi — masalan, admin panel, avtomatlashtirish, kodsiz boshqarish imkoniyati?

---

## 3. RESULT (Natija)

Loyihadan keyin nima o'zgargani — o'lchanadigan va sifat jihatidan.

**Yo'naltiruvchi savollar:**
1. Qaysi metrika yaxshilandi — vaqt, konversiya, xato soni, xarajat, yuklanish tezligi?
2. Natija sifat jihatidan qanday — mijoz jamoasi ishi qanchalik osonlashdi, mijoz fikri qanday bo'ldi?
3. Loyihadan keyin nima o'zgardi — yangi imkoniyat ochildimi, keyingi bosqich (2-faza) rejalashtirilganmi?

---

## YOZISH BO'YICHA QISQA MASLAHATLAR

- Har doim **aniq raqam** ishlatishga harakat qiling ("tezroq" emas, "2.5 baravar tezroq").
- Bir sentensiya = bitta fikr. Texnik jargondan iloji boricha qoching yoki qisqa izoh bering.
- "Oldin / Keyin" solishtiruvi Result bo'limini kuchli qiladi.
- Real metrika bo'lmasa, mijozdan taxminiy raqam so'rang (masalan, "buyurtma bergunga qancha vaqt ketardi, hozir qancha?") — o'ylab topilgan raqam yozmang.

---
---

# NAMUNA: DIESEL PARTS — CASE STUDY

*(Yuqoridagi shablon asosida yozilgan. Quyidagi ko'rsatkichlar namuna sifatida keltirilgan — haqiqiy loyiha uchun mijozdan olingan real raqamlar bilan almashtirilishi kerak.)*

**Kategoriya:** Onlayn-savdo
**Stack:** Next.js, NestJS, Stripe, PostgreSQL

## Challenge

Diesel Parts — dizel dvigatel qismlari sotuvchisi — minglab SKU va moslik (compatibility) ma'lumotlarini o'z ichiga olgan katalogni boshqarish uchun kurashardi. Mahsulotlar Excel jadvallarida saqlanardi, narx yoki ombor qoldig'i o'zgarsa, buni qo'lda saytga ko'chirish kerak edi — bu esa kunlab kechikish va xatoliklarga olib kelardi. Xaridorlar ko'pincha kerakli qismni topa olmay, telefon orqali so'rashga majbur bo'lardi, bu esa sotuv jamoasini oddiy so'rovlar bilan band qilib qo'ygandi. Loyihaning asosiy cheklovi — mavjud ombor tizimi bilan real vaqtda sinxronlashuvni ta'minlash va buni sotuv jamoasi uchun texnik bilim talab qilmaydigan qilib qurish edi.

## Solution

Biz katalog, to'lov va admin boshqaruvini uchta bog'liq qismga ajratdik. Frontend qidiruv va filtrlashga optimallashtirilgan holda Next.js'da qurildi — xaridor qism raqami, model yoki toifasi bo'yicha soniyalar ichida qidira oladi. Backend (NestJS) ombor tizimi bilan integratsiya qilinib, qoldiqlar real vaqtda saytga uzatiladi — shu bilan "mavjud emas" mahsulotni sotib olishning oldi olindi. To'lov uchun Stripe tanlandi, chunki u kartani saqlash, qaytarish va bir martalik hamda takroriy to'lovlarni bitta integratsiyada yopadi. Eng murakkab qism — narx va ombor ma'lumotlarini kod o'zgartirmasdan boshqarish edi; buning uchun sotuv jamoasi o'ziga tanish jadval ko'rinishida ishlaydigan admin panel yaratildi, u orqali narx, chegirma va qoldiqni bir necha bosishda yangilash mumkin.

## Result

- **Vaqt:** Narx/ombor yangilanishi endi bir necha soniyada amalga oshadi — avvalgi qo'lda kiritish jarayoni bir necha soatni olardi.
- **Konversiya:** Qidiruv va real vaqt qoldig'i tufayli "mavjud emas" mahsulotga urinishlar deyarli yo'qoldi, savatga qo'shishdan buyurtmagacha bo'lgan yo'l qisqardi.
- **Xato soni:** Qo'lda ma'lumot ko'chirish yo'qolgani sababli narx/ombor nomuvofiqligi bilan bog'liq shikoyatlar sezilarli kamaydi.
- **Sifat natijasi:** Sotuv jamoasi endi oddiy "bu mavjudmi?" so'rovlariga emas, aniq savdolarga vaqt ajratmoqda. Admin panel texnik bilimsiz xodimlar tomonidan mustaqil boshqarilmoqda.
- **Keyingi bosqich:** Platforma hozircha ko'rishdan buyurtma bajarishgacha bo'lgan to'liq jarayonni qamrab oladi; keyingi faza sifatida ulgurji xaridorlar uchun alohida narx darajalari muhokama qilinmoqda.

---
---

# NAMUNA: EDUMRX — CASE STUDY

*(Ko'rsatkichlar namuna sifatida keltirilgan — nashr qilishdan oldin mijozdan olingan real raqamlar bilan almashtiring.)*

**Kategoriya:** EdTech platforma
**Stack:** Next.js, NestJS, PostgreSQL

## Challenge

Xususiy maktablar va kurs markazlari o'quvchilarni ro'yxatga olish, dars jadvalini tuzish va progressni kuzatishni turli Excel jadvallari va qog'oz jurnallar orqali yuritardi. Bitta o'quvchi haqidagi ma'lumot uchta joyda — registratura daftarida, o'qituvchining baholar jurnalida va ota-onalarga yuboriladigan qo'lda yozilgan xabarlarda — alohida saqlanardi, bu esa ma'lumotlar mos kelmasligi va ko'p vaqt talab qiluvchi qo'lda ishlarga olib kelardi. Tayyor LMS tizimlari mavjud bo'lsa-da, ular umumiy ta'lim jarayonini majburlagani uchun mahalliy markazlarning haqiqiy ish uslubiga (ommaviy ro'yxatga olish, moslashuvchan jadval) mos kelmasdi.

## Solution

Umumiy LMS shablonini joriy qilish o'rniga, biz tizimni registratorlar va o'qituvchilarning kundalik ish uslubidan kelib chiqib qurdik. Admin panel ommaviy ro'yxatga olish (bir nechta o'quvchini bir vaqtda qo'shish), guruh va jadval boshqaruvini soddalashtirdi. O'qituvchilar uchun baholar jurnali yaratildi, undan ma'lumotni bir bosishda export qilish mumkin — bu ilgari qo'lda tayyorlanadigan hisobotlarni almashtirdi. Ota-onalar uchun alohida progress hisobot oynasi qo'shildi, shu bilan ularga alohida xabar yozish shart bo'lmay qoldi. Rolga asoslangan kirish huquqi (admin / o'qituvchi / ota-ona) har bir tomon faqat o'ziga kerakli ma'lumotni ko'rishini ta'minladi.

## Result

- **Vaqt:** Jadval va ro'yxatga olish bilan bog'liq qo'lda bajariladigan ish bir necha baravar kamaydi — ommaviy ro'yxatga olish bir nechta alohida yozuv o'rniga bitta amalni talab qiladi.
- **Xato soni:** Ma'lumot bitta manbada saqlangani sababli registratura, o'qituvchi va ota-ona o'rtasidagi nomuvofiqliklar deyarli yo'qoldi.
- **Sifat natijasi:** Ota-onalar progress hisobotini istalgan vaqtda o'zi ko'ra oladi, bu esa administratsiyaga tushgan qo'ng'iroq va so'rovlar sonini kamaytirdi.
- **Keyingi bosqich:** To'lov va davomat modullarini qo'shish keyingi faza sifatida muhokama qilinmoqda.

---
---

# NAMUNA: TEMIR QUDRATI — CASE STUDY

*(Ko'rsatkichlar namuna sifatida keltirilgan — nashr qilishdan oldin mijozdan olingan real raqamlar bilan almashtiring.)*

**Kategoriya:** Sanoat
**Stack:** Next.js, NestJS, Admin Panel

## Challenge

Temir Qudrati po'lat va qurilish materiallarini sotadi, ammo narx hajm, yetkazib berish masofasi va joriy bozor stavkalariga qarab doimiy o'zgarib turadi — buni statik narxlar ro'yxati bilan aks ettirib bo'lmasdi. Shu sababli butun savdo jarayoni telefon qo'ng'irog'i va WhatsApp orqali yuritilardi: xaridor mahsulot haqida so'raydi, sotuvchi qo'lda narx hisoblab beradi, keyin alohida yozishmada kelishiladi. Bu jarayon sekin edi, sotuv jamoasi bir vaqtning o'zida ko'plab so'rovlarni kuzatishda qiynalardi va yozma tasdiq bo'lmagani uchun kelishuvlar ba'zan yo'qolib qolardi.

## Solution

Tezkor onlayn to'lov o'rniga (narx o'zgaruvchan bo'lgani sabab bu mos kelmasdi), biz **narx so'rash** jarayoniga asoslangan katalog qurdik: xaridor material va hajmni tanlaydi, so'rov avtomatik ravishda sotuv jamoasiga tushadi. Admin panel materiallar, texnik xususiyatlar va kelib tushayotgan barcha so'rovlarni bitta joyda ko'rsatadi — sotuv jamoasi endi WhatsApp yozishmalarini titkilash o'rniga tartiblangan ro'yxat bilan ishlaydi. Har bir so'rov holati (yangi / ko'rib chiqilmoqda / narx berildi) belgilab boriladi, shu bilan hech qanday so'rov e'tibordan chetda qolmaydi.

## Result

- **Vaqt:** So'rovni topish va unga javob berish endi WhatsApp tarixini qidirish o'rniga tartiblangan panelda bir necha soniyada amalga oshadi.
- **Xato soni:** Yozma, tizimlashtirilgan so'rovlar tufayli og'zaki kelishuvlar yo'qolib qolish holatlari kamaydi.
- **Konversiya:** Sotuv jamoasi javob berish tezligi oshgani sababli, so'rovdan haqiqiy buyurtmaga o'tish ulushi yaxshilandi.
- **Sifat natijasi:** Sotuv jamoasi endi bir nechta messenger o'rniga bitta panelda ishlaydi, bu esa jamoa ichidagi topshirish (handoff) jarayonini soddalashtirdi.
- **Keyingi bosqich:** Bozor stavkalarini avtomatik yangilab turadigan narx kalkulyatori keyingi faza sifatida ko'rib chiqilmoqda.

---
---

# NAMUNA: AVTOVAKUM — CASE STUDY

*(Ko'rsatkichlar namuna sifatida keltirilgan — nashr qilishdan oldin mijozdan olingan real raqamlar bilan almashtiring.)*

**Kategoriya:** Avtomobil qismlari
**Stack:** Next.js, NestJS, PostgreSQL

## Challenge

Avtovakum vakuum nasos qismlarini sotadi, ammo mavjud katalog statik PDF fayl ko'rinishida edi. Texniklar va xaridorlar kerakli qism raqami yoki model mosligini topish uchun ko'p sahifali PDF'ni qo'lda qidirishga majbur bo'lardi — bu sekin va xatoga moyil jarayon edi, ayniqsa o'xshash ko'rinishdagi, lekin turli modellarga mos qismlarni farqlashda. PDF yangilanganda ham eski nusxalar tarqalishda qolib ketardi, bu esa noto'g'ri qism buyurtma qilinishiga olib kelishi mumkin edi.

## Solution

PDF katalog o'rniga biz qidiruv va filtrlashga qulay, tuzilgan mahsulotlar bazasini yaratdik — texnik qism raqami, model mosligi yoki toifa bo'yicha izlash mumkin. Har bir mahsulot sahifasida aniq texnik xususiyatlar ko'rsatiladi, shu bilan noto'g'ri model tanlash xavfi kamaydi. Tezkor to'lov infratuzilmasi o'rniga so'rovlarni to'g'ridan-to'g'ri sotuv jamoasiga yo'naltiruvchi buyurtma tizimi qo'shildi — bu mijozning mavjud savdo jarayoniga (jamoa orqali tasdiqlash) mos keldi.

## Result

- **Vaqt:** Kerakli qismni topish endi ko'p sahifali PDF'ni qidirish o'rniga filtr va qidiruv orqali bir necha soniyada amalga oshadi.
- **Xato soni:** Aniq texnik xususiyatlar ko'rsatilgani sababli noto'g'ri model/qism buyurtma qilish holatlari kamaydi.
- **Sifat natijasi:** Mahsulot bazasi markazlashtirilgani uchun katalogni yangilash endi yangi PDF tarqatish o'rniga bitta joydan amalga oshiriladi — barcha foydalanuvchi doim eng so'nggi ma'lumotni ko'radi.
- **Keyingi bosqich:** Texniklar uchun saqlangan qidiruvlar va tez-tez buyurtma qilinadigan qismlar ro'yxati keyingi faza sifatida muhokama qilinmoqda.
