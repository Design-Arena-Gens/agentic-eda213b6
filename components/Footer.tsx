const footerLinks = [
  {
    title: 'Product',
    links: [
      { name: 'Overview', href: '#product' },
      { name: 'Automation', href: '#solutions' },
      { name: 'Integrations', href: '#integrations' },
      { name: 'Security', href: '#security' }
    ]
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Press', href: '#press' },
      { name: 'Contact', href: '#cta' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Case Studies', href: '#testimonials' },
      { name: 'Blog', href: '#insights' },
      { name: 'Support', href: '#support' },
      { name: 'Status', href: '#status' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white" id="about">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-white">
                NP
              </span>
              <span className="text-lg font-semibold tracking-tight text-slate-900">
                NovaPulse
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-600">
              The growth platform built for high-velocity teams that need clarity, automation, and confidence in every customer touchpoint.
            </p>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-600 transition hover:text-primary-600"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} NovaPulse Labs. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition hover:text-primary-600">
              Privacy
            </a>
            <a href="#" className="transition hover:text-primary-600">
              Terms
            </a>
            <a href="#" className="transition hover:text-primary-600">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
