import { useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  FileText,
  Globe2,
  Layers3,
  LockKeyhole,
  Mail,
  MapPin,
  Network,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'AI Agents', href: '#ai-agents' },
  { label: 'Software', href: '#software' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const agentCapabilities = [
  'Codebase understanding',
  'Pull request preparation',
  'Automated test generation',
  'Technical documentation',
  'Internal support agents',
  'Research and analysis agents',
  'Business process agents',
  'Data extraction workflows',
  'Report generation',
  'Customer service assistance',
  'Compliance workflow support',
  'Knowledge retrieval',
  'Task planning and execution',
  'Multi-agent collaboration',
  'Workflow monitoring',
]

const agentSolutions = [
  {
    icon: Code2,
    title: 'AI Coding Agents',
    description:
      'Repository-aware development agents that assist with code generation, refactoring, debugging, test writing, documentation, review preparation, and delivery workflows.',
  },
  {
    icon: Workflow,
    title: 'Agentic Workflow Automation',
    description:
      'Multi-step agents that follow business rules, retrieve knowledge, prepare reports, trigger actions, and coordinate work between people and systems.',
  },
  {
    icon: Network,
    title: 'Team-Scale Agent Deployment',
    description:
      'AI agents designed for real organisational use across global teams, engineering groups, operations, analysis, support, quality assurance, and internal documentation workflows.',
  },
  {
    icon: FileText,
    title: 'Internal Knowledge Agents',
    description:
      'Assistants that work with policies, operating procedures, product knowledge, technical manuals, and structured business data for context-aware support.',
  },
  {
    icon: ShieldCheck,
    title: 'Human-in-the-Loop Control',
    description:
      'Approval steps, review checkpoints, audit trails, and escalation paths for sensitive workflows that need accountability and oversight.',
  },
  {
    icon: Layers3,
    title: 'Industry-Specific Agents',
    description:
      'Custom AI workflows tailored to industry terminology, documents, processes, rules, customer journeys, and operational constraints.',
  },
]

const softwareServices = [
  'Custom web applications',
  'Internal business platforms',
  'AI-enabled SaaS products',
  'Automation dashboards',
  'API integrations',
  'Data processing tools',
  'Developer tooling',
  'Workflow management systems',
  'Legacy process modernisation',
  'MVP design and development',
  'Cloud-ready application architecture',
  'Frontend and backend engineering',
]

const industries = [
  {
    title: 'Software & Technology',
    description:
      'AI coding agents, repository analysis, test automation, engineering documentation, release support, and developer workflow acceleration.',
  },
  {
    title: 'Professional Services',
    description:
      'Document review, client onboarding, research support, proposal generation, internal knowledge assistants, and workflow automation.',
  },
  {
    title: 'Finance & Accounting',
    description:
      'Report preparation, data extraction, compliance workflow support, client communication assistance, and operational automation.',
  },
  {
    title: 'Real Estate & Property',
    description:
      'Lead qualification, property document processing, inspection workflows, client communication, and internal task automation.',
  },
  {
    title: 'Retail & E-commerce',
    description:
      'Customer support agents, product content generation, inventory workflow support, sales analysis, and operational dashboards.',
  },
  {
    title: 'Education & Training',
    description:
      'Learning assistants, administrative automation, content preparation, student support workflows, and knowledge management systems.',
  },
  {
    title: 'Logistics & Operations',
    description:
      'Scheduling support, process monitoring, exception handling, reporting workflows, and coordination between internal systems.',
  },
  {
    title: 'Healthcare Administration',
    description:
      'Administrative workflow support, document handling, knowledge assistance, appointment-related processes, and internal operational tools.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We map your business goals, operational constraints, team workflows, data sources, and success criteria.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'We define agent behaviour, software architecture, user experience, integrations, permissions, and review points.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'We develop the application, AI workflow, automation logic, interfaces, and integration layers using maintainable engineering practices.',
  },
  {
    step: '04',
    title: 'Deploy',
    description:
      'We support rollout, testing, documentation, team onboarding, and controlled production use.',
  },
  {
    step: '05',
    title: 'Improve',
    description:
      'We monitor performance, refine workflows, expand capabilities, and adapt the system as your organisation changes.',
  },
]

const useCases = [
  'Engineering teams using AI agents to analyse codebases, prepare changes, write tests, and maintain documentation.',
  'Operations teams using workflow agents to coordinate repetitive tasks, prepare reports, and reduce manual handoffs.',
  'Customer-facing teams using knowledge agents to respond faster and maintain consistent service quality.',
  'Management teams using analysis agents to summarise information, compare options, and support decision-making.',
  'Industry teams using domain-specific agents tailored to their processes, terminology, rules, and documents.',
]

const reasons = [
  {
    title: 'Practical AI Engineering',
    description:
      'We focus on AI systems that perform useful work inside real business processes, not demonstrations that fail outside controlled environments.',
  },
  {
    title: 'Customisation First',
    description:
      'Every organisation has different workflows, tools, documents, risks, and goals. We design around your operating model.',
  },
  {
    title: 'Software Development Depth',
    description:
      'Our AI solutions are supported by strong software engineering, allowing us to build complete applications, integrations, dashboards, and internal platforms.',
  },
  {
    title: 'Scalable Team Adoption',
    description:
      'We design systems that can be used by teams, departments, and external company personnel at scale with clear workflows and consistent behaviour.',
  },
  {
    title: 'Business-Focused Delivery',
    description:
      'We translate AI capability into measurable business outcomes: faster delivery, lower manual workload, improved consistency, and better access to knowledge.',
  },
  {
    title: 'Long-Term Improvement',
    description:
      'AI systems improve when they are monitored, refined, and extended. We support ongoing iteration after launch.',
  },
]

const controls = [
  'Role-aware workflows',
  'Human approval checkpoints',
  'Clear escalation paths',
  'Operational documentation',
  'Controlled deployment',
  'Data access planning',
  'Usage monitoring',
  'Quality review loops',
]

function App() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    projectType: '',
    message: '',
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(
      `Project enquiry from ${form.name || 'website visitor'}`,
    )
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Company: ${form.company}`,
        `Email: ${form.email}`,
        `Project Type: ${form.projectType}`,
        '',
        'Message:',
        form.message,
      ].join('\n'),
    )

    window.location.href = `mailto:info@skynova.com.au?subject=${subject}&body=${body}`
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="brand-mark flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="brand-name block text-sm font-bold tracking-normal">
                Sky Nova
              </span>
              <span className="block text-xs text-muted-foreground">
                Technologies PTY LTD
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button asChild className="hidden sm:inline-flex">
            <a href="#contact">
              Contact
              <ArrowRight />
            </a>
          </Button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-shell overflow-hidden border-b border-white/10">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
            <div className="relative z-10 flex flex-col justify-center">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-2 text-sm font-medium text-white/75 shadow-sm backdrop-blur">
                <Building2 className="h-4 w-4 text-primary" />
                Australian technology company · Global delivery · ABN 90 686 255 309
              </div>
              <h1 className="max-w-4xl text-4xl font-bold tracking-normal text-white sm:text-5xl lg:text-6xl">
                Custom AI Agents and Software Systems for Modern Enterprises
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
                We design, build, and operate intelligent AI agents, developer
                automation platforms, and custom software workflows that help
                teams move faster across engineering, operations, finance,
                customer service, and industry-specific business processes.
                From Melbourne, we support organisations and distributed teams
                worldwide.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-slate-950 hover:bg-white/90">
                  <a href="#contact">
                    Start a Project
                    <ArrowRight />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="hero-secondary-button border-white/30 bg-white/10 text-sky-50 hover:bg-white/16 hover:text-white"
                >
                  <a href="#ai-agents">
                    Explore AI Solutions
                    <Bot />
                  </a>
                </Button>
              </div>
              <div className="mt-8 grid gap-3 text-sm font-medium text-foreground sm:grid-cols-3">
                {['Global AI Agent Operations', 'Custom Software Development', 'Enterprise Workflow Automation'].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-3 text-white/85 backdrop-blur"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                      <span>{item}</span>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="console-panel relative z-10 min-h-[520px] overflow-hidden rounded-lg border border-white/15 p-6 text-background shadow-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(45,212,191,0.16),transparent_35%),linear-gradient(225deg,rgba(59,130,246,0.26),transparent_42%)]" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-white/15 pb-5">
                  <div>
                    <p className="text-sm text-white/60">Agent Operations Console</p>
                    <h2 className="mt-1 text-xl font-semibold text-white">
                      Global multi-agent delivery workflow
                    </h2>
                  </div>
                  <span className="rounded-md bg-emerald-400 px-3 py-1 text-xs font-bold text-slate-950">
                    LIVE
                  </span>
                </div>

                <div className="mt-6 grid gap-4">
                  {[
                    ['Repository analysis', 'Scanning architecture, tests, and delivery standards'],
                    ['Workflow planning', 'Preparing task sequence, controls, and review points'],
                    ['Implementation support', 'Generating code, documentation, and validation steps'],
                    ['Human approval', 'Routing high-impact actions through team checkpoints'],
                  ].map(([title, description], index) => (
                    <div
                      key={title}
                      className="rounded-md border border-white/10 bg-white/[0.06] p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-sm font-bold text-slate-950">
                          {index + 1}
                        </span>
                        <div>
                          <h3 className="font-semibold text-white">{title}</h3>
                          <p className="mt-1 text-sm leading-6 text-white/65">
                            {description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto rounded-md border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-white/60">Enterprise agent coverage</p>
                      <p className="mt-1 text-3xl font-bold text-white">15+</p>
                    </div>
                    <p className="max-w-xs text-sm leading-6 text-white/65">
                      AI capabilities for software delivery, knowledge work,
                      operations, reporting, and customer-facing support across
                      international teams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-grid">
            <div>
              <p className="eyebrow">Company Overview</p>
              <h2 className="section-title">
                Technology Built Around Real Business Workflows
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                Sky Nova Technologies PTY LTD is an Australian technology company
                based in Melbourne. We help organisations design, implement, and
                scale custom AI agents and software systems that fit the way their
                teams actually work, whether they operate locally, nationally, or
                across global markets.
              </p>
              <p>
                Our work combines AI agent orchestration, software engineering,
                business process automation, and practical deployment support.
                Instead of offering generic tools, we build tailored systems that
                integrate with existing workflows, internal knowledge, data
                sources, development environments, and operational processes for
                distributed teams and international business operations.
              </p>
            </div>
          </div>
        </section>

        <section id="ai-agents" className="section bg-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="eyebrow">AI Agent Solutions</p>
              <h2 className="section-title">Custom AI Agents for Enterprise Workflows</h2>
              <p className="section-copy">
                We build AI agents that can reason, execute tasks, collaborate
                with teams, and operate across complex business environments.
                Similar in concept to modern AI-assisted developer environments,
                our agents are customised around internal repositories,
                engineering standards, deployment processes, and review
                requirements for companies operating in Australia and worldwide.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {agentSolutions.map((solution) => (
                <Card key={solution.title} className="h-full">
                  <CardHeader>
                    <solution.icon className="h-7 w-7 text-primary" />
                    <CardTitle className="text-xl">{solution.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-7">
                      {solution.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-10 rounded-lg border border-border bg-background p-6 lg:p-8">
              <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    Agent capability coverage
                  </h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    Our systems can be assembled into custom workflows for
                    engineering, operations, knowledge work, reporting, support,
                    and industry-specific processes.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {agentCapabilities.map((capability) => (
                    <div key={capability} className="flex items-start gap-2 text-sm">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-foreground">{capability}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="software" className="section">
          <div className="section-grid">
            <div>
              <p className="eyebrow">Software Development</p>
              <h2 className="section-title">
                Software Development Built for AI-Enabled Businesses
              </h2>
              <p className="section-copy">
                Beyond AI agents, we provide full-cycle software development
                services for organisations that need reliable, scalable, and
                maintainable digital systems.
              </p>
            </div>
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {softwareServices.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 text-sm font-medium"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {service}
                  </div>
                ))}
              </div>
              <p className="mt-6 leading-8 text-muted-foreground">
                Our software delivery approach focuses on practical business
                outcomes: clear requirements, robust architecture, clean user
                experience, maintainable code, and systems that can evolve as
                your organisation grows.
              </p>
            </div>
          </div>
        </section>

        <section id="industries" className="section bg-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Industry Solutions</p>
              <h2 className="section-title">AI Workflows Across Industries</h2>
              <p className="section-copy">
                We design AI workflows for different industries, adapting the
                agent behaviour, software interface, document handling, and
                automation rules to each operating environment.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {industries.map((industry) => (
                <Card key={industry.title} className="h-full">
                  <CardHeader>
                    <Globe2 className="h-6 w-6 text-primary" />
                    <CardTitle>{industry.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-7">
                      {industry.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Delivery Process</p>
              <h2 className="section-title">
                How We Build Reliable AI and Software Systems
              </h2>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-5">
              {processSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <span className="text-sm font-bold text-primary">{item.step}</span>
                  <h3 className="mt-4 text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dark-band section text-background">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
            <div>
              <p className="inverse-eyebrow">Enterprise Use Cases</p>
              <h2 className="inverse-title">
                Where Our AI Agents Create Immediate Value
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/68">
                Our agents are built for production workflows, distributed teams,
                and measurable operational outcomes across global business
                environments.
              </p>
            </div>
            <div className="grid gap-4">
              {useCases.map((useCase) => (
                <div
                  key={useCase}
                  className="use-case-item flex gap-4 rounded-lg border border-white/10 bg-white/[0.07] p-5"
                >
                  <Cpu className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
                  <p className="leading-7 text-white/75">{useCase}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="eyebrow">Why Sky Nova</p>
              <h2 className="section-title">Why Work With Sky Nova Technologies</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {reasons.map((reason) => (
                <Card key={reason.title}>
                  <CardHeader>
                    <Rocket className="h-6 w-6 text-primary" />
                    <CardTitle>{reason.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-7">
                      {reason.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-surface">
          <div className="section-grid">
            <div>
              <p className="eyebrow">Control & Governance</p>
              <h2 className="section-title">Built With Enterprise Control in Mind</h2>
              <p className="section-copy">
                AI adoption requires more than model access. We help
                organisations design practical controls around permissions,
                review steps, data handling, auditability, and human oversight.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {controls.map((control) => (
                <div
                  key={control}
                  className="flex items-center gap-3 rounded-md border border-border bg-background px-4 py-4"
                >
                  <LockKeyhole className="h-4 w-4 text-primary" />
                  <span className="font-medium text-foreground">{control}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="section-title">Contact Sky Nova Technologies</h2>
              <p className="section-copy">
                Tell us about your AI agent, software development, or workflow
                automation requirements. We will help you identify a practical
                path from idea to production for local, national, or global
                deployment.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-lg border border-border bg-card p-5">
                  <h3 className="font-semibold text-foreground">
                    Sky Nova Technologies PTY LTD
                  </h3>
                  <p className="mt-1 text-muted-foreground">ABN: 90 686 255 309</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-5">
                  <div className="flex gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h3 className="font-semibold text-foreground">Address</h3>
                      <p className="mt-1 leading-7 text-muted-foreground">
                        Level 24, 570 Bourke Street
                        <br />
                        Melbourne VIC 3000, Australia
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href="mailto:info@skynova.com.au"
                    className="rounded-lg border border-border bg-card p-5 transition hover:border-primary"
                  >
                    <Mail className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-semibold text-foreground">Email</h3>
                    <p className="mt-1 text-muted-foreground">info@skynova.com.au</p>
                  </a>
                  <a
                    href="tel:+61499708933"
                    className="rounded-lg border border-border bg-card p-5 transition hover:border-primary"
                  >
                    <Phone className="h-5 w-5 text-primary" />
                    <h3 className="mt-3 font-semibold text-foreground">Phone</h3>
                    <p className="mt-1 text-muted-foreground">(+61) 499 708 933</p>
                  </a>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Project Enquiry</CardTitle>
                <CardDescription>
                  This static form prepares an email using your local mail client.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-medium">
                      Name
                      <Input
                        value={form.name}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            name: event.target.value,
                          }))
                        }
                        placeholder="Your name"
                      />
                    </label>
                    <label className="grid gap-2 text-sm font-medium">
                      Company
                      <Input
                        value={form.company}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            company: event.target.value,
                          }))
                        }
                        placeholder="Company name"
                      />
                    </label>
                  </div>
                  <label className="grid gap-2 text-sm font-medium">
                    Email
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      placeholder="name@company.com"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Project Type
                    <Input
                      value={form.projectType}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          projectType: event.target.value,
                        }))
                      }
                      placeholder="AI agent, software platform, workflow automation"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Message
                    <Textarea
                      value={form.message}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          message: event.target.value,
                        }))
                      }
                      placeholder="Tell us what you want to build or automate."
                    />
                  </label>
                  <Button type="submit" size="lg" className="mt-2 w-full sm:w-fit">
                    Prepare Email
                    <Mail />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Sky Nova Technologies PTY LTD
            </h2>
            <p className="mt-2 text-sm text-white/60">ABN 90 686 255 309</p>
            <p className="mt-4 max-w-xl leading-7 text-white/65">
              Custom AI agents, software development, and enterprise workflow
              automation from Melbourne, Australia.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-3 md:justify-end">
            {navItems.slice(1).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md border border-white/10 px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-white/50">
          © 2026 Sky Nova Technologies PTY LTD. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
