import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Shartnoma shartlari",
  description:
    "Web-sayt ishlab chiqish xizmati uchun standart shartnoma shartlari: loyiha doirasi, to'lov jadvali, muddat, intellektual mulk huquqlari va boshqalar.",
}

const INCLUDED = [
  "Sayt dizayni",
  "Frontend dasturlash",
  "Backend dasturlash (kerak bo'lsa)",
  "Mobil qurilmalarga moslashtirish (responsive)",
  "Asosiy SEO sozlamalari",
  "Saytni hostingga joylashtirish (deploy)",
  "Ishlatish bo'yicha qisqa yo'riqnoma",
  "Belgilangan davr bepul texnik yordam",
]

const NOT_INCLUDED = [
  "Domen va hosting narxi (alohida kelishilmagan bo'lsa)",
  "Kontent yozish (matn, maqolalar)",
  "Professional fotosurat va videolar",
  "Uchinchi tomon xizmatlari uchun to'lovlar",
  "Loyiha doirasidan tashqari yangi funksiyalar",
  "Marketing va reklama xizmatlari",
  "Saytni doimiy boshqarish (alohida shartnomasiz)",
]

const PAYMENT_SCHEDULE = [
  {
    stage: "1-to'lov",
    percent: "40%",
    when: "Shartnoma imzolanganidan va ishga kirishishdan oldin",
  },
  {
    stage: "2-to'lov",
    percent: "30%",
    when: "Loyihaning dizayn/asosiy qismi tayyor bo'lganda",
  },
  {
    stage: "3-to'lov (yakuniy)",
    percent: "30%",
    when: "Loyiha to'liq tugab, topshirilishidan oldin",
  },
]

const TIMELINE = [
  { stage: "1", desc: "Dizayn maketi tayyorlash" },
  { stage: "2", desc: "Frontend/Backend dasturlash" },
  { stage: "3", desc: "Test qilish va tuzatishlar" },
  { stage: "4", desc: "Yakuniy topshirish va deploy" },
]

export default async function ShartnomaPage({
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
          Terms
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Shartnoma shartlari
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Har bir loyiha uchun individual shartnoma tuziladi, ammo asosiy
          shartlar barcha mijozlar uchun bir xil qoladi. Quyida bizning
          standart ish shartlarimiz keltirilgan.
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        {/* Scope */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            1. Loyiha doirasi
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-medium text-foreground">
                Ishga kiradi
              </p>
              <ul className="space-y-2.5">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-foreground">
                Ishga kirmaydi
              </p>
              <ul className="space-y-2.5">
                {NOT_INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Loyiha davomida qo&apos;shimcha ish yoki yangi funksiya kerak
            bo&apos;lsa, bu alohida muhokama qilinadi va qo&apos;shimcha
            to&apos;lov talab qilinishi mumkin.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Payment */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            2. To&apos;lov jadvali
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Umumiy loyiha narxi loyiha boshida kelishiladi va 3 bosqichda
            to&apos;lanadi.
          </p>
          <div className="mt-6 overflow-x-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 font-medium text-foreground">Bosqich</th>
                  <th className="px-4 py-3 font-medium text-foreground">Ulush</th>
                  <th className="px-4 py-3 font-medium text-foreground">To&apos;lov vaqti</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PAYMENT_SCHEDULE.map((row) => (
                  <tr key={row.stage}>
                    <td className="px-4 py-3 text-foreground">{row.stage}</td>
                    <td className="px-4 py-3 font-mono text-muted-foreground">{row.percent}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Keyingi bosqichga o&apos;tish faqat oldingi to&apos;lov to&apos;liq
            amalga oshirilgandan so&apos;ng boshlanadi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Timeline */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            3. Loyiha muddati
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Aniq muddat loyiha hajmiga qarab belgilanadi. Taxminiy bosqichlar:
          </p>
          <ol className="mt-6 space-y-3">
            {TIMELINE.map((row) => (
              <li key={row.stage} className="flex items-center gap-4 text-sm">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs text-muted-foreground">
                  {row.stage}
                </span>
                <span className="text-foreground">{row.desc}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            Muddat mijoz tomonidan kerakli materiallar (matn, rasm, login
            ma&apos;lumotlari va h.k.) o&apos;z vaqtida taqdim etilishiga
            bog&apos;liq. Kechikish mijoz tomonidan bo&apos;lsa, umumiy muddat
            shunga mos uzayadi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* IP */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            4. Intellektual mulk huquqlari
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Loyiha davomida yaratilgan kod va dizayn materiallari{" "}
            <span className="font-medium text-foreground">
              to&apos;liq to&apos;lov amalga oshirilgunga qadar
            </span>{" "}
            bizga tegishli bo&apos;lib qoladi.{" "}
            <span className="font-medium text-foreground">
              To&apos;liq to&apos;lovdan so&apos;ng
            </span>{" "}
            tayyor sayt kodi, dizayn fayllari va barcha tegishli materiallar
            mijozga topshiriladi va mijozning to&apos;liq mulki hisoblanadi.
            Loyihani portfolioda namuna sifatida ko&apos;rsatish huquqi
            saqlanadi, mijozning maxfiy ma&apos;lumotlarisiz.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Revision */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            5. Tuzatishlar (revision)
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Har bir asosiy bosqich uchun{" "}
            <span className="font-medium text-foreground">
              2 marta bepul tuzatish
            </span>{" "}
            kiritiladi (dizayn yoki funksionallikka kichik o&apos;zgartirish:
            rang, matn, joylashuv va h.k.). 2 martadan ortiq tuzatish
            so&apos;rovlari yoki loyiha doirasidan tashqari o&apos;zgarishlar
            qo&apos;shimcha to&apos;lov asosida bajariladi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Cancellation */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            6. Bekor qilish va pul qaytarish
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              Ish boshlanmagan bo&apos;lsa — birinchi to&apos;lovning 100%
              qaytariladi.
            </li>
            <li>
              Ish boshlangan, lekin tugallanmagan bo&apos;lsa — bajarilgan
              hajmga mos summa ushlab qolinadi, qolgani qaytariladi.
            </li>
            <li>
              Loyihaning asosiy qismi tayyor bo&apos;lsa — to&apos;lovlar
              qaytarilmaydi, chunki ish hajmining katta qismi bajarilgan
              hisoblanadi.
            </li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Shartnomani bekor qilish istagi ikkala tomon uchun ham kamida 3
            ish kuni oldin yozma shaklda bildirilishi kerak.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Confidentiality */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            7. Maxfiylik
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Loyiha davomida olingan barcha maxfiy ma&apos;lumotlar (biznes
            ma&apos;lumotlari, login/parollar, mijozlar bazasi va h.k.)
            uchinchi shaxslarga oshkor qilinmaydi. Bu majburiyat shartnoma
            tugagandan keyin ham kuchda qoladi.
          </p>
        </section>

        <div className="mt-4 flex flex-col items-start gap-4 rounded-md border border-border bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            Loyihangiz uchun individual shartnoma va aniq narx kerakmi?
          </p>
          <Button render={<Link href="/uz#contact" />}>Bog&apos;lanish</Button>
        </div>
      </div>
    </div>
  )
}
