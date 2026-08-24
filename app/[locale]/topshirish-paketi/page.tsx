import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Topshirish paketi",
  description:
    "Loyiha yakuniy topshirilganda mijozga beriladigan handover paketi: README, deploy yo'riqnomasi, credentials ro'yxati, admin panel video walkthrough va yuridik hujjatlar.",
}

const README_ITEMS = [
  "Loyiha nima ekanligi, texnologiyalar (stack) ro'yxati va papka strukturasi qisqacha tavsifi",
  "Lokal muhitda ishga tushirish (install va run buyruqlari) qadamlari",
  "Muhim fayllar/papkalar qayerda joylashgani (masalan, kontent qayerdan tahrirlanadi)",
]

const DEPLOY_ITEMS = [
  "Saytni serverga/hostingga qayta joylashtirish (deploy) bosqichlari, qadam-baqadam",
  "Muhit o'zgaruvchilari (.env) ro'yxati — har birining vazifasi tushuntirilgan holda",
  "Backup va rollback (avvalgi versiyaga qaytish) tartibi",
]

const CREDENTIALS = [
  "Domen registrator",
  "Hosting / Server",
  "Admin panel",
  "Ma'lumotlar bazasi",
  "Email / SMTP xizmati",
  "To'lov tizimi (agar bo'lsa)",
  "Analytics",
  "Repozitoriy (GitHub/GitLab)",
  "Uchinchi tomon API kalitlari",
]

const CREDENTIALS_CHECKS = [
  "Har bir xizmat uchun akkaunt mijoz nomiga (yoki mijoz nazorat qiladigan email/tashkilotga) qayta ro'yxatdan o'tkazilgan yoki egalik huquqi o'tkazilgan",
  "Parollar mijozga xavfsiz kanal orqali uzatilgan (parol menejeri havolasi yoki shifrlangan fayl — oddiy chatga ochiq matnda yozilmaydi)",
  "Topshirishdan keyin ijrochining shaxsiy/vaqtinchalik kirish huquqlari bekor qilingan",
]

const VIDEO_SCRIPT = [
  { time: "0:00–0:30", desc: "Kirish — video nima haqida, admin panelga qanday kirish (link + login)" },
  { time: "0:30–1:30", desc: "Umumiy tuzilma — panelning asosiy bo'limlari (menyu) bir-bir sanab o'tiladi" },
  { time: "1:30–4:00", desc: "Kontent boshqaruvi — eng ko'p ishlatiladigan amal (qo'shish/tahrirlash/o'chirish) real vaqtda ko'rsatiladi" },
  { time: "4:00–5:30", desc: "Foydalanuvchi/buyurtma boshqaruvi — so'rovlar, foydalanuvchilar ro'yxati qayerdan ko'riladi" },
  { time: "5:30–6:30", desc: "Sozlamalar — kontakt ma'lumotlari, SEO matnlari qayerdan o'zgartiriladi" },
  { time: "6:30–7:00", desc: "Yakun — muammo yuzaga kelsa nima qilish kerak, support kanaliga havola" },
]

const LEGAL_ITEMS = [
  "Yakuniy topshirish akti (ikkala tomon imzolagan, loyiha qabul qilinganini tasdiqlovchi hujjat)",
  "Yakuniy invoys/hisob-faktura va to'lov tasdiqi",
  "Shartnomaning imzolangan yakuniy nusxasi",
]

const EXTRA_ITEMS = [
  "Support siyosati — topshirilgandan keyingi bepul bug-fix davri va SLA shartlari",
  "Muloqot protokoli yoki oddiy kontakt ro'yxati — kelajakda savol tug'ilsa kimga murojaat qilish",
  "Kelajakdagi rivojlanish bo'yicha tavsiyalar (ixtiyoriy)",
]

