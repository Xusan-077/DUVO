import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Support siyosati",
  description:
    "Sayt topshirilgandan keyingi support siyosati: bepul bug-fix davri, bug va yangi feature o'rtasidagi farq, va SLA javob berish muddatlari.",
}

const SLA = [
  {
    level: "Critical",
    variant: "destructive" as const,
    desc: "Sayt ishlamay qoladi yoki asosiy funksiya butunlay to'xtaydi",
    examples: "Sayt ochilmayapti, to'lov o'tmayapti, ma'lumotlar bazasi ishlamayapti",
    first: "2–4 soat ichida",
    resolve: "24 soat ichida",
  },
  {
    level: "Normal",
    variant: "default" as const,
    desc: "Asosiy funksiya qisman ishlamayapti, lekin sayt umuman ishlayapti",
    examples: "Forma xato yuboradi, bitta sahifa noto'g'ri ko'rinadi, filtr ishlamayapti",
    first: "1 ish kuni ichida",
    resolve: "3 ish kuni ichida",
  },
  {
    level: "Low",
    variant: "secondary" as const,
    desc: "Kichik, kritik bo'lmagan muammolar",
    examples: "Matn xatosi, kichik dizayn nomutanosibligi, rang/shrift muammosi",
    first: "2 ish kuni ichida",
    resolve: "5–7 ish kuni ichida",
  },
]

const BUGS = [
  "“Bog'lanish” formasini to'ldirsam, email kelmayapti (funksiya ishlashi kerak edi)",
  "Mobil telefonda menyu tugmasi bosilmayapti",
  "Mahsulot narxi noto'g'ri hisoblanmoqda (chegirma qo'shilganda summa xato chiqadi)",
  "Sahifa ba'zi brauzerlarda buzilib ko'rinmoqda",
  "Saytga kirishda xatolik (error 500, oq ekran) chiqmoqda",
  "Rasm to'g'ri formatda joylashtirilgan bo'lsa-da, yuklanmayapti",
]

const FEATURES = [
  "“Bog'lanish” formasiga fayl yuklash imkoniyatini qo'shish",
  "Yangi til qo'shish (masalan, ingliz tili versiyasi)",
  "Yangi sahifa yaratish (masalan, “Blog” bo'limi)",
  "To'lov tizimini integratsiya qilish, dastlab kelishuvda bo'lmagan bo'lsa",
  "Dizaynni butunlay o'zgartirish yoki yangi rang sxemasiga o'tish",
  "Admin panelga yangi boshqaruv funksiyasini qo'shish",
]

const REQUEST_STEPS = [
  "Muammoning qisqacha tavsifi",
  "Qaysi sahifada/bo'limda yuz bergani (link bilan)",
  "Skrinshot yoki video (agar mumkin bo'lsa)",
  "Qaysi qurilma va brauzerda kuzatilgani",
  "Muammo qachondan beri kuzatilayotgani",
]

export default async function SupportPage({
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
          Support
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Support siyosati
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Sayt topshirilgandan (deploy qilingandan) keyin ko&apos;rsatiladigan
          texnik yordam shartlari — bepul bug-fix davri, so&apos;rovlarga
          javob berish muddatlari va bug bilan yangi feature o&apos;rtasidagi
          farq.
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-16 px-6 pb-24">
        {/* Bug-fix period */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            1. Bepul bug-fix davri
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Sayt yakuniy topshirilgan kundan boshlab{" "}
            <span className="font-medium text-foreground">
              14 kun (2 hafta)
            </span>{" "}
            davomida quyidagilar bepul tuzatiladi:
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              Topshirilishdan oldin mavjud bo&apos;lmagan, ishlatish jarayonida
              aniqlangan xatoliklar
            </li>
            <li>Bizning kodimizdagi xatolik natijasida yuzaga kelgan muammolar</li>
            <li>
              Kelishilgan qurilma/brauzerlarda noto&apos;g&apos;ri
              ko&apos;rinish
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            Bepul davr tugagandan keyin aniqlangan bug&apos;lar kelishilgan
            soatlik narxda tuzatiladi. Bepul davr faqat kodning o&apos;zidagi
            xatoliklarga taalluqli — hosting, domen va uchinchi tomon
            xizmatlaridagi muammolar bu davrga kirmaydi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* Bug vs feature */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            2. Bug va yangi feature o&apos;rtasidagi farq
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Qisqacha qoida:{" "}
            <span className="font-medium text-foreground">
              &quot;bu ishlashi kerak edi, lekin ishlamayapti&quot;
            </span>{" "}
            — bug.{" "}
            <span className="font-medium text-foreground">
              &quot;buni qo&apos;shsak bo&apos;ladimi?&quot;
            </span>{" "}
            — yangi feature.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-md border border-border p-5">
              <p className="mb-3 text-sm font-medium text-foreground">
                🔴 Bug — bepul tuzatiladi
              </p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {BUGS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-border p-5">
              <p className="mb-3 text-sm font-medium text-foreground">
                🟢 Yangi feature — qo&apos;shimcha to&apos;lov asosida
              </p>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {FEATURES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Chalkash holatlarda ikkalamiz birgalikda ko&apos;rib chiqib,
            yozma ravishda kelishib olamiz.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* SLA */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            3. Support so&apos;rovlariga javob berish (SLA)
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Barcha so&apos;rovlar kelishilgan kanal orqali yuboriladi va
            muhimlik darajasiga qarab quyidagi muddatlarda ko&apos;rib
            chiqiladi:
          </p>
          <div className="mt-6 overflow-x-auto rounded-md border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 font-medium text-foreground">Daraja</th>
                  <th className="px-4 py-3 font-medium text-foreground">Ta&apos;rif</th>
                  <th className="px-4 py-3 font-medium text-foreground">Birinchi javob</th>
                  <th className="px-4 py-3 font-medium text-foreground">Hal qilish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SLA.map((row) => (
                  <tr key={row.level}>
                    <td className="px-4 py-3">
                      <Badge variant={row.variant}>{row.level}</Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <p className="text-foreground">{row.desc}</p>
                      <p className="mt-1 text-xs">{row.examples}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {row.first}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {row.resolve}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            &quot;Birinchi javob&quot; — so&apos;rov ko&apos;rib chiqilgani
            haqida xabar berish muddati. &quot;Hal qilish&quot; — muammo
            to&apos;liq tuzatilib, tasdiqlash uchun taqdim etiladigan muddat.
            Muddatlar ish kunlari (dushanba–juma) hisobida beriladi.
          </p>
        </section>

        <div className="border-t border-border" />

        {/* How to submit */}
        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            4. Support so&apos;rovini yuborish tartibi
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Tezroq va aniq yordam olish uchun so&apos;rov yuborishda
            quyidagilarni ko&apos;rsating:
          </p>
          <ol className="mt-4 space-y-2.5">
            {REQUEST_STEPS.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-xs text-muted-foreground">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
