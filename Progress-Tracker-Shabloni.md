# CLIENT-KO'RA OLADIGAN LOYIHA PROGRESS TRACKER (NOTION / TRELLO)

Ushbu shablon mijoz bilan ishlashda loyiha jarayonini shaffof, lekin tartibli ko'rsatish uchun ishlatiladi. Maqsad — mijoz doim "loyiha qayerda turibdi" degan savolga o'zi javob topa olishi, shu bilan birga ichki ishchi tafsilotlar (texnik muhokama, xatolar, narx kelishuvlari) undan yashirin qolishi.

Notion'da bu — **Board (Kanban) view** qilib qurilgan bitta database, Trello'da esa to'g'ridan-to'g'ri board. Ikkalasida ham struktura bir xil ishlaydi.

---

## 1. KOLONKALAR (BOARD STRUKTURASI)

| Kolonka | Ma'nosi | Mijozga ko'rinadimi |
|---|---|---|
| **📋 Discovery** | Talablar yig'ish, texnik topshiriq (TT) tayyorlash, kelishuvlar | ✅ Ha |
| **🎨 Design** | UI/UX maket, wireframe, mijoz tasdig'i kutilmoqda | ✅ Ha |
| **⚙️ Development** | Kodlashtirish jarayoni | ✅ Ha (ichki subtasklarsiz) |
| **🧪 Testing** | QA, bug-fix, mijoz tomonidan sinov (UAT) | ✅ Ha |
| **🚀 Launch** | Deploy, domen ulash, yakuniy topshirish | ✅ Ha |
| **✅ Done** | Yakunlangan va tasdiqlangan | ✅ Ha |

