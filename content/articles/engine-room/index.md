---
title: "I Spent Years in the Boardroom. This Year, I Moved Into the Engine Room."
date: 2026-12-20
draft: false
summary: "Why executive AI strategies fail without hands-on building, and six open-source systems I built this year to test what changes when AI agents become daily operational collaborators."
description: "After years in the boardroom across banking, insurance, and fintech, I turned my personal workflow into a live R&D lab and shipped six open-source projects to learn what real agentic execution requires."
categories:
  - "Leadership"
tags:
  - "artificial-intelligence"
  - "systems-thinking"
  - "software-engineering"
  - "open-source"
  - "digital-transformation"
  - "knowledge-management"
  - "board-governance"
showReadingTime: false
about:
  - name: "Artificial intelligence"
    url: "https://en.wikipedia.org/wiki/Artificial_intelligence"
  - name: "Software engineering"
    url: "https://en.wikipedia.org/wiki/Software_engineering"
  - name: "Systems thinking"
    url: "https://en.wikipedia.org/wiki/Systems_thinking"
mentions:
  - name: "Git"
    url: "https://en.wikipedia.org/wiki/Git"
  - name: "Hugo (software)"
    url: "https://en.wikipedia.org/wiki/Hugo_(software)"
  - name: "Readwise"
    url: "https://readwise.io/"
citations:
  - title: "CRM-LLM on GitHub"
    url: "https://github.com/jjanuszczak/crm-llm"
  - title: "Vex on GitHub"
    url: "https://github.com/jjanuszczak/vex"
  - title: "Margo on GitHub"
    url: "https://github.com/jjanuszczak/margo"
  - title: "JOG on GitHub"
    url: "https://github.com/jjanuszczak/jog"
  - title: "Omawise on GitHub"
    url: "https://github.com/jjanuszczak/omawise"
  - title: "Hugo Site Tools on GitHub"
    url: "https://github.com/jjanuszczak/hugo-site-tools"
---

Most executive AI strategies fail before a single line of code is written. Not because the models aren’t capable, but because the people approving the budgets have never actually built with them.

In the boardroom, AI is tidy. It lives in 100-page strategy decks, polished vendor demos, and polite panels about "digital transformation." I’ve spent over 25 years operating across banking, insurance, and fintech, scaling ventures past 100 billion in transaction value, launching a central-bank-approved stablecoin, and advising boards across Southeast Asia. I know what real execution looks like, and I know what **Innovation Theater** looks like.

When LLMs and AI agents hit an inflection point, I realized I couldn’t just comment on the shift from the stage. I needed to make it personal.

I didn’t open my terminal this year to become a full-time software engineer. **I did it to become a better leader of engineers.** The fastest way to cut through a hype cycle is to build something yourself: to feel where the tools fly, where they hallucinate, and where human judgment still has to hold the line.

So over the past twelve months, I turned my personal workflow into a live R&D lab. I shipped six public open-source repositories (plus a handful of projects still running in stealth), all designed around one question: *What actually changes when you treat AI agents as daily operational collaborators?*

Here is what I built, what broke, and what it taught me about the future of work.

{{< quick-answer >}}
Executive AI strategies often fail because decision-makers treat AI as a boardroom slide exercise rather than an operational system. After a year of shipping six open-source tools (including Vex, Margo, JOG, Omawise, and Hugo Site Tools), the core lesson is clear: reliable agents require strict data contracts, versioned systems of record, and human-in-the-loop verification rather than better prompts.
{{< /quick-answer >}}

---

## From Personal Experiment to Production Contracts: CRM-LLM → Vex

If you operate as an advisor, founder, or investor, your real asset isn’t a spreadsheet: it’s relationship memory. Yet traditional CRMs feel like a tax on your time, built for sales compliance rather than how humans actually think. *CRMs literally vex salespeople. See where I am going with the name?*

