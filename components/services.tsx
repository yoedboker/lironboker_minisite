import { Cloud, Users, Leaf, Compass, HeartHandshake, Moon } from 'lucide-react'

const services = [
  {
    icon: Cloud,
    title: 'חרדה ולחץ',
    text: 'התמודדות עם חרדות, מתח ותחושת הצפה — ולמידת דרכים להרגיע את הגוף והנפש.',
  },
  {
    icon: Moon,
    title: 'דיכאון ומצבי רוח',
    text: 'ליווי ברגעים של עצב, ריקנות או תקיעות, ומציאת מחדש של משמעות ותקווה.',
  },
  {
    icon: HeartHandshake,
    title: 'משברים ואובדן',
    text: 'תמיכה בתקופות של פרידה, אבל או שינוי גדול, ובניית חוסן להתמודדות.',
  },
  {
    icon: Users,
    title: 'קשיים ביחסים',
    text: 'הבנת דפוסים בזוגיות, במשפחה ובחברויות, ולמידה לתקשר בצורה בריאה יותר.',
  },
  {
    icon: Compass,
    title: 'זהות ומשמעות',
    text: 'התלבטויות בצמתים של חיים, חיפוש כיוון ובירור מה באמת חשוב לכם.',
  },
  {
    icon: Leaf,
    title: 'צמיחה אישית',
    text: 'העמקת ההיכרות עם עצמכם, חיזוק הביטחון ומימוש הפוטנציאל הטמון בכם.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">תחומי טיפול</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            במה אני יכולה ללוות אתכם
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            כל תהליך הוא ייחודי. הנה כמה מהתחומים שבהם אני פוגשת מטופלים ומטופלות — תמיד מתוך התאמה
            אישית לצרכים שלכם.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-border/60 bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mb-2 font-serif text-lg font-medium text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
