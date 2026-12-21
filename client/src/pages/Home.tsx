import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleDollarSign,
  Compass,
  Cpu,
  Database,
  GraduationCap,
  Layers3,
  Menu,
  Network,
  Orbit,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
  X,
} from "lucide-react";


const licenseContent = {
  pro: {
    eyebrow: "The complete operating system",
    title: "Nexus PRO",
    copy: "A complete ERP foundation to bring the moving parts of your business into one clearer operating picture.",
    points: ["Distinctive, connected ERP capabilities", "A stronger foundation for day-to-day operations", "Nexus Finance included"],
    icon: Layers3,
  },
  finance: {
    eyebrow: "Included in Nexus PRO",
    title: "Nexus Finance",
    copy: "AI-powered accounting designed to make financial work more informed, more efficient, and ready for thoughtful automation.",
    points: ["Accounting built into the wider ERP", "AI-assisted financial workflows", "Autopilot features for recurring work"],
    icon: CircleDollarSign,
  },
  vertical: {
    eyebrow: "Built around your kind of business",
    title: "Nexus Vertical",
    copy: "A purpose-shaped ERP for a specific business type—available when a suitable vertical fits your industry and needs.",
    points: ["Industry-specific workflow design", "Relevant processes and terminology", "Availability confirmed through discovery"],
    icon: Network,
  },
};

type LicenseKey = keyof typeof licenseContent;

type NavMenuKey = "services" | "solutions" | "approach" | "packages";
type NavLinkItem = { label: string; description: string; href: string; license?: LicenseKey };
type NavGroup = { id: string; title: string; links: NavLinkItem[] };
type NavMenu = {
  key: NavMenuKey;
  label: string;
  kicker: string;
  title: string;
  description: string;
  groups: NavGroup[];
};