Earlier this year, I built **[CRM-LLM](https://github.com/jjanuszczak/crm-llm)**: an agentic, markdown-native personal CRM backed by a local Git vault. Instead of manually logging calls, specialized agents ingest signals from Gmail, Google Calendar, Drive, meeting notes, and WhatsApp, compiling unstructured noise into structured relationship history, while keeping me firmly in the loop as the final decision-maker. (I break down the architecture behind this approach in [From CRM App to LLM Knowledge Base]({{< ref "lab/crm-llm" >}}).)

Running `crm-llm` daily taught me a lesson that changed how I think about every AI deployment: **reliable agents need contracts, not better prompts.**

That realization led directly to **[Vex](https://github.com/jjanuszczak/vex)**, the next-generation evolution of the system. Vex is an offline-first CRM built for developers, agents, and sales teams. It takes the Markdown-and-Git foundation and hardens it with strict record and source contracts, semantic Git merge with conflict recovery, a local LanceDB index for cited search, and a policy-gated intake queue where AI stages evidence-backed proposals for human review. No black boxes. No silent overwrites.

## Treating Presentations as Code, Not Slides: Margo

For years, builders have lived with an absurd paradox: we deploy global infrastructure with a single command, yet the moment we need to pitch an idea, we’re dragged back into dragging boxes around a GUI slide deck.

Enter **[Margo](https://github.com/jjanuszczak/margo)**, a lightning-fast, Go-based presentation engine inspired by Hugo (`MARkdown + GO`). Margo divorces content from design. You write in pure Markdown, style with standard CSS, and compile decks at the speed of thought.

Why does this matter in the AI era? Because GUI slide makers are dead ends for automation. With Margo, an AI agent can pull research, write the Markdown, and compile a branded, version-controlled deck automatically. **The presentation isn’t the product. The system is.**

{{< margo deck="profile" title="John Januszczak, Operator-Advisor Profile" caption="Interactive profile deck built with Margo. Use the arrow keys after selecting the presentation." canvasWidth="1440" >}}

## Sharper Opinions for Internal Tools: JOG

One of the quietest shifts AI has unlocked is the collapsing cost of scaffolding. When building software gets radically cheaper, smaller tools can justify much sharper opinions.

That conviction sparked completinmg something I first envisioned way back in 2008: **[JOG](https://github.com/jjanuszczak/jog)** (*JavaScript Object GUI*), a JavaScript-first browser UI framework built specifically for desktop-style internal tools and line-of-business applications. Instead of drowning simple operational interfaces in massive, over-engineered web stacks, JOG explores what happens when you strip UI back to clean, predictable objects that both humans and coding agents can reason about effortlessly. For a deeper look at why contract-heavy UI systems matter in an AI workflow, see [Thought Is the Ultimate UI]({{< ref "articles/thought-is-the-ultimate-ui" >}}) and the [JavaScript Object GUI]({{< ref "lab/javascript-object-gui" >}}) lab entry.

{{< figure src="job-app.jpeg" alt="Screenshot of a Field Ops Weather Window Planner application built with JOG showing operating sites, a map, operational recommendations, and a rain probability chart" caption="A line-of-business FieldOps planning application built with JOG, combining site selection, map context, operational rules, and forecast charts in a clean object-driven UI." >}}

## Reclaiming the Reading Loop: Omawise

Information intake is where executive strategy starts, and I live in [Readwise Reader](https://readwise.io/read). But I wanted a faster, keyboard-first experience tailored to my own Linux desktop setup.

So I built **[Omawise](https://github.com/jjanuszczak/omawise)**, a native Qt Quick desktop companion for Readwise Reader designed for [Omarchy](https://omarchy.org/). It pairs Vim-style navigation (`j`/`k`, `Ctrl+K`) with a direct Reader API connection, desktop Secret Service keyring security, local caching, and one-click Markdown export with YAML frontmatter straight into Neovim, VS Code, or Obsidian. It’s a small, opinionated tool, and it shaved friction off something I do every single day.

{{< figure src="omawise.jpeg" alt="Screenshot of the Omawise desktop reader showing a three-pane dark interface with contents sidebar, article text, and document metadata panel" caption="Omawise in action: a keyboard-first Qt Quick companion for Readwise Reader with table of contents navigation, document metadata, and tag management." >}}

## Building Guardrails for Agents That Ship: CEO Playbook & Hugo Site Tools

If you write about systems thinking, your own publishing stack shouldn’t be a black box.

* **[CEO Playbook](https://github.com/jjanuszczak/ceo-playbook)** is the platform powering [januszczak.org](https://januszczak.org), a living record of nearly 200,000 words of operating playbooks, weekly *Signals*, and technical dispatches from *The Engine Room*.
* **[Hugo Site Tools (`hs`)](https://github.com/jjanuszczak/hugo-site-tools)** is the Go toolkit I built around it so both human editors and AI agents can safely operate the site. An agent doesn’t just need permission to run a command; it needs a loop to **discover, act, verify, and report**. `hs` provides a CLI, TUI, and local web workspace to audit front matter, run production-equivalent builds without touching `public/`, compare local URLs against live sitemaps, and output structured JSON or SARIF findings.

{{< figure src="hs-splash.png" alt="Terminal screenshot of Hugo Site Tools TUI showing the main action menu for content browsing, building, and auditing a Hugo site" caption="The Hugo Site Tools (hs) terminal interface, giving both human editors and AI agents a structured loop to browse, build, and audit the site." >}}

## What’s Still in Stealth

These six public repos are only the visible tip of the iceberg. Alongside them, I’ve been quietly running stealth experiments, testing where agentic workflows collide with capital allocation, regulatory complexity, and real-world operational bottlenecks. Some will graduate into standalone ventures or advisory tools. Others will hit a wall and get killed. Both outcomes are valuable when you’re actually testing against reality.

---

## The Takeaway: The Terminal Is Your Chalk Circle

After a year of writing code, debugging agents, and breaking my own workflows, one truth is unmistakable: **AI is not a spectator sport.**

When you get your hands dirty, the hype evaporates in 48 hours. You stop asking vague boardroom questions like *"Will AI replace our workforce?"* and start asking the sharp, investable questions that actually decide winners:

* Where is the canonical system of record?
* How do we turn unstructured noise into auditable, versioned memory?
* Where are the hard contracts that keep autonomous agents from drifting?

You can’t outsource intuition. Whether you’re a board director greenlighting a transformation roadmap or a founder building the next category leader, the best strategic bet you can make this year is to step out of the slide deck, open the terminal, and build something that solves *your* real-world problem. (For more on this mindset, see [The Terminal is Your Chalk Circle]({{< ref "lab/chalk-circle" >}}).)

{{< faq >}}
  {{% faq-item question="Why should executives and board directors build with AI tools personally?" %}}
  Hands-on building eliminates hype within days and exposes where models hallucinate, where workflows break, and where human judgment is still required. That direct experience helps leaders ask sharper questions about systems of record, data contracts, and governance instead of funding innovation theater.
  {{% /faq-item %}}
  {{% faq-item question="What does it mean that reliable AI agents need contracts, not better prompts?" %}}
  Prompt engineering alone cannot prevent silent overwrites or drift in production workflows. Reliable agentic systems require strict record schemas, versioned storage such as Git, and policy-gated review queues where agents stage evidence-backed proposals for human approval.
  {{% /faq-item %}}
  {{% faq-item question="What open-source projects are featured in this Engine Room dispatch?" %}}
  The dispatch covers six public repositories: CRM-LLM and Vex (Markdown-and-Git relationship memory), Margo (a Go-based Markdown presentation engine), JOG (a JavaScript-first UI framework for internal tools), Omawise (a Qt Quick desktop companion for Readwise Reader), and Hugo Site Tools (a Go toolkit for auditing and building Hugo sites safely with agents).
  {{% /faq-item %}}
{{< /faq >}}

Featured Image by [SpaceX-Imagery](https://pixabay.com/users/spacex-imagery-885857/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=693251) from [Pixabay](https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=693251)
