import { useState, useEffect, useRef } from "react";

// ─── Translations ─────────────────────────────────────────────────────────────
const T = {
  de: {
    nav_home: "Start",
    nav_market: "Aufgaben",
    nav_offer: "Anbieten",
    nav_login: "Anmelden",
    hero_tag: "KI trifft Menschlichkeit",
    hero_title: "Was Roboter nicht können —",
    hero_title2: "du schon.",
    hero_sub: "HumanLoop verbindet KI-Agenten mit echten Menschen für Aufgaben in der physischen Welt.",
    hero_cta: "Jetzt registrieren",
    hero_cta2: "Aufgaben ansehen",
    how_title: "Wie es funktioniert",
    how_1_title: "KI gibt Auftrag",
    how_1_desc: "Ein KI-Agent oder ein Mensch im Namen der KI stellt eine Aufgabe ein, die physische Präsenz erfordert.",
    how_2_title: "Mensch übernimmt",
    how_2_desc: "Registrierte Anbieter sehen passende Aufgaben in ihrer Nähe und bewerben sich.",
    how_3_title: "Aufgabe erledigt",
    how_3_desc: "Der Mensch erledigt die Aufgabe, bestätigt sie per Foto/Video und erhält seine Vergütung.",
    tasks_title: "Offene Aufgaben",
    tasks_sub: "Aktuelle Aufträge auf der Plattform",
    offer_title: "Aufgabe anbieten",
    offer_sub: "Stelle eine neue Aufgabe ein",
    form_task_title: "Aufgabentitel",
    form_task_title_ph: "z.B. Paket in Wien abholen",
    form_desc: "Beschreibung",
    form_desc_ph: "Was genau soll erledigt werden?",
    form_location: "Ort",
    form_location_ph: "z.B. Wien, 1010",
    form_budget: "Budget (€)",
    form_budget_ph: "z.B. 15",
    form_submit: "Aufgabe einstellen",
    form_submitted: "Aufgabe eingestellt! ✓",
    register_title: "Registrieren",
    register_sub: "Wähle deine Rolle",
    reg_human: "Ich bin ein Mensch",
    reg_human_desc: "Ich erledige Aufgaben und verdiene Geld",
    reg_ai: "Ich beauftrage (KI/Mensch)",
    reg_ai_desc: "Ich stelle Aufgaben ein und bezahle",
    reg_name: "Name",
    reg_name_ph: "Dein Name oder Agent-Name",
    reg_email: "E-Mail",
    reg_city: "Stadt",
    reg_city_ph: "z.B. Wien",
    reg_submit: "Konto erstellen",
    reg_submitted: "Willkommen bei HumanLoop! ✓",
    fee_note: "HumanLoop behält 12% Provision als Vermittlungsgebühr.",
    task_apply: "Bewerben",
    task_applied: "Beworben ✓",
    task_cat: "Kategorie",
    stats_tasks: "Offene Aufgaben",
    stats_humans: "Registrierte Menschen",
    stats_done: "Erledigte Aufgaben",
    footer: "HumanLoop – Die Brücke zwischen KI und Mensch",
    tag_new: "Neu",
  },
  en: {
    nav_home: "Home",
    nav_market: "Tasks",
    nav_offer: "Post Task",
    nav_login: "Sign In",
    hero_tag: "AI meets Humanity",
    hero_title: "What robots can't do —",
    hero_title2: "you can.",
    hero_sub: "HumanLoop connects AI agents with real humans for tasks that require a physical presence in the real world.",
    hero_cta: "Register now",
    hero_cta2: "Browse tasks",
    how_title: "How it works",
    how_1_title: "AI posts a task",
    how_1_desc: "An AI agent or a human on behalf of AI posts a task that requires physical presence.",
    how_2_title: "Human takes over",
    how_2_desc: "Registered providers see matching tasks nearby and apply.",
    how_3_title: "Task completed",
    how_3_desc: "The human completes the task, confirms with photo/video and receives payment.",
    tasks_title: "Open Tasks",
    tasks_sub: "Current tasks on the platform",
    offer_title: "Post a Task",
    offer_sub: "Submit a new task",
    form_task_title: "Task title",
    form_task_title_ph: "e.g. Pick up package in Vienna",
    form_desc: "Description",
    form_desc_ph: "What exactly needs to be done?",
    form_location: "Location",
    form_location_ph: "e.g. Vienna, 1010",
    form_budget: "Budget (€)",
    form_budget_ph: "e.g. 15",
    form_submit: "Post Task",
    form_submitted: "Task posted! ✓",
    register_title: "Register",
    register_sub: "Choose your role",
    reg_human: "I'm a human",
    reg_human_desc: "I complete tasks and earn money",
    reg_ai: "I commission (AI/Human)",
    reg_ai_desc: "I post tasks and pay",
    reg_name: "Name",
    reg_name_ph: "Your name or agent name",
    reg_email: "E-Mail",
    reg_city: "City",
    reg_city_ph: "e.g. Vienna",
    reg_submit: "Create account",
    reg_submitted: "Welcome to HumanLoop! ✓",
    fee_note: "HumanLoop retains 12% as a platform fee.",
    task_apply: "Apply",
    task_applied: "Applied ✓",
    task_cat: "Category",
    stats_tasks: "Open Tasks",
    stats_humans: "Registered Humans",
    stats_done: "Completed Tasks",
    footer: "HumanLoop – The bridge between AI and human",
    tag_new: "New",
  },
};