const HANDOVER_STEPS = [
  "Yuqoridagi barcha hujjatlar bitta papka yoki havola (Google Drive, Notion va h.k.) ichida to'planadi",
  "Paket mijozga rasmiy kanal orqali yuboriladi",
  "Mijoz paketni ko'rib chiqib, yakuniy topshirish aktini imzolaydi/tasdiqlaydi",
  "Tasdiqdan so'ng bepul support davri hisobi boshlanadi",
]

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
          <Check className="mt-0.5 size-4 shrink-0 text-accent-2" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export default async function TopshirishPaketiPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (locale !== "uz") {
    notFound()
  }

  return (
    <div>
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Handover
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Topshirish paketi
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Loyiha yakuniy topshirilganda mijozga beriladigan to&apos;liq
          paket — mijoz saytni/tizimni ijrochisiz ham tushuna oladigan va
          boshqara oladigan darajada barcha hujjat va materiallarni oladi.
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        {/* README */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            1. README (texnik hujjat)
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Loyihaning &quot;texnik pasporti&quot; — kelajakda boshqa
            dasturchi yoki mijozning o&apos;zi loyihani ochganda birinchi
            o&apos;qiydigan hujjat, hech qanday og&apos;zaki tushuntirishsiz
            ham tushunish imkonini beradi.
          </p>
          <CheckList items={README_ITEMS} />
        </section>

        <div className="border-t border-border" />

        {/* Deploy */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            2. Deploy yo&apos;riqnomasi
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Mijoz kelajakda boshqa ijrochi bilan ishlasa ham sayt qanday
            &quot;jonli&quot; qilinganini tushunib, xatosiz qayta deploy
            qila olishi uchun kerak.
          </p>
          <CheckList items={DEPLOY_ITEMS} />
        </section>

        <div className="border-t border-border" />

        {/* Credentials */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            3. Credentials ro&apos;yxati
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Eng ko&apos;p unutiladigan, lekin eng muhim qism: mijoz kimningdir
            shaxsiy akkauntiga &quot;qaram&quot; bo&apos;lib qolmasligi
            kerak.
          </p>
          <div className="mt-6 overflow-x-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 font-medium text-foreground">Xizmat</th>
                  <th className="px-4 py-3 font-medium text-foreground">Login</th>
                  <th className="px-4 py-3 font-medium text-foreground">Kimga tegishli</th>
                  <th className="px-4 py-3 font-medium text-foreground">Izoh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CREDENTIALS.map((row) => (
                  <tr key={row}>
                    <td className="px-4 py-3 text-foreground">{row}</td>
                    <td className="px-4 py-3 text-muted-foreground">—</td>
                    <td className="px-4 py-3 text-muted-foreground">—</td>
                    <td className="px-4 py-3 text-muted-foreground">—</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <CheckList items={CREDENTIALS_CHECKS} />
        </section>

        <div className="border-t border-border" />

        {/* Video walkthrough */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            4. Admin panel video walkthrough
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Video — matnli qo&apos;llanmadan farqli o&apos;laroq, mijozning
            texnik bo&apos;lmagan xodimlari uchun ham tushunarli bo&apos;ladi.
            Skript oldindan tayyorlanadi, taxminiy uzunlik 5–10 daqiqa.
          </p>
          <ol className="mt-6 space-y-3">
            {VIDEO_SCRIPT.map((row, i) => (
              <li key={row.time} className="flex items-start gap-4 text-sm">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs text-muted-foreground">
                  {i + 1}
                </span>
                <div>
                  <p className="font-mono text-xs text-muted-foreground">{row.time}</p>
                  <p className="mt-0.5 text-foreground">{row.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="border-t border-border" />

        {/* Legal */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            5. Yuridik va moliyaviy hujjatlar
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Loyiha rasman tugaganini tasdiqlaydi va kelajakda bahsning
            oldini oladi — bepul support davri qachon boshlanganini
            hisoblash uchun ham asos bo&apos;ladi.
          </p>
          <CheckList items={LEGAL_ITEMS} />
        </section>

        <div className="border-t border-border" />

        {/* Extra */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            6. Qo&apos;shimcha hujjatlar
          </h2>
          <CheckList items={EXTRA_ITEMS} />
        </section>

        <div className="border-t border-border" />

        {/* Final handover */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            7. Yakuniy topshirish tartibi
          </h2>
          <ol className="mt-6 space-y-3">
            {HANDOVER_STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs text-muted-foreground">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            Video va credentials ro&apos;yxati kabi maxfiy materiallar
            umumiy chatga emas, balki alohida, kirish huquqi cheklangan
            papkaga joylashtirilishi tavsiya etiladi.
          </p>
        </section>
      </div>
    </div>
  )
}