**Qo'shimcha tavsiya:** "Development" ustuniga ichki (faqat jamoa ko'radigan) sub-bosqichlarni qo'shmang — masalan "Backend API", "Auth moduli", "DB migratsiya" kabi texnik bo'linishlarni alohida, mijozga yopiq bo'lgan ichki board'da yuriting (pastga qarang, 3-bo'lim).

Agar loyiha uzun bo'lsa (masalan 2+ oy), ixtiyoriy 7-kolonka qo'shish mumkin: **🔧 Post-Launch Support** — bu Support-Siyosati.md'dagi bepul bug-fix davrini vizual kuzatish uchun.

---

## 2. HAR BIR KARTOCHKADAGI MAYDONLAR

Notion'da bular **Property**, Trello'da **Custom Field / Label** sifatida sozlanadi.

| Maydon | Turi | Tavsif | Mijozga ko'rinadimi |
|---|---|---|---|
| **Nomi** | Text | Qisqa, mijoz tushunadigan til bilan (masalan "Bosh sahifa dizayni", texnik nom emas — "Hero component refactor" emas) | ✅ Ha |
| **Status** | Select | `Boshlanmagan / Jarayonda / Tasdiq kutilmoqda / Tugallangan` | ✅ Ha |
| **Deadline** | Date | Aniq sana, ichki "taxminiy" muddatlar emas | ✅ Ha |
| **Progress %** | Progress bar / Number | Vizual tugallanish darajasi (ixtiyoriy, lekin mijozlar buni yaxshi ko'radi) | ✅ Ha |
| **Izoh (Client Note)** | Text | Mijoz uchun sodda tilda 1-2 gapli holat yangilanishi | ✅ Ha |
| **Tasdiq kerakmi?** | Checkbox | Agar mijoz harakatini kutayotgan bo'lsangiz (masalan dizaynni tasdiqlash) — belgilab qo'ying | ✅ Ha, muhim |
| **Biriktirilgan fayllar** | File/Link | Maket, demo link, screenshot | ✅ Ha |
| **Ichki izoh (Internal Note)** | Text | Jamoa uchun texnik tafsilot, muammolar, vaqt hisobi | ❌ Yo'q |
| **Vaqt sarfi (soat)** | Number | Ichki hisob-kitob uchun | ❌ Yo'q |
| **Mas'ul (Assignee)** | Person | Kim ishlayapti | ⚠️ Ixtiyoriy — ism o'rniga "Dev jamoasi" deb umumlashtirish tavsiya etiladi |
| **Bog'liq texnik tasklar** | Relation | Backend/frontend sub-tasklar bilan bog'lanish | ❌ Yo'q |

---

## 3. MIJOZGA KO'RINISH DARAJASI — NIMANI KO'RSATISH, NIMANI YASHIRISH

### ✅ Ko'rsatish kerak

- **Umumiy progress** — qaysi bosqichda turibdi, necha % tugagan
- **Deadline'lar** — real, kelishilgan muddatlar
- **Tasdiq talab qilinadigan narsalar** — "dizaynni ko'rib chiqing", "matnni tasdiqlang" kabi aniq harakat nuqtalari
- **Demo/preview linklar** — har bosqich oxirida ko'rish uchun
- **Sodda tildagi holat yangilanishi** — "Backend API integratsiyasi tugadi, hozir frontend bilan bog'lanmoqda" emas, balki "Sayt ma'lumotlar bilan ishlay boshladi, endi ko'rinishini sozlaymiz"

### ❌ Yashirish kerak

- **Texnik sub-tasklar va arxitektura tafsilotlari** — mijoz "auth middleware", "DB schema migration" kabi narsalarni tushunmaydi va bezovta bo'lishi mumkin
- **Bug/xato tracker** — ichki topilgan xatolarni ochiq qo'ymang; mijoz buni "loyiha muammoli" deb noto'g'ri talqin qilishi mumkin. Faqat hal bo'lgandan keyin "Testing" bosqichida umumlashtirilgan holda ko'rsating
- **Vaqt sarfi / soat hisobi** — bu ichki narxlash va samaradorlik hisoboti, mijozga aloqasi yo'q (agar shartnoma soatlik emas, fixed-price bo'lsa — ayniqsa)
- **Jamoa ichidagi muhokamalar (comment thread)** — Notion/Trello komментlarida jamoa ichida ochiq muhokama qilmang; alohida ichki kanal (Slack, ichki Notion sahifa) ishlating
- **Boshqa mijozlarning loyihalari** — agar bitta workspace ishlatilsa, har bir mijoz faqat o'z board'ini ko'rishi kerak (Notion'da alohida **shared page/database view**, Trello'da alohida **board + guest** sifatida)
- **Narx/byudjet tafsilotlari**, agar bu alohida hujjatda kelishilgan bo'lsa

### ⚠️ Ehtiyotkorlik bilan ko'rsatish

- **Muddat kechikishi sababi** — kechikish bo'lsa, texnik sabab emas, mijoz tushunadigan qisqa izoh bering ("uchinchi tomon xizmati integratsiyasi kutilganidan ko'proq vaqt oldi" — "API rate limit muammosi" emas)

---

## 4. AMALIY SOZLASH: NOTION VA TRELLO UCHUN

### Notion

1. Bitta **database** yarating, **Board view** qiling, "Status" property'ni kolonka sifatida guruhlang (Discovery/Design/Development/Testing/Launch/Done).
2. Mijoz uchun **Share → Publish** yoki **guest sifatida qo'shish** orqali ulashing — lekin faqat kerakli property'larni ko'rsatadigan **alohida filtrlangan view** yarating (masalan "Client View"), ichki maydonlarni (`Ichki izoh`, `Vaqt sarfi`, `Bog'liq tasklar`) shu view'da **Hide** qiling. Asl database'dagi barcha maydonlar saqlanadi, faqat client view'da ko'rinmaydi.
3. Guest'larga **Can view** huquqi bering, **Can edit** emas — mijoz kartochkani tasodifan ko'chirib qo'ymasligi uchun.

### Trello

1. Har bir kolonka — List. Kartochka maydonlari uchun **Custom Fields Power-Up** yoqing (Status, Deadline, Progress % kabi).
2. Ichki maydonlarni (vaqt hisobi, texnik izoh) alohida **checklist yoki comment**da saqlang va bu board'ni mijozga umuman ko'rsatmang — buning o'rniga mijoz uchun **alohida, soddalashtirilgan board** yarating (kartochkalarni "mirror/link" qilib ikkala board'da sinxron yuritish mumkin, yoki qo'lda oddiy nusxa ko'chirish).
3. Mijozni **Board Member** emas, aksincha faqat kerak bo'lsa **"Observer"** vazifasidagi cheklangan huquqli a'zo sifatida qo'shing — Trello'da bu uchun mijozga faqat ko'ruvchi board link (agar board **public/link-based sharing** qilingan bo'lsa, edit huquqisiz) berish eng oddiy yo'l.

> **Umumiy qoida:** Har doim ikkita alohida ko'rinish saqlang — **ichki (to'liq) board** jamoa uchun va **client board/view** mijoz uchun. Ularni bitta board qilib, faqat huquqlarni cheklash orqali ajratishga harakat qilmang — bu doim qandaydir texnik tafsilot tasodifan mijozga ko'rinib qolishiga olib keladi.

---

## 5. NAMUNA KARTOCHKA

```
📌 Bosh sahifa dizayni (Design)

Status:        Tasdiq kutilmoqda ⚠️
Deadline:       2026-08-28
Progress:       80%
Tasdiq kerakmi: ✅ Ha — Figma maketni ko'rib chiqing
Fayllar:        [Figma link]
Izoh:           Bosh sahifa maketi tayyor, sizning
                fikringizni kutmoqdamiz. Tasdiqlangandan
                keyin kodlashtirish boshlanadi.
```

Ichki (mijozga yopiq) qo'shimcha maydonlar shu kartochkaning "to'liq" versiyasida (ichki board'da) saqlanadi: mas'ul dizayner, sarflangan soat, ichki revizion tarixi.