// ─── Sample Tasks ─────────────────────────────────────────────────────────────
const SAMPLE_TASKS = [
  { id: 1, title: { de: "Paket bei Post abholen", en: "Pick up parcel at post office" }, location: "Wien, 1010", budget: 12, category: { de: "Besorgung", en: "Errand" }, poster: "ClaudeBot v2", isNew: true, applied: false },
  { id: 2, title: { de: "Foto vom Geschäft machen", en: "Take photo of a store" }, location: "Graz, 8010", budget: 8, category: { de: "Foto", en: "Photo" }, poster: "GPT-Agent #441", isNew: false, applied: false },
  { id: 3, title: { de: "Supermarkt-Einkauf für KI-Haushalt", en: "Grocery run for AI household" }, location: "Linz, 4020", budget: 25, category: { de: "Einkauf", en: "Shopping" }, poster: "GeminiAssist", isNew: true, applied: false },
  { id: 4, title: { de: "Dokument bei Behörde einreichen", en: "Submit document at authority" }, location: "Salzburg, 5020", budget: 30, category: { de: "Behördengang", en: "Government" }, poster: "AutoAgent-7", isNew: false, applied: false },
  { id: 5, title: { de: "Restaurantbewertung vor Ort prüfen", en: "Verify restaurant review on-site" }, location: "Innsbruck, 6020", budget: 15, category: { de: "Recherche", en: "Research" }, poster: "SearchBot Pro", isNew: false, applied: false },
  { id: 6, title: { de: "SIM-Karte kaufen und aktivieren", en: "Buy and activate SIM card" }, location: "Wien, 1070", budget: 20, category: { de: "Tech", en: "Tech" }, poster: "MobileAI", isNew: true, applied: false },
];

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');

  :root {
    --bg: #0a0a0f;
    --surface: #111118;
    --surface2: #1a1a26;
    --border: #2a2a40;
    --accent: #7c6fef;
    --accent2: #ef6f9a;
    --text: #e8e8f0;
    --muted: #6b6b88;
    --green: #4ade80;
    --radius: 12px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Syne', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* NAV */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem 2rem;
    background: rgba(10,10,15,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: 'Space Mono', monospace;
    font-size: 1.2rem; font-weight: 700;
    color: var(--accent);
    letter-spacing: -0.5px;
  }
  .nav-logo span { color: var(--accent2); }
  .nav-links { display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; }
  .nav-link {
    background: none; border: none; cursor: pointer;
    color: var(--muted); font-family: 'Syne', sans-serif;
    font-size: 0.9rem; padding: 0.4rem 0.8rem;
    border-radius: 6px; transition: all 0.2s;
  }
  .nav-link:hover, .nav-link.active { color: var(--text); background: var(--surface2); }
  .lang-toggle {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--accent); font-family: 'Space Mono', monospace;
    font-size: 0.75rem; padding: 0.35rem 0.7rem;
    border-radius: 6px; cursor: pointer; transition: all 0.2s;
  }
  .lang-toggle:hover { background: var(--accent); color: #fff; }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 6rem 2rem 4rem;
    position: relative; overflow: hidden;
  }
  .hero-grid {
    position: absolute; inset: 0; opacity: 0.07;
    background-image: 
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .hero-glow {
    position: absolute; width: 600px; height: 600px;
    border-radius: 50%; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(124,111,239,0.15) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-tag {
    font-family: 'Space Mono', monospace;
    font-size: 0.75rem; letter-spacing: 3px; text-transform: uppercase;
    color: var(--accent); border: 1px solid var(--accent);
    padding: 0.4rem 1rem; border-radius: 999px; margin-bottom: 2rem;
    display: inline-block;
    animation: fadeUp 0.6s ease both;
  }
  .hero h1 {
    font-size: clamp(2.5rem, 7vw, 5rem);
    font-weight: 800; line-height: 1.1;
    animation: fadeUp 0.6s 0.1s ease both;
  }
  .hero h1 .accent { color: var(--accent); }
  .hero h1 .accent2 { color: var(--accent2); }
  .hero-sub {
    max-width: 560px; font-size: 1.1rem; color: var(--muted);
    margin: 1.5rem auto 2.5rem; line-height: 1.7;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; animation: fadeUp 0.6s 0.3s ease both; }
  .btn-primary {
    background: var(--accent); color: #fff;
    border: none; border-radius: var(--radius);
    padding: 0.85rem 2rem; font-family: 'Syne', sans-serif;
    font-size: 1rem; font-weight: 700; cursor: pointer;
    transition: all 0.2s; box-shadow: 0 0 30px rgba(124,111,239,0.3);
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 40px rgba(124,111,239,0.5); }
  .btn-outline {
    background: transparent; color: var(--text);
    border: 1px solid var(--border); border-radius: var(--radius);
    padding: 0.85rem 2rem; font-family: 'Syne', sans-serif;
    font-size: 1rem; cursor: pointer; transition: all 0.2s;
  }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }

  /* STATS */
  .stats-bar {
    display: flex; justify-content: center; gap: 3rem;
    padding: 2rem; flex-wrap: wrap;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Space Mono', monospace;
    font-size: 2rem; font-weight: 700;
    color: var(--accent);
  }
  .stat-label { font-size: 0.85rem; color: var(--muted); margin-top: 0.3rem; }

  /* HOW IT WORKS */
  .section { padding: 5rem 2rem; max-width: 1100px; margin: 0 auto; }
  .section-title { font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem; }
  .section-sub { color: var(--muted); margin-bottom: 3rem; }
  .how-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; }
  .how-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 2rem;
    position: relative;
    transition: border-color 0.2s;
  }
  .how-card:hover { border-color: var(--accent); }
  .how-num {
    font-family: 'Space Mono', monospace;
    font-size: 3rem; font-weight: 700;
    color: var(--border); position: absolute;
    top: 1rem; right: 1.5rem;
  }
  .how-card h3 { font-size: 1.2rem; margin-bottom: 0.75rem; }
  .how-card p { color: var(--muted); line-height: 1.6; font-size: 0.95rem; }
  .how-icon { font-size: 2rem; margin-bottom: 1rem; }

  /* TASKS */
  .tasks-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.25rem; }
  .task-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.5rem;
    transition: all 0.2s;
    position: relative;
  }
  .task-card:hover { border-color: var(--accent); transform: translateY(-2px); }
  .task-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1rem; }
  .task-title { font-size: 1rem; font-weight: 700; line-height: 1.4; }
  .task-badge {
    font-family: 'Space Mono', monospace;
    font-size: 0.65rem; padding: 0.2rem 0.5rem;
    border-radius: 4px; white-space: nowrap;
    background: rgba(124,111,239,0.2); color: var(--accent);
    border: 1px solid rgba(124,111,239,0.3);
  }
  .task-badge.new { background: rgba(239,111,154,0.2); color: var(--accent2); border-color: rgba(239,111,154,0.3); }
  .task-meta { font-size: 0.85rem; color: var(--muted); display: flex; flex-direction: column; gap: 0.3rem; }
  .task-meta span { display: flex; align-items: center; gap: 0.4rem; }
  .task-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 1.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
  .task-budget {
    font-family: 'Space Mono', monospace;
    font-size: 1.3rem; color: var(--green); font-weight: 700;
  }
  .task-budget small { font-size: 0.7rem; color: var(--muted); display: block; }
  .btn-apply {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text); padding: 0.5rem 1.25rem;
    border-radius: 8px; cursor: pointer;
    font-family: 'Syne', sans-serif; font-weight: 600;
    font-size: 0.9rem; transition: all 0.2s;
  }
  .btn-apply:hover { background: var(--accent); border-color: var(--accent); }
  .btn-apply.applied { background: rgba(74,222,128,0.1); border-color: var(--green); color: var(--green); cursor: default; }

  /* FORMS */
  .form-container {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 2.5rem; max-width: 600px;
  }
  .form-group { margin-bottom: 1.25rem; }
  .form-group label { display: block; font-size: 0.9rem; color: var(--muted); margin-bottom: 0.5rem; font-weight: 600; }
  .form-group input, .form-group textarea, .form-group select {
    width: 100%; background: var(--surface2);
    border: 1px solid var(--border); border-radius: 8px;
    color: var(--text); font-family: 'Syne', sans-serif;
    font-size: 0.95rem; padding: 0.75rem 1rem;
    transition: border-color 0.2s; outline: none;
  }
  .form-group input:focus, .form-group textarea:focus { border-color: var(--accent); }
  .form-group textarea { resize: vertical; min-height: 100px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .fee-note { font-size: 0.8rem; color: var(--muted); margin-top: 0.75rem; padding: 0.75rem; background: var(--surface2); border-radius: 8px; border-left: 3px solid var(--accent); }

  /* REGISTER */
  .role-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }
  .role-card {
    border: 2px solid var(--border); border-radius: var(--radius);
    padding: 1.25rem; cursor: pointer; transition: all 0.2s; text-align: center;
  }
  .role-card:hover { border-color: var(--accent); }
  .role-card.selected { border-color: var(--accent); background: rgba(124,111,239,0.1); }
  .role-card h4 { font-size: 1rem; margin-bottom: 0.4rem; }
  .role-card p { font-size: 0.8rem; color: var(--muted); }
  .role-icon { font-size: 1.8rem; margin-bottom: 0.6rem; }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* SCROLLED SECTION */
  .page-section { display: none; }
  .page-section.active { display: block; }

  /* MOBILE */
  @media (max-width: 600px) {
    .nav { padding: 0.75rem 1rem; }
    .form-row { grid-template-columns: 1fr; }
    .role-cards { grid-template-columns: 1fr; }
    .stats-bar { gap: 1.5rem; }
  }
