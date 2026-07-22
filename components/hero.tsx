import Image from 'next/image'
import { Heart, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm text-secondary-foreground">
            <Sparkles className="h-4 w-4" />
            ריפוי רגשי דרך תנועה, מחול ו-NLP
          </span>
          <h1 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl lg:text-6xl">
            כל שינוי מתחיל
            <br />
            מתוך הקשבה אמיתית
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            אני לירון בוקר, מטפלת רגשית בתנועה ובמחול ומאסטר NLP. אני מזמינה אתכם למרחב חם ומכיל שבו
            הגוף, התנועה והמילים נפגשים — כדי להתבונן פנימה, להשתחרר ולצעוד לעבר חיים מלאים יותר, בקצב שלכם.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full">
              <a href="#contact">לקביעת פגישת היכרות</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent">
              <a href="#services">לתחומי הטיפול</a>
            </Button>
          </div>
          <div className="mt-2 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-primary" />
              מעל 15 שנות ניסיון
            </span>
            <span className="h-4 w-px bg-border" />
            <span>טיפול פרונטלי ומקוון</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-6 -top-6 hidden h-40 w-40 rounded-full bg-accent/40 blur-2xl md:block" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border/60 shadow-xl">
            <Image
              src="/therapist-portrait.png"
              alt="לירון בוקר, מטפלת רגשית בתנועה ובמחול ומאסטר NLP"
              width={640}
              height={760}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
