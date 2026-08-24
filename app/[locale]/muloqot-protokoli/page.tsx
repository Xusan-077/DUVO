import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MessageCircle, Camera, Video, Link2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Muloqot protokoli",
  description:
    "Loyiha davomida mijoz bilan muloqot tartibi: kanal, update tezligi, hisobot formati va javob berish vaqti kafolati (SLA).",
}

const UPDATES = [
  {
    type: "Muntazam update",
    freq: "Har hafta, juma kuni, 18:00 gacha",
    desc: "Loyihaning umumiy holati, bajarilgan ishlar, keyingi hafta rejasi haqida qisqa xabar",
  },
  {
    type: "Bosqich yakunida update",
    freq: "Har bosqich tugaganda",
    desc: "Bajarilgan bosqich natijasi, ko'rib chiqish uchun havola/fayl va tasdiq so'rash",
  },
  {
    type: "Favqulodda update",
    freq: "Zarurat tug'ilganda",
    desc: "Kechikish, texnik muammo yoki qo'shimcha ma'lumot kerak bo'lganda darhol xabar",
  },
]

const FORMATS = [
  {
    icon: MessageCircle,
    label: "Matnli xabar",
    desc: "Haftalik statusni qisqacha bayon qilish, kichik o'zgarishlar haqida xabar",
  },
  {
    icon: Camera,
    label: "Skrinshot",
    desc: "Dizayn/UI o'zgarishlarini ko'rsatish, xatolikni tasvirlash",
  },
  {
    icon: Video,
    label: "Loom video",
    desc: "Murakkab funksionallikni namoyish qilish, bosqich yakunida demo",
  },
  {
    icon: Link2,
    label: "Test (staging) havola",
    desc: "Saytni jonli ko'rib, sinab ko'rish kerak bo'lganda",
  },
]

const SLA = [
  {
    type: "Oddiy savol",
    variant: "secondary" as const,
    time: "24 soat ichida",
  },
  {
    type: "Tasdiqlash talab qiladigan xabar",
    variant: "default" as const,
    time: "1 ish kuni ichida",
  },
  {
    type: "Favqulodda holat (kritik xatolik)",
    variant: "destructive" as const,
    time: "Support siyosatidagi Critical daraja bo'yicha",
  },
  {
    type: "Ish vaqtidan tashqari xabar",
    variant: "secondary" as const,
    time: "Keyingi ish kunining boshida",
  },
]

export default async function MuloqotProtokoliPage({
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
          Communication
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Muloqot protokoli
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Loyiha boshlangandan yakuniy topshirilgunga qadar qanday kanal
          orqali, qanday tezlikda va qaysi formatda aloqada bo&apos;lishimiz —
          hamda javob berish vaqti kafolati.
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        {/* Channel */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            1. Asosiy muloqot kanali
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Barcha ishchi muloqot{" "}
            <span className="font-medium text-foreground">Telegram</span>{" "}
            orqali olib boriladi. Email faqat rasmiy hujjatlar uchun
            ishlatiladi: shartnoma, hisob-faktura, yakuniy topshirish akti va
            to&apos;lov tasdiqlari.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              Qo&apos;ng&apos;iroq faqat oldindan kelishilgan holda, muhim
              masalalarni muhokama qilish uchun amalga oshiriladi
            </li>
            <li>
              Ijtimoiy tarmoqlar (Instagram DM va h.k.) orqali ishchi
              muloqot olib borilmaydi
            </li>
          </ul>
        </section>

        <div className="border-t border-border" />

        {/* Update frequency */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            2. Update berish tartibi
          </h2>
          <div className="mt-6 space-y-4">
            {UPDATES.map((row) => (
              <div key={row.type} className="rounded-md border border-border p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {row.type}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {row.freq}
                  </p>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{row.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            O&apos;zgarish bo&apos;lmagan haftada ham qisqa xabar yuboriladi —
            sukut holati tashvish uyg&apos;otmasligi uchun.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Report format */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            3. Hisobot formati
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {FORMATS.map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <f.icon className="mt-0.5 size-4 shrink-0 text-accent-2" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {f.label}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Katta vizual o&apos;zgarishlar hech qachon faqat matn bilan
            tasvirlanmaydi — albatta skrinshot, video yoki jonli havola
            qo&apos;shiladi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* SLA */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            4. Javob berish vaqti kafolati (SLA)
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Ish kunlari:{" "}
            <span className="font-medium text-foreground">
              dushanba–juma
            </span>
            , ish vaqti:{" "}
            <span className="font-medium text-foreground">
              09:00–18:00, Toshkent vaqti
            </span>
            .
          </p>
          <div className="mt-6 overflow-x-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 font-medium text-foreground">
                    Murojaat turi
                  </th>
                  <th className="px-4 py-3 font-medium text-foreground">
                    Javob vaqti
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SLA.map((row) => (
                  <tr key={row.type}>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.type}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <Badge variant={row.variant}>{row.time}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Agar javob odatdagidan uzoqroq vaqt talab qilsa, taxminiy javob
            vaqti haqida oldindan xabar beriladi — jim qolinmaydi. Mijozdan
            ham xuddi shunday tezlikda javob kutiladi: tasdiqlash yoki
            material 3 ish kunidan ortiq kechiksa, bu loyiha umumiy muddatiga
            ta&apos;sir qilishi mumkin.
          </p>
        </section>
      </div>
    </div>
  )
}