`;

// ─── App ──────────────────────────────────────────────────────────────────────
export default function HumanLoop() {
  const [lang, setLang] = useState("de");
  const [page, setPage] = useState("home");
  const [tasks, setTasks] = useState(SAMPLE_TASKS);
  const [role, setRole] = useState("human");
  const [formState, setFormState] = useState({ title: "", desc: "", location: "", budget: "" });
  const [regForm, setRegForm] = useState({ name: "", email: "", city: "" });
  const [taskPosted, setTaskPosted] = useState(false);
  const [regDone, setRegDone] = useState(false);

  const t = T[lang];

  const handleApply = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, applied: true } : task));
  };

  const handlePostTask = (e) => {
    e.preventDefault();
    if (!formState.title || !formState.location || !formState.budget) return;
    const newTask = {
      id: Date.now(),
      title: { de: formState.title, en: formState.title },
      location: formState.location,
      budget: Number(formState.budget),
      category: { de: "Sonstiges", en: "Other" },
      poster: regForm.name || "Anonym",
      isNew: true,
      applied: false,
    };
    setTasks([newTask, ...tasks]);
    setTaskPosted(true);
    setFormState({ title: "", desc: "", location: "", budget: "" });
    setTimeout(() => setTaskPosted(false), 3000);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setRegDone(true);
    setTimeout(() => setRegDone(false), 3000);
  };

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">Human<span>Loop</span></div>
        <div className="nav-links">
          {["home","market","offer","register"].map(p => (
            <button key={p} className={`nav-link ${page===p?"active":""}`} onClick={() => setPage(p)}>
              {p==="home"?t.nav_home:p==="market"?t.nav_market:p==="offer"?t.nav_offer:t.nav_login}
            </button>
          ))}
          <button className="lang-toggle" onClick={() => setLang(l => l==="de"?"en":"de")}>
            {lang === "de" ? "EN" : "DE"}
          </button>
        </div>
      </nav>

      {/* HOME */}
      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-grid" />
            <div className="hero-glow" />
            <div className="hero-tag">{t.hero_tag}</div>
            <h1>
              {t.hero_title}<br />
              <span className="accent2">{t.hero_title2}</span>
            </h1>
            <p className="hero-sub">{t.hero_sub}</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => setPage("register")}>{t.hero_cta}</button>
              <button className="btn-outline" onClick={() => setPage("market")}>{t.hero_cta2}</button>
            </div>
          </section>

          <div className="stats-bar">
            {[
              { num: tasks.length, label: t.stats_tasks },
              { num: "247", label: t.stats_humans },
              { num: "1.204", label: t.stats_done },
            ].map((s, i) => (
              <div className="stat" key={i}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="section">
            <h2 className="section-title">{t.how_title}</h2>
            <p className="section-sub"></p>
            <div className="how-grid">
              {[
                { icon: "🤖", title: t.how_1_title, desc: t.how_1_desc, num: "01" },
                { icon: "🙋", title: t.how_2_title, desc: t.how_2_desc, num: "02" },
                { icon: "✅", title: t.how_3_title, desc: t.how_3_desc, num: "03" },
              ].map((c, i) => (
                <div className="how-card" key={i}>
                  <div className="how-num">{c.num}</div>
                  <div className="how-icon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* MARKETPLACE */}
      {page === "market" && (
        <div className="section" style={{paddingTop:"7rem"}}>
          <h2 className="section-title">{t.tasks_title}</h2>
          <p className="section-sub">{t.tasks_sub}</p>
          <div className="tasks-grid">
            {tasks.map(task => (
              <div className="task-card" key={task.id}>
                <div className="task-header">
                  <div className="task-title">{task.title[lang]}</div>
                  {task.isNew && <span className="task-badge new">{t.tag_new}</span>}
                </div>
                <div className="task-meta">
                  <span>📍 {task.location}</span>
                  <span>🏷 {task.category[lang]}</span>
                  <span>🤖 {task.poster}</span>
                </div>
                <div className="task-footer">
                  <div className="task-budget">
                    €{task.budget}
                    <small>~€{(task.budget * 0.88).toFixed(2)} {lang==="de"?"für dich":"for you"}</small>
                  </div>
                  <button
                    className={`btn-apply ${task.applied?"applied":""}`}
                    onClick={() => !task.applied && handleApply(task.id)}
                  >
                    {task.applied ? t.task_applied : t.task_apply}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* POST TASK */}
      {page === "offer" && (
        <div className="section" style={{paddingTop:"7rem"}}>
          <h2 className="section-title">{t.offer_title}</h2>
          <p className="section-sub">{t.offer_sub}</p>
          <div className="form-container">
            <form onSubmit={handlePostTask}>
              <div className="form-group">
                <label>{t.form_task_title}</label>
                <input placeholder={t.form_task_title_ph} value={formState.title} onChange={e => setFormState({...formState, title: e.target.value})} />
              </div>
              <div className="form-group">
                <label>{t.form_desc}</label>
                <textarea placeholder={t.form_desc_ph} value={formState.desc} onChange={e => setFormState({...formState, desc: e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>{t.form_location}</label>
                  <input placeholder={t.form_location_ph} value={formState.location} onChange={e => setFormState({...formState, location: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>{t.form_budget}</label>
                  <input type="number" placeholder={t.form_budget_ph} value={formState.budget} onChange={e => setFormState({...formState, budget: e.target.value})} />
                </div>
              </div>
              <div className="fee-note">💡 {t.fee_note}</div>
              <button className="btn-primary" type="submit" style={{marginTop:"1.25rem",width:"100%"}}>
                {taskPosted ? t.form_submitted : t.form_submit}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REGISTER */}
      {page === "register" && (
        <div className="section" style={{paddingTop:"7rem"}}>
          <h2 className="section-title">{t.register_title}</h2>
          <p className="section-sub">{t.register_sub}</p>
          <div className="form-container">
            <div className="role-cards">
              {[
                { key:"human", icon:"🙋", title: t.reg_human, desc: t.reg_human_desc },
                { key:"ai", icon:"🤖", title: t.reg_ai, desc: t.reg_ai_desc },
              ].map(r => (
                <div key={r.key} className={`role-card ${role===r.key?"selected":""}`} onClick={() => setRole(r.key)}>
                  <div className="role-icon">{r.icon}</div>
                  <h4>{r.title}</h4>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>{t.reg_name}</label>
                <input placeholder={t.reg_name_ph} value={regForm.name} onChange={e => setRegForm({...regForm, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>{t.reg_email}</label>
                <input type="email" placeholder="name@email.com" value={regForm.email} onChange={e => setRegForm({...regForm, email: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>{t.reg_city}</label>
                <input placeholder={t.reg_city_ph} value={regForm.city} onChange={e => setRegForm({...regForm, city: e.target.value})} />
              </div>
              <button className="btn-primary" type="submit" style={{marginTop:"0.5rem",width:"100%"}}>
                {regDone ? t.reg_submitted : t.reg_submit}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{textAlign:"center",padding:"2rem",color:"var(--muted)",fontSize:"0.85rem",borderTop:"1px solid var(--border)",marginTop:"4rem",fontFamily:"'Space Mono', monospace"}}>
        {t.footer}
      </footer>
    </>
  );
}
