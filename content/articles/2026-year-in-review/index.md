---
title: "2026 Year in Review: After 112 Posts and 170,000 Words, What Actually Mattered"
date: 2026-12-29T13:06:27+08:00
summary: "A synthesis of 112 posts and 170,680 words published in 2026 across CEO Playbook and weekly Signals, unpacking the core themes, market shifts, and what to watch in 2027."
description: "Looking back at 2026 by the numbers: 112 published entries, 49 weekly Signals editions, and the strategic shifts in AI engineering, fintech infrastructure, venture building, and capital allocation that will define 2027."
categories:
  - "Essays"
tags:
  - "artificial-intelligence"
  - "systems-thinking"
  - "venture-building"
  - "capital-allocation"
  - "stablecoins"
  - "software-engineering"
  - "long-term-thinking"
showReadingTime: false
showTableOfContents: true
draft: false
status: agent-pending
about:
  - name: "Artificial intelligence"
    url: "https://en.wikipedia.org/wiki/Artificial_intelligence"
  - name: "Systems thinking"
    url: "https://en.wikipedia.org/wiki/Systems_thinking"
  - name: "Financial technology"
    url: "https://en.wikipedia.org/wiki/Fintech"
mentions:
  - name: "Stablecoin"
    url: "https://en.wikipedia.org/wiki/Stablecoin"
  - name: "Venture capital"
    url: "https://en.wikipedia.org/wiki/Venture_capital"
  - name: "Open-source software"
    url: "https://en.wikipedia.org/wiki/Open-source_software"
citations:
  - title: "Hugo Site Tools on GitHub"
    url: "https://github.com/jjanuszczak/hugo-site-tools"
  - title: "Stablecoins: A Global Strategic Analysis"
    url: "https://januszczak.org/research/stablecoins/"
  - title: "The Global Business Readiness Index (GBRI)"
    url: "https://januszczak.org/research/gbri/"
---

Every year-end review tempts you to smooth over the noise and pretend you had a grand thesis from January 1. Looking back at my actual publishing record for 2026 tells a much more honest story.

This was the year I stopped treating AI and new market infrastructure as boardroom discussion topics and turned my own workflow into a live R&D lab. Writing every week forced me to test what actually held up under operational pressure and what collapsed on contact with reality.

{{< quick-answer >}}
In 2026, I published 112 entries totaling 170,680 words across articles, "engine room" lab notes, deep research reports, videos, and weekly Signals editions. Across both my own writing and the market trends tracked in Signals, one conclusion stands out: production has become cheap, so durable advantage now sits in verification, data contracts, owned context, and real-world infrastructure.
{{< /quick-answer >}}

## What Do the 2026 Publishing Numbers Show?

Using my own AI generated [tools]({{< ref "lab/hugo-site-tools" >}}) to audit the repository through December 29, 2026, the site's output for the year breaks down as follows:

| Section | Published Entries (2026) | Total Words | Average Words / Entry |
| :--- | :---: | :---: | :---: |
| **Signals** (Weekly Market Synthesis) | 49 | 60,304 | 1,230 |
| **Articles** (Essays & Playbooks) | 34 | 47,456 | 1,395 |
| **Research** (Deep-Dive Reports) | 2 | 33,298 | 16,649 |
| **The Engine Room** (Lab Dispatches) | 21 | 26,407 | 1,257 |
| **Videos** (Talks & Panels) | 4 | 2,813 | 703 |
| **Portfolio & Books** | 2 | 402 | 201 |
| **Total 2026 Output** | **112** | **170,680** | **1,524** |

That volume was not the result of chasing a content calendar. It came from running a consistent loop: read widely, build tools to test ideas in the terminal, and publish what survived the collision.

### Breakdown by Category

Across the 63 categorized entries (excluding 46 uncategorized entries), **Technology** led by post count (31 posts, 38,858 words), while **Fintech** nearly matched it in total word volume (11 posts, 37,903 words) due to the 26,141-word stablecoins research report.

