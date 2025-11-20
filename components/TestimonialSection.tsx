import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'NovaPulse rewired how we run revenue. Playbooks adapt to every signal, and within six weeks our activation rate jumped 41%.',
    name: 'Elena Ramirez',
    title: 'Chief Growth Officer, LumenAI'
  },
  {
    quote:
      'The platform gave our sellers a live compass. Forecast calls now take 15 minutes, and they end with every leader aligned on the same data.',
    name: 'Marcus Liu',
    title: 'VP Sales, Horizon Analytics'
  },
  {
    quote:
      'NovaPulse unified teams that were operating in silos. The AI copilots are like revenue ops teammates who never sleep.',
    name: 'Priya Desai',
    title: 'Head of Revenue Operations, StellarPay'
  }
];

export function TestimonialSection() {
  return (
    <section className="bg-slate-950" id="testimonials">
      <div className="mx-auto max-w-6xl px-6 py-24 text-white">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-center">
          <div className="max-w-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-300">Outcomes</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Teams who run on NovaPulse never go back
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Customer-obsessed teams use NovaPulse to orchestrate every moment of the journey. They close with clarity, expand with confidence, and keep customers loyal.
            </p>
            <a
              href="https://cal.com"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-primary-500/30 transition hover:bg-slate-100"
            >
              Talk to a strategist
            </a>
          </div>
          <div className="grid flex-1 gap-8">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="card-glow rounded-3xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur"
              >
                <Quote className="h-8 w-8 text-primary-300" />
                <blockquote className="mt-6 text-lg leading-8 text-slate-100">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-primary-200">
                  {testimonial.name}
                  <span className="block text-xs font-normal uppercase tracking-wide text-slate-400">
                    {testimonial.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
