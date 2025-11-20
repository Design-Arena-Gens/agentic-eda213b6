import { Brain, Compass, Layers, LineChart, Sparkles, Workflow } from 'lucide-react';

const features = [
  {
    title: 'Signals that predict intent',
    description:
      'Blend customer health, product usage, and market signals to surface the highest intent accounts before your competitors do.',
    icon: Brain,
    badge: 'Predictive Insights'
  },
  {
    title: 'Orchestrate every touchpoint',
    description:
      'Automate personalized outreach across email, product, and success channels with playbooks that update themselves.',
    icon: Workflow,
    badge: 'Journey Automation'
  },
  {
    title: 'Dynamic revenue compass',
    description:
      'Guide teams with goal-aware dashboards, pipeline heatmaps, and scenario planning that updates in real time.',
    icon: Compass,
    badge: 'Growth Alignment'
  },
  {
    title: 'Unified operations layer',
    description:
      'Connect Salesforce, HubSpot, Segment, and 40+ tools to sync data, resolve conflicts, and ship changes safely.',
    icon: Layers,
    badge: 'Integrations'
  },
  {
    title: 'AI copilots for every team',
    description:
      'Give marketing, sales, and success assistants that summarize calls, draft campaigns, and coach reps on the next move.',
    icon: Sparkles,
    badge: 'Team Copilots'
  },
  {
    title: 'Revenue command center',
    description:
      'Get a live view of conversion, expansion, and retention with forecasting that adapts as your market shifts.',
    icon: LineChart,
    badge: 'Intelligence'
  }
];

export function FeatureGrid() {
  return (
    <section className="bg-white" id="product">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary-500">Platform</p>
          <h2 className="section-heading mt-6">
            Everything you need to navigate the new growth era
          </h2>
          <p className="section-subtitle">
            NovaPulse unifies intelligence, orchestration, and coaching so your team can spot opportunity, automate execution, and grow revenue with clarity.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card-glow flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"
            >
              <div className="flex items-center gap-3 text-sm font-semibold text-primary-600">
                <feature.icon className="h-5 w-5" />
                {feature.badge}
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