{{< chart >}}
type: 'bar',
data: {
  labels: ['Technology', 'Fintech', 'Strategy', 'Venture Building', 'Energy Transition', 'Leadership', 'Essays'],
  datasets: [
    {
      label: 'Posts',
      data: [31, 11, 8, 7, 3, 2, 1],
      yAxisID: 'y',
      backgroundColor: 'rgba(59, 130, 246, 0.75)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    },
    {
      label: 'Words',
      data: [38858, 37903, 15025, 10900, 4144, 3401, 1828],
      yAxisID: 'y1',
      backgroundColor: 'rgba(16, 185, 129, 0.65)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 1
    }
  ]
},
options: {
  responsive: true,
  interaction: { mode: 'index', intersect: false },
  scales: {
    y: {
      type: 'linear',
      position: 'left',
      beginAtZero: true,
      title: { display: true, text: 'Posts' }
    },
    y1: {
      type: 'linear',
      position: 'right',
      beginAtZero: true,
      grid: { drawOnChartArea: false },
      title: { display: true, text: 'Words' }
    }
  }
}
{{< /chart >}}

### Top 10 Tags by Volume

At the tag level across all 112 published entries, `artificial-intelligence` (83 posts, 104,889 words) and `systems-thinking` (71 posts, 103,235 words) formed the intellectual spine of the year, followed by `reading-list`, `software-engineering`, `venture-building`, and `capital-allocation`.

{{< chart >}}
type: 'bar',
data: {
  labels: [
    'artificial-intelligence',
    'systems-thinking',
    'reading-list',
    'software-engineering',
    'venture-building',
    'capital-allocation',
    'organizational-design',
    'platform-economics',
    'productivity',
    'knowledge-management'
  ],
  datasets: [
    {
      label: 'Posts',
      data: [83, 71, 50, 47, 34, 33, 32, 24, 23, 19],
      yAxisID: 'y',
      backgroundColor: 'rgba(59, 130, 246, 0.75)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    },
    {
      label: 'Words',
      data: [104889, 103235, 62132, 66112, 44729, 54334, 46462, 28672, 29497, 22895],
      yAxisID: 'y1',
      backgroundColor: 'rgba(16, 185, 129, 0.65)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 1
    }
  ]
},
options: {
  responsive: true,
  interaction: { mode: 'index', intersect: false },
  scales: {
    y: {
      type: 'linear',
      position: 'left',
      beginAtZero: true,
      title: { display: true, text: 'Posts' }
    },
    y1: {
      type: 'linear',
      position: 'right',
      beginAtZero: true,
      grid: { drawOnChartArea: false },
      title: { display: true, text: 'Words' }
    }
  }
}
{{< /chart >}}

## What Were the Dominant Themes in My 2026 Writing?

Across the 34 articles, 21 engine room dispatches, 2 research reports, and 4 videos published this year, my writing converged around four interconnected themes.

### 1. From Vibe Coding to Agentic Engineering and Contracts

In January, I started by examining where traditional software moats erode when anyone can prototype quickly ([Moats in the Era of Vibe Coding]({{< ref "articles/moats-vibe-coding" >}})) and why generative AI excels at discovery without replacing human accountability ([From Discovery to Knowledge]({{< ref "articles/discovery-to-knowledge" >}})).

By mid-year, hands-on building shifted that thesis from theory to architecture. Across Lab entries on deterministic evals, prompt diets, loss functions, and open-source tools like `vex`, `margo`, `jog`, and `hs`, the pattern became unmistakable: **reliable agents need contracts, not better prompts.** AI coding agents can generate plausible output at remarkable speed, yet they do not feel the future maintenance pain that disciplines human engineers ([AI Agents Do Not Feel Pain]({{< ref "articles/human-pain-as-an-optimizer" >}})).

**What it means and my take:** Moving from the boardroom into the engine room ([I Spent Years in the Boardroom. This Year, I Moved Into the Engine Room.]({{< ref "articles/engine-room" >}})) proved that the executive bottleneck in AI is no longer model capability. It is system design: defining canonical systems of record, keeping humans in the approval loop, and measuring operating outcomes rather than demo velocity.

### 2. Financial Plumbing Over Whitepapers

My fintech writing this year focused relentlessly on infrastructure over hype. From revisiting how we shipped PHX in the Philippines while others debated whitepapers, to publishing a 26,141-word global analysis of stablecoins ([Stablecoins: A Global Strategic Analysis]({{< ref "research/stablecoins" >}})) and unpacking capital markets tokenization ([Tokenization Is the Capital Markets Upgrade]({{< ref "articles/tokenization-is-the-capital-markets-upgrade" >}})), the throughline was clear.

Compliance, credit data, and settlement rails are not back-office afterthoughts. Whether analyzing Basel capital efficiency, open banking's roots in credit bureaus, or treating lending like inventory management, the winners are building **trust as infrastructure** ([Trust as Infrastructure]({{< ref "articles/trust-as-infrastructure" >}})).

**What it means and my take:** Financial services are entering an agentic era where banks and fintechs win by becoming dependable, API-first infrastructure rather than shipping surface-level features. The institutions that treat compliance and data integrity as growth engines will capture the next wave of transaction volume.

### 3. Capital Discipline and the Return of Atoms

After fifteen years of software-only venture orthodoxy, 2026 forced a reckoning with physical reality. Across essays on corporate venture building versus CVC, EV mobility in Southeast Asia, energy infrastructure, and venture sizing ([Does More Venture Funding Make Startups Worse?]({{< ref "articles/does-more-venture-funding-make-startups-worse" >}})), two truths stood out: raising too much capital before product-market fit turns cheap experiments into expensive commitments, and AI is forcing venture capital to break its software addiction ([Investing in Atoms]({{< ref "articles/vc-atoms" >}})).

**What it means and my take:** In both frontier tech and emerging markets like Southeast Asia, distribution, hardware economics, and local operating discipline still decide outcomes. You cannot software-patch your way around missing energy grids, poor unit economics, or premature scaling.

### 4. Sovereign Knowledge and Attention Architecture

If AI makes generating words effortless, it also floods every feed with derivative noise. Throughout the year, I explored how individuals and enterprises protect institutional memory: from turning a CRM into a Markdown-native knowledge base, to [putting a market price on internal email archives]({{< ref "articles/10-million-inbox" >}}), to defending RSS and user-owned readers against algorithmic restatements ([The Restatement Loop]({{< ref "articles/the-restatement-loop" >}})).

**What it means and my take:** Attention and context are scarce assets. Leaders who own their information pipelines and structure their institutional memory will out-think those who outsource reading and judgment to generic summaries.

## What Market Trends Emerged Across 52 Weeks of Signals?

Publishing 49 weekly editions of *Signals* (I missed a few weeks while on vacation, but in any event I still managed 60,304 words of curated market synthesis) offered a real-time barometer of where operator and investor sentiment actually moved over the year. Four macro trends dominated the stream.

### 1. The Harness Beat the Model While Enterprise AI Hit Pilot Purgatory

Early in 2026, market chatter centered on model benchmarks and "vibe coding." By Q3 and Q4, the sharpest practitioners had moved on to **agent harness engineering**: context graphs, sub-400ms latency, automated feedback loops, and deterministic verification. At the same time, non-tech enterprise AI repeatedly stalled in "botsitting" and pilot purgatory because companies bolted chatbots onto broken processes without redesigning workflows or assigning accountable principals.

### 2. SaaS Unbundling and Distribution Inversion

Signals tracked a steady erosion of traditional seat-based SaaS assumptions. Outcomes-based service models began replacing passive software licenses, lean and post-hierarchy operating models gained traction, and SaaS distribution started pivoting from free trials toward open-source agent skills and Model Context Protocol (MCP) integrations.

### 3. Stablecoins and Permissionless Rails Went Institutional

Week after week, stablecoins and tokenization moved from crypto-native niches into core financial plumbing: from virtual cards and autonomous machine payments, to major exchanges tokenizing public equity indices, to stablecoins emerging as meaningful buyers of sovereign debt and non-USD payment corridors. Meanwhile, enterprise private blockchains continued to lose ground to open, permissionless rails.

### 4. Physical Infrastructure and Zero-Cost Verification

As hundreds of billions in AI capex collided with grid and hardware constraints, Signals highlighted a sharp divergence between infrastructure buildout and enterprise value capture. By December, a second shift arrived: verification itself became cheap and fast, with AI-assisted audits exposing legacy flaws and formal verification accelerating.

**My overall take on 2026 market trends:** The market spent 2026 shedding its illusions. Hype around effortless AI transformation gave way to hard engineering questions about harnesses, governance, energy, and settlement rails. Operators who stayed grounded in unit economics and system architecture quietly pulled ahead.

## What Are the Overall Insights from 2026?

If I distill 170,680 words into three durable insights from 2026, they are:

1. **Production is cheap; verification and judgment are the bottleneck.** When code and prose cost near zero to generate, competitive advantage shifts to problem selection, architectural taste, and deterministic testing.
2. **Context is the new moat.** Generic models are commodities. Proprietary, well-structured, versioned institutional memory is what makes an organization's AI systems useful.
3. **Infrastructure compounds faster than features.** Whether in programmable money (stablecoins and tokenization), energy grids, or agent-ready banking APIs, durable value is accruing to the underlying rails.

## What Should Leaders Look Out For in 2027?

Based on the patterns captured across this year's articles and Signals, five shifts deserve close attention in 2027:

* **From AI Seats to Accountable Agent Harnesses:** Enterprise buyers will stop paying for passive copilots and demand auditable workflows with explicit data contracts, human approval gates, and measurable return on operating metrics.
* **Agentic Commerce Pressuring Legacy Banking Margins:** Automated treasury sweeps, machine-to-machine payment rails, and non-USD stablecoin settlement will force incumbent banks to defend deposits and modernize core APIs faster than their roadmaps assume.
* **The Capex-to-Cashflow Reckoning:** With massive infrastructure capital already deployed, 2027 will test which AI companies and enterprise programs produce real cashflow versus narrative insulation.
* **Energy and Physical Constraints as Strategic Bottlenecks:** Power availability, grid interconnects, and hardware supply chains will increasingly govern the pace of digital and industrial scaling, creating asymmetric opportunities in energy transition infrastructure.
* **A Premium on Owned Distribution and Direct Signal:** As synthetic content saturates algorithmic platforms, direct channels (curated newsletters, RSS, and high-trust communities) will become essential assets for founders and executives.

2026 rewarded builders who stepped into the terminal and tested ideas against reality. In 2027, the gap between those who talk about transformation and those who architect the underlying systems will only widen.

{{< faq >}}
  {{% faq-item question="How much content was published on CEO Playbook in 2026?" %}}
  Through December 29, 2026, CEO Playbook published 112 entries totaling 170,680 words across 49 weekly Signals editions, 34 articles, 21 Engine Room lab dispatches, 2 deep-dive research reports, 4 videos, and 2 portfolio and book entries.
  {{% /faq-item %}}
  {{% faq-item question="What was the biggest lesson from building AI systems in 2026?" %}}
  Reliable AI agents depend on strict data contracts, versioned systems of record, and deterministic evaluations rather than clever prompts. Because agents do not feel maintenance pain, human engineers and leaders must own architecture and verification.
  {{% /faq-item %}}
  {{% faq-item question="What are the top trends to watch in 2027?" %}}
  Key shifts to watch in 2027 include the move from seat-based AI tools to accountable agent harnesses, agentic commerce and stablecoin rails pressuring banking margins, a capex-to-cashflow reckoning in AI, physical energy constraints shaping growth, and a growing premium on owned distribution and institutional memory.
  {{% /faq-item %}}
{{< /faq >}}

*Featured image by [Animal Planet](https://pixabay.com/users/animalplanetearth-17944309/?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9994642) from [Pixabay](https://pixabay.com//?utm_source=link-attribution&utm_medium=referral&utm_campaign=image&utm_content=9994642)*