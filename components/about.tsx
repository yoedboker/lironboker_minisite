import Image from 'next/image'

const values = [
  { title: 'ריפוי דרך הגוף', text: 'התנועה והמחול פותחים דלת לרגשות ולתחושות שקשה לבטא במילים.' },
  { title: 'קצב אישי', text: 'הטיפול מותאם אליכם — לצרכים, לגבולות ולזמן שנכון לכם.' },
  { title: 'כלים מעולם ה-NLP', text: 'כלים מדויקים ומעשיים לשינוי דפוסים ולחיזוק החוסן היומיומי.' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-card py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="relative order-2 md:order-1">
          <div className="overflow-hidden rounded-[2rem] border border-border/60 shadow-lg">
            <Image
              src="/therapy-room.png"
              alt="הקליניקה של לירון בוקר — חלל טיפול חם ומזמין"
              width={640}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="order-1 flex flex-col gap-6 md:order-2">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">הסיפור שלי</span>
          <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            נעים להכיר, אני לירון
          </h2>
          <div className="flex flex-col gap-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              כבר יותר מ־15 שנה אני מלווה אנשים ברגעים המשמעותיים של חייהם — במשברים, בצמתים ובחיפוש
              אחר משמעות. כמטפלת רגשית בתנועה ובמחול ומאסטר NLP, אני מאמינה שהגוף זוכר, מרגיש ומרפא —
              ושדרך התנועה אפשר להגיע למקומות שהמילים לבדן לא תמיד מצליחות לגעת בהם.
            </p>
            <p>
              הגישה הטיפולית שלי משלבת עבודה רגשית דרך הגוף והתנועה עם כלים מדויקים מעולם ה-NLP, מתוך
              יחס אישי, חום וכבוד עמוק לכל סיפור. אני כאן כדי ללכת איתכם — לא במקומכם — בדרך אל עצמכם.
            </p>
          </div>

          <div className="mt-2 grid gap-4 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-secondary/60 p-4">
                <h3 className="mb-1 font-serif text-base font-medium text-foreground">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
