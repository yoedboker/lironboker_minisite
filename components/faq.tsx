'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

const faqs = [
  {
    q: 'כמה זמן נמשך תהליך טיפולי?',
    a: 'אין תשובה אחת נכונה — משך הטיפול משתנה מאדם לאדם ותלוי במטרות ובקצב האישי. יש מי שמוצא מענה בכמה מפגשים, ויש מי שבוחר בליווי ארוך יותר. נדבר על כך יחד כבר בפגישות הראשונות.',
  },
  {
    q: 'מה קורה בפגישת ההיכרות?',
    a: 'הפגישה הראשונה מוקדשת להיכרות: תספרו לי מה מביא אתכם, נבין יחד מה אתם מחפשים, ותוכלו להתרשם מהאווירה ומהדרך שלי. אין שום התחייבות — זו הזדמנות לבדוק אם נכון לכם להמשיך.',
  },
  {
    q: 'האם הטיפול נשמר בסודיות?',
    a: 'בהחלט. כל מה שנאמר בחדר הטיפול חסוי לחלוטין ונשמר בדיסקרטיות מלאה, בהתאם לכללי האתיקה המקצועיים.',
  },
  {
    q: 'האם אפשר לקבל טיפול מקוון?',
    a: 'כן. אני מציעה מפגשים פרונטליים בקליניקה וגם מפגשים מקוונים בזום, בהתאם למה שנוח ומתאים לכם. הטיפול המקוון יעיל ואיכותי לא פחות.',
  },
  {
    q: 'איך יודעים אם זה הזמן לפנות לטיפול?',
    a: 'אין צורך להיות במשבר כדי לפנות לטיפול. אם אתם מרגישים תקיעות, עומס רגשי, בדידות או פשוט רצון להכיר את עצמכם טוב יותר — זו סיבה מספיק טובה. אתם מוזמנים לפנות ונבדוק יחד.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">שאלות נפוצות</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            כל מה שרציתם לדעת
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-border/60 bg-card"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-right"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base font-medium text-foreground md:text-lg">
                    {item.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-pretty leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
