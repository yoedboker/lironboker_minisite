'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-card py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-medium uppercase tracking-wide text-primary">יצירת קשר</span>
          <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            הצעד הראשון מתחיל כאן
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            אתם מוזמנים להשאיר פרטים ואחזור אליכם בהקדם לתיאום פגישת היכרות. אין צורך להתלבט —
            כל שאלה לגיטימית, ואני כאן כדי להקשיב.
          </p>

          <div className="mt-2 flex flex-col gap-4">
            <a href="tel:0502165166" className="flex items-center gap-3 text-foreground">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Phone className="h-5 w-5" />
              </span>
              050-2165166
            </a>
            <a href="mailto:lironnokrian@gmail.com" className="flex items-center gap-3 text-foreground">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Mail className="h-5 w-5" />
              </span>
              lironnokrian@gmail.com
            </a>
            <div className="flex items-center gap-3 text-foreground">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              רחוב הזית 12, תל אביב · וגם מקוון
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm md:p-8">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-7 w-7" />
              </span>
              <h3 className="font-serif text-xl font-medium text-foreground">תודה שפניתם!</h3>
              <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
                קיבלתי את פנייתכם ואחזור אליכם בהקדם האפשרי. שיהיה לכם יום נעים.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  שם מלא
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="rounded-xl border border-input bg-card px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="איך קוראים לכם?"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    טלפון
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="rounded-xl border border-input bg-card px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="050-000-0000"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    אימייל
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="rounded-xl border border-input bg-card px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  מה תרצו לשתף?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="resize-none rounded-xl border border-input bg-card px-4 py-2.5 text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="כמה מילים על מה שמביא אתכם (לא חובה)"
                />
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full rounded-full">
                שליחת הפנייה
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                הפרטים שלכם נשמרים בדיסקרטיות מלאה ולא מועברים לאף גורם.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