const navMenus: NavMenu[] = [
  {
    key: "services",
    label: "Services",
    kicker: "STRATEGY × BUSINESS × GROWTH",
    title: "Find the right lever.",
    description: "Clear advice and practical expertise, connected to the way your business works.",
    groups: [
      { id: "services-advisory", title: "Advisory", links: [
        { label: "Business strategy", description: "Profile, priorities and direction", href: "#service-strategy" },
        { label: "Technology & operations", description: "Systems and processes that fit", href: "#service-technology" },
        { label: "Marketing & growth", description: "Brand, audience and momentum", href: "#service-marketing" },
      ] },
      { id: "services-insight", title: "Insight & innovation", links: [
        { label: "Data analysis", description: "Find meaning in business data", href: "#insight-analysis" },
        { label: "Business problem solving", description: "Explore a specific challenge", href: "#insight-solving" },
        { label: "Virtual R&D", description: "Investigate what could be next", href: "#virtual-rd" },
      ] },
    ],
  },
  {
    key: "solutions",
    label: "Vescio solutions",
    kicker: "SOFTWARE × AI × OPERATIONS",
    title: "Technology with a purpose.",
    description: "Explore Vescio products and tailored technology, then find the fit through discovery.",
    groups: [
      { id: "solutions-nexus", title: "Nexus ERP", links: [
        { label: "Nexus PRO", description: "Complete ERP foundation", href: "#vescio", license: "pro" },
        { label: "Nexus Finance", description: "AI-powered accounting · included in PRO", href: "#vescio", license: "finance" },
        { label: "Nexus Vertical", description: "Industry-specific ERP, when available", href: "#vescio", license: "vertical" },
      ] },
      { id: "solutions-industry", title: "Industry software", links: [
        { label: "Vescio Vector", description: "Sports academies & schools", href: "#vector" },
      ] },
      { id: "solutions-intelligence", title: "Applied intelligence", links: [
        { label: "Agentic AI teams", description: "Deterministic, workflow-specific assistants", href: "#ai" },
        { label: "Data & business solvers", description: "Analysis shaped around your needs", href: "#insight-analysis" },
        { label: "Virtual R&D", description: "Explore a bespoke idea", href: "#virtual-rd" },
      ] },
    ],
  },
  {
    key: "approach",
    label: "Our approach",
    kicker: "LISTEN × PROFILE × BUILD",
    title: "Start with clarity.",
    description: "A considered process that begins with your business—not a preselected product.",
    groups: [
      { id: "approach-discovery", title: "Understand the business", links: [
        { label: "Discovery conversations", description: "Meet, listen and get context", href: "#discovery" },
        { label: "Business profile", description: "Map needs and constraints", href: "#profile" },
      ] },
      { id: "approach-delivery", title: "Find the right next step", links: [
        { label: "Recommendations", description: "Practical options, clearly explained", href: "#recommendations" },
        { label: "Tailored solutions", description: "Build and grow around the plan", href: "#delivery" },
      ] },
    ],
  },
  {
    key: "packages",
    label: "Packages",
    kicker: "CLARIFY × CONNECT × CREATE",
    title: "A starting point, not a box.",
    description: "Illustrative pathways with scope shaped around your priorities after discovery.",
    groups: [
      { id: "packages-consultancy", title: "Consultancy", links: [
        { label: "Business Clarity", description: "Profile, priorities and next steps", href: "#package-clarity" },
      ] },
      { id: "packages-growth", title: "Connected growth", links: [
        { label: "Systems & Growth", description: "Align operations, technology and marketing", href: "#package-systems" },
      ] },
      { id: "packages-innovation", title: "Bespoke innovation", links: [
        { label: "Tailored Innovation", description: "AI, data and virtual R&D pathways", href: "#package-innovation" },
      ] },
    ],
  },
];

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="text-link" href={href}>
      {children}<ArrowRight size={16} aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openNavMenu, setOpenNavMenu] = useState<NavMenuKey | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>("services-advisory");
  const [activeLicense, setActiveLicense] = useState<LicenseKey>("pro");
  const headerRef = useRef<HTMLElement | null>(null);
  const selectedLicense = licenseContent[activeLicense];
  const LicenseIcon = selectedLicense.icon;

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenNavMenu(null);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) closeMenu();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        document.querySelector<HTMLButtonElement>(".mobile-menu-toggle")?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileOpen((open) => !open);
    setOpenNavMenu(null);
  };

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="topline-inner">
          <span className="topline-mark" aria-hidden="true" />
          <span>Strategy, technology &amp; marketing for businesses ready to move forward</span>
          <a href="#first-20">The Founding 20 offer <ArrowUpRight size={13} /></a>
        </div>
      </div>

      <header className="site-header" ref={headerRef}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Modlane Solutions home" onClick={closeMenu}>
            <img src="/assets/modlane-logo.png" alt="Modlane Solutions" />
          </a>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            onClick={toggleMobileMenu}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${mobileOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <div className="nav-links">
              {navMenus.map((menu) => (
                <div key={menu.key} className={`nav-item${openNavMenu === menu.key ? " is-open" : ""}`}>
                  <button
                    className="nav-trigger"
                    type="button"
                    aria-expanded={openNavMenu === menu.key}
                    aria-controls={`mega-menu-${menu.key}`}
                    data-nav-key={menu.key}
                    onClick={() => {
                      setOpenNavMenu((current) => current === menu.key ? null : menu.key);
                      setExpandedMobileGroup(menu.groups[0]?.id ?? null);
                    }}
                  >
                    {menu.label}<ChevronDown size={13} aria-hidden="true" />
                  </button>
                  <div className="mega-menu" id={`mega-menu-${menu.key}`}>
                    <div className="mega-menu-copy">
                      <span className="mega-kicker">{menu.kicker}</span>
                      <h2>{menu.title}</h2>
                      <p>{menu.description}</p>
                      <span className="mega-menu-index">MODLANE / {String(navMenus.findIndex((item) => item.key === menu.key) + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="mega-menu-groups">
                      {menu.groups.map((group) => (
                        <section key={group.id} className={`mega-group${expandedMobileGroup === group.id ? " is-expanded" : ""}`}>
                          <h3 className="mega-group-title">{group.title}<span /></h3>
                          <button
                            className="mobile-group-toggle"
                            type="button"
                            aria-expanded={expandedMobileGroup === group.id}
                            aria-controls={`group-links-${group.id}`}
                            onClick={() => setExpandedMobileGroup((current) => current === group.id ? null : group.id)}
                          >
                            {group.title}<ChevronDown size={14} aria-hidden="true" />
                          </button>
                          <div className="mega-group-links" id={`group-links-${group.id}`}>
                            {group.links.map((link) => (
                              <a
                                key={link.label}
                                className="mega-menu-link"
                                href={link.href}
                                onClick={() => {
                                  if (link.license) setActiveLicense(link.license);
                                  closeMenu();
                                }}
                              >
                                <span><strong>{link.label}</strong><small>{link.description}</small></span>
                                <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                    <aside className="mega-feature">
                      <span className="mega-feature-label"><span /> A THOUGHTFUL FIRST STEP</span>
                      <div className="mega-feature-seal"><span>FIRST</span><strong>20</strong><span>CLIENTS</span></div>
                      <h3>Complimentary consultancy.</h3>
                      <p>For the first 20 Modlane clients. Start with a clear view of your needs and next move.</p>
                      <a href="#first-20" onClick={closeMenu}>Explore the offer <ArrowRight size={14} /></a>
                    </aside>
                  </div>
                </div>
              ))}
            </div>
            <a className="button button-small button-blue nav-cta" href="#first-20" onClick={closeMenu}>
              Start with a conversation <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" />A clearer way forward</div>
            <h1>Better decisions.<br />Better systems.<br /><em>Room to grow.</em></h1>
            <p className="hero-lede">Modlane helps ambitious small and medium businesses turn operational friction into their next advantage—with the right strategy, technology and marketing behind them.</p>
            <div className="hero-actions">
              <a className="button button-blue" href="#first-20">Explore the Founding 20 <ArrowRight size={16} /></a>
              <a className="button button-quiet" href="#vescio">Discover Vescio <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-footnote"><ShieldCheck size={16} /><span>Practical advice first. Solutions shaped around your business.</span></div>
          </div>

          <div className="hero-visual" aria-label="Illustrative business operations dashboard preview">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="dash-window">
              <div className="dash-topbar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>MODLANE / BUSINESS PICTURE</span>
                <span className="dash-topbar-status"><span /> Sample</span>
              </div>
              <div className="dash-body">
                <aside className="dash-rail" aria-hidden="true">
                  <div className="rail-logo"><Orbit size={17} /></div>
                  <BarChart3 size={16} />
                  <Layers3 size={16} />
                  <Workflow size={16} />
                  <Settings2 size={16} />
                </aside>
                <div className="dash-content">
                  <div className="dash-heading-row">
                    <div><span className="micro-label">OVERVIEW</span><h3>Operating picture</h3></div>
                    <span className="period-pill">Illustrative UI <ChevronDown size={12} /></span>
                  </div>
                  <div className="dash-stat-row">
                    <div className="dash-stat"><span>CORE WORKFLOWS</span><strong>Connected</strong><small><span className="positive-dot" /> Across your operation</small></div>
                    <div className="dash-stat"><span>TEAM FOCUS</span><strong>On the work</strong><small>Less process friction</small></div>
                  </div>
                  <div className="chart-card">
                    <div className="chart-card-head"><div><span className="micro-label">BUSINESS MOMENTUM</span><strong>A clearer view, together</strong></div><span className="chart-key"><i /> Areas in focus</span></div>
                    <div className="chart-area">
                      <div className="chart-y-labels"><span>Growth</span><span>Flow</span><span>Clarity</span></div>
                      <svg className="chart-svg" viewBox="0 0 360 116" role="img" aria-label="Decorative illustrative rising business momentum line">
                        <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4b9b96" stopOpacity=".21"/><stop offset="100%" stopColor="#4b9b96" stopOpacity="0"/></linearGradient></defs>
                        <path d="M0 94 C30 86 34 68 62 75 S102 65 122 70 S152 38 184 49 S222 52 239 35 S275 43 296 22 S328 30 360 8 L360 116 L0 116Z" fill="url(#areaFill)" />
                        <path d="M0 94 C30 86 34 68 62 75 S102 65 122 70 S152 38 184 49 S222 52 239 35 S275 43 296 22 S328 30 360 8" fill="none" stroke="#326b91" strokeWidth="2.5" strokeLinecap="round" />
                        <circle cx="296" cy="22" r="4" fill="#fff" stroke="#4b9b96" strokeWidth="3" />
                      </svg>
                    </div>
                    <div className="chart-months"><span>Discover</span><span>Align</span><span>Design</span><span>Build</span><span>Grow</span></div>
                  </div>
                  <div className="dash-bottom-row"><span><span className="bottom-indicator" /> Strategy</span><span><span className="bottom-indicator teal" /> Systems</span><span><span className="bottom-indicator steel" /> Growth</span></div>
                </div>
              </div>
            </div>
            <div className="floating-note"><span className="note-icon"><Compass size={17} /></span><span><b>Clarity before complexity</b><small>A practical first step</small></span></div>
            <span className="visual-caption">A business shaped around how you work.</span>
          </div>
        </section>

        <section className="founding-section" id="first-20">
          <div className="founding-inner">
            <div className="founding-copy">
              <div className="founding-kicker"><span className="offer-spark" />A limited introductory offer <span className="kicker-rule" /> MODLANE / 001</div>
              <h2>Meet the <span>Founding 20.</span><br />Your next move starts on us.</h2>
              <p>The first 20 Modlane clients receive a complimentary consultancy: focused conversations, a clear view of your needs, and practical recommendations shaped for your business.</p>
              <div className="founding-includes"><span><Check size={15} /> Business profile &amp; needs review</span><span><Check size={15} /> Strategic recommendations</span></div>
              <a href="#approach" className="button button-light">See how the process works <ArrowRight size={16} /></a>
              <small className="offer-note">Consultancy offer only; software licensing and implementation are scoped separately.</small>
            </div>
            <div className="founding-seal" aria-label="First 20 clients">
              <div className="seal-ring seal-ring-outer" /><div className="seal-ring seal-ring-inner" />
              <div className="seal-content"><span>THE FIRST</span><strong>20</strong><span>CLIENTS</span><i>FOUNDING CIRCLE</i></div>
              <span className="seal-star star-a">✳</span><span className="seal-star star-b">✳</span><span className="seal-mark">M</span>
            </div>
          </div>
        </section>

        <section className="intro-strip section-wrap">
          <span className="intro-label">ONE PARTNER, MORE PERSPECTIVE</span>
          <p>We bring business strategy, fit-for-purpose technology, and marketing into the same conversation—so every next step has a reason behind it.</p>
          <a className="round-arrow" href="#services" aria-label="Explore what we do"><ArrowDownRight size={20} /></a>
        </section>

        <section className="section-wrap services-section" id="services">
          <div className="section-heading section-heading-split">
            <div><div className="eyebrow"><span className="eyebrow-line" />01 / What we do</div><h2>Find the right lever.<br /><em>Then make it move.</em></h2></div>
            <p>From the big business question to the detail of how work gets done, we help you choose where to focus—and turn that focus into action.</p>
          </div>
          <div className="service-cards">
            <article className="service-card service-card-featured" id="service-strategy">
              <div className="service-top"><span className="service-icon"><Compass size={22} /></span><span className="service-number">01</span></div>
              <span className="card-overline">DIRECTION</span><h3>Strategy &amp; business clarity</h3>
              <p>Understand what is getting in the way, where the real opportunity sits, and what a practical next step looks like.</p>
              <div className="service-tags"><span>Business profiling</span><span>Needs assessment</span><span>Technology roadmap</span></div>
              <ArrowLink href="#approach">Start with the picture</ArrowLink>
            </article>
            <article className="service-card" id="service-technology">
              <div className="service-top"><span className="service-icon service-icon-blue"><Cpu size={22} /></span><span className="service-number">02</span></div>
              <span className="card-overline">CAPABILITY</span><h3>Technology &amp; operations</h3>
              <p>Make systems, data and emerging AI work for your people and processes—not the other way around.</p>
              <div className="service-tags"><span>Business systems</span><span>AI workflows</span><span>Virtual R&amp;D</span></div>
              <ArrowLink href="#vescio">Explore Vescio solutions</ArrowLink>
            </article>
            <article className="service-card" id="service-marketing">
              <div className="service-top"><span className="service-icon service-icon-teal"><Target size={22} /></span><span className="service-number">03</span></div>
              <span className="card-overline">MOMENTUM</span><h3>Marketing &amp; growth</h3>
              <p>Connect your brand, audience and channels to a sharper story and a more intentional growth plan.</p>
              <div className="service-tags"><span>Brand direction</span><span>Marketing strategy</span><span>Growth planning</span></div>
              <ArrowLink href="#packages">Find your path</ArrowLink>
            </article>
          </div>
          <div className="service-bottom-note"><span className="note-dash" /> Every engagement starts with understanding your business. The solution follows.</div>
        </section>

        <section className="vescio-section" id="vescio">
          <div className="vescio-inner section-wrap">
            <div className="section-heading section-heading-split vescio-heading">
              <div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" />02 / Technology by Vescio</div><h2>Purpose-built systems.<br /><em>Made to fit the work.</em></h2></div>
              <div className="vescio-intro"><span className="alliance-label"><span className="alliance-dot" /> MODLANE × VESCIO</span><p>Modlane works alongside Vescio to bring business software and tailored technology into the right operating context.</p></div>
            </div>

            <div className="product-layout">
              <article className="nexus-panel">
                <div className="product-heading-row"><div><span className="product-label">VESCIO / BUSINESS SYSTEMS</span><h3>Nexus <span>ERP</span></h3></div><span className="product-icon-box"><Layers3 size={21} /></span></div>
                <p className="product-description">A connected ERP suite, with a foundation for your finances and an industry-specific path where it fits.</p>
                <div className="license-tabs" role="tablist" aria-label="Nexus license overview">
                  {Object.entries(licenseContent).map(([key, item]) => (
                    <button key={key} id={`nexus-${key}`} className={`license-tab${activeLicense === key ? " is-active" : ""}`} type="button" role="tab" aria-selected={activeLicense === key} aria-controls="license-detail" onClick={() => setActiveLicense(key as LicenseKey)}>
                      <span>{item.title}</span>{key === "finance" && <small>INCLUDED IN PRO</small>}
                    </button>
                  ))}
                </div>
                <div className="license-detail" id="license-detail" role="tabpanel" aria-labelledby={`nexus-${activeLicense}`}>
                  <div className="license-detail-top"><span className="license-detail-icon"><LicenseIcon size={20} /></span><span className="micro-label">{selectedLicense.eyebrow}</span></div>
                  <h4>{selectedLicense.title}</h4><p>{selectedLicense.copy}</p>
                  <ul>{selectedLicense.points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
                </div>
                <div className="nexus-footer"><span>Three paths. One considered fit.</span><span className="tiny-orbit"><Orbit size={16} /></span></div>
              </article>

              <article className="vector-panel" id="vector">
                <div className="vector-graphic" aria-hidden="true">
                  <div className="vector-circle vector-circle-one" /><div className="vector-circle vector-circle-two" />
                  <div className="vector-logo"><span className="vector-logo-mark"><GraduationCap size={24} /></span><span>VESCIO <b>VECTOR</b></span></div>
                  <div className="vector-float vector-float-one"><span className="vf-icon"><BarChart3 size={14} /></span>Academy overview</div>
                  <div className="vector-float vector-float-two"><span className="vf-icon vf-teal"><Layers3 size={14} /></span>Stock &amp; resources</div>
                  <div className="vector-float vector-float-three"><span className="vf-icon vf-navy"><GraduationCap size={14} /></span>Technical planning</div>
                </div>
                <div className="vector-copy"><span className="product-label">FOR SPORTS &amp; EDUCATION</span><h3>Vector keeps every part in play.</h3><p>Purpose-built management software for sports academies and schools—bringing the operational and technical picture closer together.</p>
                  <div className="vector-capabilities"><span><Check size={14} />Management</span><span><Check size={14} />Technical planning</span><span><Check size={14} />Accounting</span><span><Check size={14} />Stock management</span></div>
                </div>
              </article>
            </div>
            <div className="vescio-bottom-note"><span>Software fit and availability are explored with you—never assumed.</span><ArrowRight size={17} /></div>
          </div>
        </section>

        <section className="section-wrap ai-section" id="ai">
          <div className="ai-copy">
            <div className="eyebrow"><span className="eyebrow-line" />03 / Applied intelligence</div>
            <h2>Not another chatbot.<br /><em>A team that knows the work.</em></h2>
            <p>Vescio creates deterministic, specific agentic AI assistants around the way your business actually runs—then helps shape them into a coordinated team for your workflows.</p>
            <ul className="check-list">
              <li><span><Check size={15} /></span>Built around defined tasks, rules and handoffs</li>
              <li><span><Check size={15} /></span>Designed for the processes you choose</li>
              <li><span><Check size={15} /></span>Explored collaboratively before it is built</li>
            </ul>
            <a className="button button-outline" href="#approach">Explore a tailored solution <ArrowRight size={16} /></a>
          </div>
          <div className="ai-visual">
            <div className="ai-visual-header"><span className="ai-overline"><Sparkles size={14} /> WORKFLOW BLUEPRINT</span><span className="ai-live-tag"><span /> DESIGNED FOR YOUR PROCESS</span></div>
            <h3>A connected team.<br /><span>Clear roles. Defined rules.</span></h3>
            <div className="agent-flow">
              <div className="flow-origin"><span><Search size={19} /></span><b>Business need</b><small>Defined together</small></div>
              <div className="flow-branch"><i /><i /><i /></div>
              <div className="agent-stack">
                <div className="agent-node"><span className="agent-icon"><Database size={16} /></span><span><b>Research assistant</b><small>Gather &amp; structure</small></span><span className="node-state">01</span></div>
                <div className="agent-node"><span className="agent-icon agent-blue"><Workflow size={16} /></span><span><b>Workflow operator</b><small>Follow defined steps</small></span><span className="node-state">02</span></div>
                <div className="agent-node"><span className="agent-icon agent-teal"><BarChart3 size={16} /></span><span><b>Analysis assistant</b><small>Surface useful signals</small></span><span className="node-state">03</span></div>
              </div>
            </div>
            <div className="ai-visual-footer"><span><span className="human-dot" /> People stay in the loop</span><span>Illustrative workflow concept</span></div>
          </div>
        </section>

        <section className="capabilities-band">
          <div className="capabilities-inner section-wrap">
            <div className="capability-lead"><span className="eyebrow"><span className="eyebrow-line" />More ways to move forward</span><h2>Bring us the<br /><em>hard questions.</em></h2><p>Some of the most valuable work starts with a challenge that does not fit neatly in a product box.</p></div>
            <div className="capability-list">
              <article className="capability-item" id="insight-analysis"><span className="capability-icon"><BarChart3 size={20} /></span><div><h3>Data analysis</h3><p>Turn business data into a clearer view of performance, patterns and possible action.</p></div><ArrowUpRight size={16} /></article>
              <article className="capability-item" id="insight-solving"><span className="capability-icon"><Target size={20} /></span><div><h3>Business problem solvers</h3><p>Explore practical, specific solutions to the operational challenges your team is facing.</p></div><ArrowUpRight size={16} /></article>
              <article className="capability-item" id="virtual-rd"><span className="capability-icon"><Sparkles size={20} /></span><div><h3>Virtual R&amp;D</h3><p>Investigate new ideas, test possibilities and create a thoughtful path from question to concept.</p></div><ArrowUpRight size={16} /></article>
              <article className="capability-item"><span className="capability-icon"><Target size={20} /></span><div><h3>Marketing direction</h3><p>Build a more joined-up brand and marketing approach around your audience and goals.</p></div><ArrowUpRight size={16} /></article>
            </div>
          </div>
        </section>

        <section className="section-wrap approach-section" id="approach">
          <div className="approach-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" />04 / The way we work</div><h2>Start with clarity.<br /><em>Build what fits.</em></h2></div>
            <p>No off-the-shelf answer to a business we have not understood. We work with you to create the profile, identify the need and find the right next move.</p>
          </div>
          <div className="approach-steps">
            <article className="approach-step" id="discovery"><span className="step-number">01</span><span className="step-icon"><Search size={19} /></span><span className="card-overline">LISTEN</span><h3>Meet &amp; understand</h3><p>Through focused meetings and communication, we learn how your business works and what matters to your team.</p><span className="step-connector" /></article>
            <article className="approach-step" id="profile"><span className="step-number">02</span><span className="step-icon"><Compass size={19} /></span><span className="card-overline">PROFILE</span><h3>Map the opportunity</h3><p>We shape a clear picture of your business, needs, constraints and possibilities.</p><span className="step-connector" /></article>
            <article className="approach-step" id="recommendations"><span className="step-number">03</span><span className="step-icon"><Orbit size={19} /></span><span className="card-overline">RECOMMEND</span><h3>Choose the right move</h3><p>We share practical recommendations—from a product fit to a strategic or tailored solution.</p><span className="step-connector" /></article>
            <article className="approach-step" id="delivery"><span className="step-number">04</span><span className="step-icon"><ArrowUpRight size={19} /></span><span className="card-overline">BUILD &amp; GROW</span><h3>Put the plan to work</h3><p>If you choose to proceed, we help develop and implement a solution shaped around your business.</p></article>
          </div>
          <div className="approach-foot"><span className="approach-foot-mark">M</span><p>Consultative by design. Specific by intention. Built around how your business works.</p></div>
        </section>

        <section className="packages-section" id="packages">
          <div className="section-wrap packages-inner">
            <div className="packages-heading">
              <div><div className="eyebrow"><span className="eyebrow-line" />05 / Ways to work together</div><h2>A starting point,<br /><em>not a fixed box.</em></h2></div>
              <p>Choose a direction to explore. We shape the scope, timing and team around your priorities after we understand the need.</p>
            </div>
            <div className="package-cards">
              <article className="package-card" id="package-clarity">
                <div className="package-index">PATH 01 <span>CLARIFY</span></div><span className="package-icon"><Compass size={20} /></span><h3>Business Clarity</h3><p className="package-intro">For leaders who need a sharper view of what to do next.</p>
                <div className="package-rule" /><ul><li><Check size={14} />Business profile &amp; needs review</li><li><Check size={14} />Priority opportunity mapping</li><li><Check size={14} />Strategic recommendations</li></ul><div className="package-scope"><span>Scope</span><b>Shaped around your brief</b></div><a href="#first-20" className="package-link">Explore this pathway <ArrowRight size={15} /></a>
              </article>
              <article className="package-card package-card-featured" id="package-systems">
                <div className="package-index">PATH 02 <span>CONNECT</span></div><span className="package-icon"><Layers3 size={20} /></span><h3>Systems &amp; Growth</h3><p className="package-intro">For businesses ready to align their operations, technology and marketing.</p>
                <div className="package-rule" /><ul><li><Check size={14} />Technology &amp; process review</li><li><Check size={14} />Software or marketing fit</li><li><Check size={14} />Practical implementation path</li></ul><div className="package-scope"><span>Scope</span><b>Shaped around your priorities</b></div><a href="#first-20" className="package-link">Explore this pathway <ArrowRight size={15} /></a>
              </article>
              <article className="package-card" id="package-innovation">
                <div className="package-index">PATH 03 <span>CREATE</span></div><span className="package-icon"><Sparkles size={20} /></span><h3>Tailored Innovation</h3><p className="package-intro">For a specific challenge that calls for a purpose-built solution.</p>
                <div className="package-rule" /><ul><li><Check size={14} />Agentic AI &amp; workflow design</li><li><Check size={14} />Data analysis or virtual R&amp;D</li><li><Check size={14} />Bespoke solution exploration</li></ul><div className="package-scope"><span>Scope</span><b>Explored together, then defined</b></div><a href="#first-20" className="package-link">Explore this pathway <ArrowRight size={15} /></a>
              </article>
            </div>
            <div className="package-disclaimer"><span className="disclaimer-dot" />These are illustrative service pathways, not fixed-price plans. Final scope follows discovery.</div>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-inner section-wrap">
            <div className="closing-emblem"><Orbit size={27} /><span /></div>
            <div className="closing-copy"><span className="eyebrow eyebrow-light"><span className="eyebrow-line" />A thoughtful first step</span><h2>Your business is specific.<br /><em>Your next move should be, too.</em></h2><p>Start with a conversation about what is working, what is not, and what could be possible.</p></div>
            <div className="closing-action"><a className="button button-light" href="#first-20">Explore the Founding 20 <ArrowRight size={16} /></a><span>No form or booking is connected in this prototype.</span></div>
            <div className="closing-watermark" aria-hidden="true">M</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-wrap">
          <div className="footer-brand"><a href="#top" aria-label="Modlane Solutions home"><img src="/assets/modlane-logo.png" alt="Modlane Solutions" /></a><p>Business clarity, systems that fit, and room to grow.</p><span className="footer-alliance">IN ALLIANCE WITH <b>VESCIO</b></span></div>
          <div className="footer-column"><span>EXPLORE</span><a href="#services">What we do</a><a href="#vescio">Vescio solutions</a><a href="#approach">How we work</a></div>
          <div className="footer-column"><span>FOCUS AREAS</span><a href="#ai">Applied AI</a><a href="#services">Marketing &amp; growth</a><a href="#packages">Service pathways</a></div>
          <div className="footer-note"><span className="footer-note-index">MODLANE / SOLUTIONS</span><p>Strategy and technology for businesses ready to make their next move count.</p><a href="#first-20">The Founding 20 offer <ArrowUpRight size={14} /></a></div>
        </div>
        <div className="footer-bottom section-wrap"><span>© {new Date().getFullYear()} Modlane Solutions</span><span>Strategy <i>×</i> Technology <i>×</i> Growth</span><a href="#top">Back to top <ArrowUpRight size={13} /></a></div>
      </footer>
    </div>
  );
}
