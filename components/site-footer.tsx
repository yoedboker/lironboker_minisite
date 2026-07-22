const links = [
  { label: 'אודות', href: '#about' },
  { label: 'תחומי טיפול', href: '#services' },
  { label: 'המלצות', href: '#testimonials' },
  { label: 'שאלות נפוצות', href: '#faq' },
  { label: 'צור קשר', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 text-center md:flex-row md:justify-between md:text-right">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-lg text-primary-foreground">
            ל
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-medium text-foreground">לירון בוקר</span>
            <span className="text-xs text-muted-foreground">טיפול רגשי בתנועה ומחול · מאסטר NLP</span>
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border/40 py-4">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} לירון בוקר · כל הזכויות שמורות
        </p>
      </div>
    </footer>
  )
}
