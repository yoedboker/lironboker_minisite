import { Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      'הגעתי בתקופה מאוד קשה, ולירון ידעה לפגוש אותי בדיוק במקום שבו הייתי. לראשונה הרגשתי שמישהי באמת מקשיבה. התהליך שינה לי את החיים.',
    name: 'ל׳',
    detail: 'מטופלת, בת 34',
  },
  {
    quote:
      'המרחב שלירון יוצרת הוא בטוח וחם. יצאתי מכל פגישה עם קצת יותר הבנה ועם כלים שאני משתמש בהם עד היום.',
    name: 'א׳',
    detail: 'מטופל, בן 41',
  },
  {
    quote:
      'החום, הרגישות והמקצועיות של לירון עשו לי הבדל אמיתי. היא ליוותה אותי בסבלנות אינסופית ובלי שיפוט. אני אסירת תודה.',
    name: 'ר׳',
    detail: 'מטופלת, בת 28',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-primary/5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">מטופלים מספרים</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            מילים חמות מהלב
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
            >
              <Quote className="mb-4 h-8 w-8 text-accent" />
              <blockquote className="text-pretty leading-relaxed text-foreground">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-serif text-primary">
                  {t.name}
                </span>
                <span className="text-sm text-muted-foreground">{t.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
