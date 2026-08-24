# XIZMATLAR UCHUN 3 TARIFLI NARX TAKLIFI (BASIC / STANDARD / PREMIUM)

Ushbu shablon to'rtta asosiy xizmat — **Landing, Biznes sayt, E-commerce, CRM** — uchun uch pog'onali narx taklifini beradi. Maqsad: mijozga bitta narx o'rniga **tanlov** berish va o'rtacha chekni (average check) Standard/Premium tomon siljitish.

Narxlar so'mda, sayt bosh sahifasidagi (`lib/data/pricing.ts`) mavjud boshlang'ich narxlarga tayanib qurilgan. **Bular ko'rsatkich sifatida beriladi — real xarajat, vaqt va bozor holatiga qarab moslashtiring.**

---

## NEGA 3 TARIF ISHLAYDI (QISQA IZOH)

- **O'rta variant — asosiy maqsad.** Odamlar ekstremal tanlovdan (eng arzon/eng qimmat) qochib, o'rtacha variantga moyil bo'ladi. Standard'ni "eng ko'p tanlanadi" deb belgilang.
- **Premium — o'rtachani arzon ko'rsatish uchun.** Premium narxi Standard'ni "mantiqiy va arzon" ko'rsatadi, hatto uni hech kim tanlamasa ham.
- **Basic — kirish narxi, band qilib qolish uchun.** Past byudjetli mijozni yo'qotmaslik uchun kerak, lekin unda muhim feature'lar yo'q — bu tabiiy ravishda Standard'ga undaydi.
- **Feature farqi aniq va sezilarli bo'lishi kerak.** Agar Basic va Standard orasidagi farq kichik bo'lsa, hech kim qimmatini tanlamaydi.

---

## 1. LANDING SAHIFA

*Bitta sahifali sayt — mahsulot/xizmat taqdimoti, lead yig'ish maqsadida.*

| Maydon | 🔹 Basic | 🔸 Standard | ⭐ Premium |
|---|---|---|---|
| **Narx** | 5 000 000 – 7 000 000 so'm | 8 000 000 – 12 000 000 so'm | 13 000 000 – 18 000 000 so'm |
| Dizayn | Tayyor shablon asosida moslashtirish | Individual dizayn | To'liq individual dizayn + mikro-animatsiya |
| Sahifalar soni | 1 | 1 (kengaytirilgan bloklar) | 1 (A/B test uchun 2 variant) |
| Til | 1 til | 2 til | 3+ til |
| Mobil moslashuv | ✅ | ✅ | ✅ + planshet uchun alohida optimallashtirish |
| Aloqa formasi | ✅ Oddiy | ✅ + avtomatik email xabarnoma | ✅ + CRM/Telegram integratsiyasi |
| SEO | Asosiy (meta teglar) | Kengaytirilgan (OG, sitemap) | To'liq + tezlik optimizatsiyasi (Core Web Vitals) |
| Matn tahrirlash | Ijrochi orqali | Oddiy CMS panel | To'liq CMS + bloklarni o'zi qo'shish |
| Analytics | — | Google Analytics | Google Analytics + konversiya tracking |
| Support | 7 kun bug-fix | 14 kun bug-fix | 30 kun bug-fix |

---

## 2. BIZNES SAYT

*Ko'p sahifali korporativ/marketing sayt — kompaniya, xizmatlar, portfolio, blog.*

| Maydon | 🔹 Basic | 🔸 Standard | ⭐ Premium |
|---|---|---|---|
| **Narx** | 12 000 000 – 16 000 000 so'm | 17 000 000 – 24 000 000 so'm | 25 000 000 – 35 000 000 so'm |
| Sahifalar soni | 5 tagacha | 10 tagacha | Cheksiz (modulli struktura) |
| Dizayn | Shablon asosida moslashtirish | Individual dizayn | To'liq individual dizayn tizimi (design system) |
| Blog/Yangiliklar | — | ✅ | ✅ + kategoriyalar, teglar, qidiruv |
| Til | 1 til | 2 til | 3+ til |
| CMS / Admin panel | Oddiy (matn/rasm) | To'liq (bo'limlar, tartib) | To'liq + rolga asoslangan kirish huquqi |
| SEO | Asosiy | Kengaytirilgan + sitemap | To'liq + oylik SEO tavsiyalari (1 oy) |
| Performance | Standart | Optimallashtirilgan yuklanish | CDN + rasm optimizatsiyasi + keshlash |
| Analytics/Hisobot | Google Analytics | Google Analytics + oylik hisobot (1 marta) | To'liq dashboard + oylik hisobot (3 oy) |
| Support | 14 kun bug-fix | 30 kun bug-fix | 60 kun bug-fix + ustuvor javob |

---

## 3. E-COMMERCE (ONLAYN-DO'KON)

*To'lov, ombor va buyurtmalarni real hajmda boshqaruvchi savdo platformasi.*

