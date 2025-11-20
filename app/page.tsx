import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react';
import { FeatureGrid } from '@/components/FeatureGrid';
import { Footer } from '@/components/Footer';
import { LogoCloud } from '@/components/LogoCloud';
import { Metrics } from '@/components/Metrics';
import { Navbar } from '@/components/Navbar';
import { TestimonialSection } from '@/components/TestimonialSection';

const highlights = [
  'Unified revenue intelligence',
  'AI copilots across every team',
  'Orchestrate journeys in real time'
];

const steps = [
  {
    title: 'Discover momentum gaps',
    description:
      'Sync your CRM, product telemetry, and marketing data. NovaPulse reveals churn risk, expansion signals, and pipeline friction in minutes.'
  },
  {
    title: 'Automate the perfect next move',
    description:
      'Deploy AI-suggested playbooks that adjust outreach, align teams, and remove manual steps so customers experience cohesive journeys.'
  },
  {
    title: 'Accelerate sustainable growth',
    description:
      'Measure impact with live dashboards, scenario planning, and weekly recommendations that strengthen compounding revenue.'
  }
];

const faqs = [
  {
    question: 'How fast can we get started?',
    answer:
      'Most teams launch within 21 days. We guide onboarding, migrate playbooks, and calibrate scoring so your team is productive from day one.'
  },
  {
    question: 'Does NovaPulse integrate with our stack?',
    answer:
      'Yes. We support Salesforce, HubSpot, Marketo, Segment, Snowflake, Slack, Gong, and 40+ go-to-market systems with bi-directional sync.'
  },
  {
    question: 'Which teams benefit most?',
    answer:
      'Marketing, sales, customer success, and product growth teams rely on NovaPulse to share context, automate next steps, and make confident decisions.'
  },
  {
    question: 'How does pricing work?',
    answer:
      'Pricing scales with the size of your revenue organization. Plans start at $2,400/mo and include AI copilots, orchestration, and insights.'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden" id="hero">
          <div className="hero-gradient absolute inset-0"></div>
          <div className="relative mx-auto max-w-6xl px-6 pb-32 pt-24">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="inline-flex items-center gap-3 rounded-full border border-primary-200 bg-white/80 px-4 py-2 text-sm font-semibold text-primary-600 shadow-sm">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-primary-500"></span>
                  Introducing the intelligent growth platform
                </div>
                <h1 className="mt-8 text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                  Illuminate every path to revenue momentum
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  NovaPulse unifies data, AI, and automation so your team can spot intent earlier, orchestrate personal journeys, and sustain growth in any market cycle.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="https://cal.com"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600"
                  >
                    Book a live session
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#demo"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:border-primary-500 hover:text-primary-600"
                  >
                    <Play className="h-4 w-4" />
                    Watch product tour
                  </a>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-primary-500" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="grid-overlay absolute inset-0 rounded-3xl"></div>
                <div className="relative z-10 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-primary-500/20 backdrop-blur">
                  <div className="flex flex-col gap-6">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-500">
                        Command center
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold text-slate-900">Signals that never sleep</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Stream live product usage, intent data, and feedback loops into a single control plane that highlights the moves your team should make next.
                      </p>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-slate-50/80 p-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Pipeline health
                        </p>
                        <p className="mt-1 text-2xl font-semibold text-slate-900">+23% week over week</p>
                      </div>
                      <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-600">
                        Surge
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[1, 2, 3, 4].map((index) => (
                        <div key={index} className="rounded-xl border border-slate-200 bg-white p-4">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Playbook {index}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-slate-800">
                            {['Activate new trials', 'Rescue churn risk', 'Expand champions', 'Upsell AI add-on'][index - 1]}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">Updated 3m ago by Copilot</p>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Forecast confidence
                      </p>
                      <div className="mt-2 flex items-end gap-4">
                        <div className="flex h-24 w-full items-end gap-2">
                          {[60, 75, 90, 82, 94].map((value, i) => (
                            <div key={value} className="flex h-full w-full flex-col justify-end">
                              <span
                                className="mx-auto block w-full rounded-full bg-primary-500"
                                style={{ height: `${value}%` }}
                              ></span>
                              <span className="mt-2 text-xs font-medium text-slate-500">
                                {['Q1', 'Q2', 'Q3', 'Q4', 'FY'][i]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <LogoCloud />
        <FeatureGrid />
        <Metrics />
        <section className="bg-white" id="journey">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-500">
                Journey design
              </p>
              <h2 className="section-heading mt-6">
                Launch experiences that align everyone on the same signal
              </h2>
              <p className="section-subtitle">
                We combine adaptive scoring, shared triggers, and AI-recommended actions so every moment feels cohesive to your customers and your teams stay in lockstep.
              </p>
            </div>
            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="relative flex flex-col rounded-3xl border border-slate-200 bg-slate-50/70 p-8"
                >
                  <span className="absolute -top-4 left-8 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-lg font-semibold text-white shadow-lg shadow-primary-500/30">
                    {index + 1}
                  </span>
                  <h3 className="mt-8 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-4 text-base leading-7 text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <TestimonialSection />
        <section className="bg-white" id="pricing">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-16 lg:grid-cols-2">
              <div className="space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-500">Pricing</p>
                <h2 className="section-heading">
                  Tailored plans for teams that refuse to slow down
                </h2>
                <p className="section-subtitle">
                  Choose growth-tier packaging with AI copilots, automation, and revenue intelligence included. Expansion happens modularly as you scale teams or regions.
                </p>
                <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-semibold text-slate-900">$2,400</span>
                    <span className="text-sm font-semibold uppercase tracking-wide text-slate-500">per month</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-600">
                    All core modules, dedicated revenue scientist, unlimited experiments, and premium support included.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary-500" />
                      AI copilots for marketing, sales, and success
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary-500" />
                      Unlimited automation playbooks & live testing
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary-500" />
                      SOC 2 Type II security & enterprise SLAs
                    </li>
                  </ul>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl" id="cta">
                <h3 className="text-2xl font-semibold text-slate-900">
                  Experience NovaPulse in a tailored strategy session
                </h3>
                <p className="mt-3 text-base text-slate-600">
                  Tell us about your goals and we will assemble a live demonstration with your data connected. No slides, just outcomes.
                </p>
                <form className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Jordan Daniels"
                      className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-primary-500 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                      Work email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="jordan@company.com"
                      className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-primary-500 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="team" className="text-sm font-semibold text-slate-700">
                      Team priority
                    </label>
                    <select
                      id="team"
                      name="team"
                      className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-primary-500 focus:ring-primary-500"
                    >
                      <option>Pipeline acceleration</option>
                      <option>Expansion revenue</option>
                      <option>Retention & success</option>
                      <option>Operations & governance</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                      What sparked your interest?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Share metrics you want to move or challenges your team faces."
                      className="mt-2 w-full rounded-2xl border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-primary-500 focus:ring-primary-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:bg-primary-600"
                  >
                    Request session
                  </button>
                  <p className="text-xs text-slate-500">
                    By submitting this form you agree to receive communications about NovaPulse. You can unsubscribe anytime.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-slate-50" id="support">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="grid gap-16 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-500">FAQ</p>
                <h2 className="section-heading mt-6">Answers before you ask</h2>
                <p className="section-subtitle">
                  We built NovaPulse with the belief that every go-to-market team deserves clarity. Here are the questions new partners ask us the most.
                </p>
              </div>
              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div key={faq.question} className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h3 className="text-lg font-semibold text-slate-900">{faq.question}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