| Maydon | 🔹 Basic | 🔸 Standard | ⭐ Premium |
|---|---|---|---|
| **Narx** | 20 000 000 – 28 000 000 so'm | 30 000 000 – 45 000 000 so'm | 48 000 000 – 70 000 000 so'm |
| Mahsulotlar soni | 50 tagacha | Cheksiz | Cheksiz + variantlar (rang/o'lcham) |
| To'lov integratsiyasi | 1 ta (masalan Click/Payme) | 2+ ta | 2+ ta + naqd/bo'lib to'lash variantlari |
| Ombor boshqaruvi | Oddiy qoldiq hisobi | To'liq (kirim/chiqim, kam qolganda ogohlantirish) | Ko'p ombor/filial bo'yicha boshqaruv |
| Chegirma/promo-kod | — | ✅ | ✅ + shartli aksiyalar (masalan "2 tasiga 1 bepul") |
| Buyurtma holati | Oddiy (yangi/tayyor) | To'liq tracking + mijozga SMS/email | To'liq tracking + kuryerga avtomatik topshirish |
| Admin panel | Oddiy | To'liq (hisobot, eksport) | To'liq + BI dashboard (sotuv tahlili) |
| Ulgurji narx | — | — | ✅ Mijoz toifasiga qarab narx darajalari |
| Mobil ilovaga tayyorlik | — | API asoslari | ✅ To'liq REST/GraphQL API |
| Support | 14 kun bug-fix | 30 kun bug-fix | 90 kun bug-fix + ustuvor javob |

---

## 4. CRM (MIJOZ VA BUYURTMA BOSHQARUV TIZIMI)

*Sotuv jamoasi, so'rovlar va mijozlar bilan ishlashni tizimlashtiruvchi ichki platforma.*

| Maydon | 🔹 Basic | 🔸 Standard | ⭐ Premium |
|---|---|---|---|
| **Narx** | 25 000 000 – 35 000 000 so'm | 38 000 000 – 55 000 000 so'm | 58 000 000 – 90 000 000 so'm |
| Mijozlar bazasi | ✅ | ✅ + segmentatsiya | ✅ + avtomatik teglash (skorlash) |
| Pipeline/bosqichlar | Standart (bitta pipeline) | Moslashtiriladigan (bir nechta pipeline) | To'liq moslashtiriladigan + avtomatik o'tish qoidalari |
| Foydalanuvchilar soni | 3 tagacha | 10 tagacha | Cheksiz + rolga asoslangan kirish huquqi |
| Vazifalar/eslatmalar | Oddiy | ✅ + avtomatik eslatma | ✅ + SLA nazorati |
| Integratsiyalar | — | Email yoki 1 messenger (Telegram/WhatsApp) | Ko'p kanal (email + messenger + telefoniya) |
| Avtomatlashtirish | — | Asosiy (masalan yangi so'rov → xabarnoma) | To'liq workflow automation qoidalari |
| Hisobot/Analytics | Oddiy jadval | Standart dashboard | To'liq BI dashboard + eksport (Excel/PDF) |
| Audit log | — | — | ✅ Har bir amal tarixi |
| Support | 14 kun bug-fix | 30 kun bug-fix | 90 kun bug-fix + ustuvor javob |

---

## TAQDIM QILISH BO'YICHA TAVSIYALAR

1. **Standard'ni vizual ajratib ko'rsating** — "Eng ko'p tanlanadi" yorlig'i, boshqa ustunlardan biroz kattaroq/qalinroq ramka bilan. Bu e'tiborni tabiiy ravishda o'rtaga tortadi.
2. **Narxni diapazon sifatida bering, aniq raqam emas** — bu birinchi suhbatda kelishuv maydonini ochiq qoldiradi va mijozni "narx qat'iy" degan taassurotdan xalos qiladi.
3. **Basic'ni "kirish nuqtasi" sifatida taqdim eting**, lekin savdo suhbatida uni tavsiya qilmang — "Ko'pchilik mijozlarimiz Standard'ni tanlaydi, chunki..." kabi jumla bilan Standard'ga yo'naltiring.
4. **Har bir qatorni "nima uchun kerak" nuqtai nazaridan tushuntiring**, faqat ro'yxat sifatida emas — masalan "Ko'p ombor boshqaruvi — agar kelajakda yana bir filial ochsangiz, tizimni qayta qurishga hojat qolmaydi."
5. **Premium'ga kamida bitta "sotib olinmaydigan" element qo'shing** — masalan ustuvor support yoki shaxsiy maslahat (call) — bu narxni faqat feature emas, balki xizmat sifati bilan ham oqlaydi.
6. Bu jadvallar **savdo boshlanishi uchun asos**, yakuniy shartnoma emas — aniq ko'lam va narx `Freelance-Shartnoma-Shabloni.md` orqali rasmiylashtiriladi.
