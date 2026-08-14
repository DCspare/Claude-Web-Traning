# MASTER RESOURCES & REFERENCE LIBRARY
> **Audience:** written to be usable by anyone — Claude, a different AI coding tool, or a human developer — with no assumption of a specific platform beyond what's named in each entry.
> Private working file, split out from `project_knowledge_base.md`. Consolidates every site/tool/repo/library discussed across all Training Sets into one browsable reference.
> Cross-reference: full reasoning/context for *why* each entry matters lives in `project_knowledge_base.md`.

---

## 1. DESIGN INSPIRATION GALLERIES
| Site | Best for | Notes |
|---|---|---|
| **Awwwards.com** | Craft-level visual excellence, judged scoring | Skews high-budget/animation-heavy |
| **Godly.website** | Cutting-edge motion/scroll/AI/portfolio sites | Tighter curation than Awwwards |
| **Siteinspire.com** | Filterable by style/type/subject/platform | Editorial/minimalist leaning |
| **Land-book.com** | Landing pages, filterable by section | Best when stuck on one specific section |
| **Lapa Ninja** | Landing page patterns | Pairs with Land-book |
| **Httpster.net** | General curated showcase | Free, mid-tier |
| **Mobbin.com** | Real mobile+web app UX flows | Best for production UI patterns, our default |
| **Refero.design** | Real product UX research | Pairs with Mobbin |
| **One Page Love** | One-page layouts | Good for portfolio/single-page client sites |
| **Dribbble.com / Behance.net** | Broad creative direction | Ideation only, not production reference |
| **Unsection** | 2,000+ curated sections + free SVG library | Zoom into one component type |
| **Footer** | Dedicated to footer design | Niche but useful, footers chronically under-designed |

## 2. COMPONENT LIBRARIES & UI KITS
- **HeroUI.com**, **Reactbits.dev**, **ui.aceternity.com**, **shadcn/ui** (code copied into project, not a dependency)

## 3. 3D / WEBGL / MOTION TOOLS
- **Threejs.org**, **Spline.design**, **Animejs.com**, **GSAP + ScrollTrigger**, **Lenis** (smooth-scroll pairing), **lusion.co** (case-study reference, not a tool)

## 4. AI-ASSISTED DESIGN/PROMPT LIBRARIES
- **motionsites.ai** — AI-prompt library for hero sections/landing pages, pasted into Cursor/Lovable/Bolt/Claude. Paid Power tier confirmed ($497→$199/year at time of research). ⚠️ **Free tier status unconfirmed** — independent reviews genuinely disagree (one says "includes a free tier for initial exploration," others hedge "may be available"); the official pricing page as fetched only showed the paid plan. Don't assume free access without checking the live site directly. Output still needs Hallmark anti-slop check before shipping regardless of tier.
- **Magic UI** — a confirmed, unambiguous free alternative: 150+ free and open-source animated React/Tailwind/Motion components, built as a companion to shadcn/ui (already in our stack). No free-tier ambiguity — the component library itself is open source; only separate Pro blocks/templates cost money. Closest genuinely-free substitute for motionsites' hero/background effects, though it's assembled component-by-component rather than delivered as a whole templated landing page.
- **motion.page** — related no-code animation/site tool with its own showcase gallery.

## 5. ANIMATION TYPE REFERENCE — the 31 categories (SVGator)
1. Real-Time Rendering 2. Scrollytelling 3. AR/VR Motion Graphics 4. Expressive Typography Animations 5. Real-Time Collaborative Animations 6. Ambient Background Motion 7. Line Animation 8. Self-Drawing Animation 9. Morphing Animation 10. Animated Logos 11. Animated Icons 12. Microinteractions/UI Animation 13. Character Website Animations 14. Faux 3D Animation Effects (cheap alt to real 3D — fits our budget constraint) 15. Vertical/Horizontal Scrolling Effects 16. Mixed Media Animation 17. Liquid Motion Effects 18. Animated Gradient Effects (check vs. Hallmark's purple-gradient-hero anti-pattern) 19. Isometric Animation 20. Background Website Animations 21. Doodle Web Animations 22. Page Transition Effects 23. Hero Section Web Animations 24. Loading Skeleton Screens 25. Loading Animations/Preloaders (ties to priyanshu-reel lesson) 26. Hover Web Animation Effects 27. Neumorphic Animation 28. Glassmorphic Animation (ties to Apple's Liquid Glass) 29. Claymorphic Animation 30. Animated Flipbooks 31. Stop-Motion Animation Effect
**Use:** shared vocabulary for scoping "what kind of motion" with a client; not every category needs to be used just because it exists (Hallmark restraint principle).

## 6. DESIGN SYSTEM / DOCUMENTATION REFERENCE
- **github.com/VoltAgent/awesome-design-md** — real-brand DESIGN.md examples
- **github.com/Nutlope/hallmark** (usehallmark.com) — installable anti-AI-slop skill, 69-gate checklist
- **ColorBrewer**, **Okabe–Ito 8-color palette** — accessible/colorblind-safe palette references

## 7. SECURITY/FRAMEWORK REFERENCES
- **OWASP API Security Top 10 (2023)**, **OWASP Top 10 for LLM Applications (2025)**

## 8. BAAS / HOSTING / AI-API DEFAULT STACK
- **Supabase** (default), Firebase, Appwrite, PocketBase
- **Cloudflare Pages** (default), Vercel (⚠️ free tier bans commercial use), Netlify, Render
- **Gemini, Groq, OpenRouter, DeepSeek** — AI integration stack

## 9. AI AGENT SKILLS FOR CLAUDE CODE / CURSOR / CODEX (design + animation + 3D)
| Skill/Directory | What it is | Best for |
|---|---|---|
| **agenticskills.io** | Master directory — 185+ skills, 195+ MCP servers, 15 pre-built workflows | First stop before assuming a skill doesn't exist |
| **freshtechbro/claudedesignskills** (MIT) | 27 plugins/22 skills covering Three.js, GSAP+ScrollTrigger, R3F, Framer Motion, Babylon.js, A-Frame/WebXR, PlayCanvas, PixiJS, Locomotive Scroll, Barba.js, React Spring, AOS, Anime.js, Lottie, Blender, Spline, Rive, Substance 3D | Broadest single-install option covering our whole animation stack |
| **CloudAI-X/threejs-skills** (2,385★) | 10 focused Three.js sub-skills | Deep Three.js-only coverage |
| **greensock/gsap-skills** (official, 12.3k★, MIT) | Official GSAP skill. ⚠️ Since Webflow acquired GSAP, all formerly-paid Club GSAP plugins (SplitText, MorphSVG) are now 100% free incl. commercial. Confirms: prefer `x`/`y`/`scale`/`rotation` over raw `top`/`left`/`width`/`height`; use `autoAlpha` not `opacity`; clean up ScrollTrigger/SplitText on unmount | Our default GSAP reference |
| **LottieFiles/motion-design-skill** | Philosophy-first, implementation-agnostic. 8-step checklist, Disney's 12 principles adapted for UI, emotion-to-motion mapping. **Supports 40+ AI agents** (Claude Code, Cursor, Codex, GitHub Copilot, and more). Internal structure: `director/` folder (core philosophy, decision framework, Disney principles, 4 motion "personality" archetypes, emotion-mapping, choreography, narrative structure, platform/a11y/performance context-adaptation) + `patterns/` folder (ready-to-use recipes for entrance/exit and state-feedback animations — success/error/loading/hover) | The missing judgment layer above all our mechanics-focused animation training — read before applying mechanical skills |
| **AThevon/genjutsu** | Orchestrator spanning web (GSAP/Framer/CSS/Three.js/Canvas) + Android (Compose Motion/M3 Expressive) + Apple (SwiftUI) | Only one spanning web AND native mobile — reach for on cross-platform projects |

**Additional entries (Training Set #20):**
| Skill/Tool | What it is | Install/use | Best for |
|---|---|---|---|
| **UI UX Pro Max** (`nextlevelbuilder/ui-ux-pro-max-skill`) | Searchable design-intelligence database: 50 UI styles, 21 palettes, 50 font pairings, 20 chart types, UX guidelines, 8 stacks. Activates FIRST before implementation | `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill` or standalone `uipro` CLI (`uipro init`, offline mode available) | First-pass design-direction generator — check output against Hallmark before committing |
| **21st.dev** | Community component registry — 727k+ builders, 10k+ components (Aceternity/Magic UI/shadcn/Origin UI + 30 more, all indexed). Code copied into repo, not a dependency | "Copy prompt" → paste into Claude Code/Cursor/v0/Lovable, or classic `shadcn` CLI. Free tier: 2 copies/day | Faster default first stop than checking each sub-library individually |
| **Motion.dev** (formerly Framer Motion, MIT, v12+) | React/JS/Vue animation, "built for AI." Independent transform animation, scroll-linked motion, native gestures, `layout` prop, spring physics, `AnimatePresence`. Claims APIs ~90% smaller than GSAP equivalent | `npm install motion`. Companion: **Motion UI** (pre-built performance-graded sections), **AI Kit** (agent-facing docs) | React `layout` animations, native gestures. **MotionScore (score.motion.dev)** — free animation-performance auditor, S-F grade — add to CWV pre-launch checklist for motion-heavy builds |

## 10. MORE ANTI-SLOP DESIGN SKILLS
| Skill | Approach | Install | Notes |
|---|---|---|---|
| **Impeccable** (`pbakaus/impeccable`, ~48k★) | "Worlds/challengers" — multiple human-curated design systems compete against the model's default instinct, winner committed fully. 58 automated checks. `PRODUCT.md` brief-capture. Live-mode Chrome extension, CLI for CI | `npx impeccable install` | Most-praised anti-slop tool found; Chrome extension useful for auditing competitor sites |
| **Huashu Design (花叔)** (`alchaincyf/huashu-design`, ~21.5k★, MIT) | HTML-native prototypes/slides/animations, MP4 export. 20 philosophies + 40-style library. **Hard gate: 3 real generated variants required before execution** | Claude Code skill mechanism, agent-agnostic | The "3 real variants" discipline worth adopting regardless of tool |
| **Taste Skill** (`Leonxlnx/taste-skill`, tasteskill.dev) | 13 sub-skills: default v2 (project-type→design-system map), GPT/Codex variant, image-to-code, redesign-skill (audit-first), style variants, output-skill (no placeholders), stitch-skill | `npx skills add Leonxlnx/taste-skill --skill "design-taste-frontend"` | Project-type→design-system decision table; separate redesign-vs-greenfield protocols |

**Practical note:** four independent tools (Hallmark + these 3) converge on nearly identical anti-slop principles — real industry consensus, not one tool's opinion.

## 11. TESTING / QA / CI-CD
| Tool | What it is | Install/use | Why it matters |
|---|---|---|---|
| **Playwright** (`microsoft/playwright`) | Official MCP server + 3 test-agent roles (planner/generator/healer), ARIA snapshots instead of brittle CSS selectors | `npm install -D @playwright/mcp`, register in `.mcp.json`. Companion CLI saves compact YAML snapshots (~4x fewer tokens) but needs shell access | Fills Gap #6 (testing/QA+CI/CD). Agent actually drives a real browser and verifies live DOM before writing tests |

## 12. ICON LIBRARIES
| Library | Count/style | Best for | License |
|---|---|---|---|
| **Lucide** | 1,500+, 24px grid, 2px stroke | **Our default** — shadcn/ui ships with it internally | MIT |
| **Phosphor Icons** | 7,700-9,000+, 6 weights | Consistent weight variation across states | MIT |
| **Heroicons** | ~292-450, curated | Tailwind-heavy projects | MIT |
| **Tabler Icons** | 5,000-5,900+ | Largest free fallback for niche icons | MIT |
| **Simple Icons / Devicon** | Brand/tech logos | "Built with X" sections only, not general UI | Free |

**Rule:** one primary library per project, never mix. Default: Lucide → Phosphor (multi-weight) → Tabler (fallback).

## 13. VIDEO TOOLING — CREATION vs. COMPREHENSION
| Tool | Purpose | Real caveats |
|---|---|---|
| **Remotion + Claude Code Agent Skill** | Video CREATION — React components → Claude generates composition → renders MP4/WebM/GIF via code. 28 rule files, 9 component patterns, 7 transitions, serverless rendering | Real learning curve if not React-comfortable (contradicts some "no learning curve" marketing). ⚠️ Licensing: free for individuals/very small teams (~<3-4 employees), commercial license above that. Complements After Effects (AE = one-off artistic, Remotion = repetitive/scaled production), not a replacement |
| **bradautomates/claude-video** (`/watch`, MIT, 6.3k★) | Video COMPREHENSION — downloads (yt-dlp), extracts frames (scene-aware), transcribes (captions/Whisper fallback), hands to Claude in one pass. Fork `mathiaschu/watch` does local transcription | Works across Claude Code/Codex/Cursor/50+ hosts | **Confirmed NOT usable in claude.ai's standard chat sandbox** (network allowlist excludes video hosts) — works in a real Claude Code CLI setup with open network access |

**Practical note:** not alternatives — Remotion produces new video, claude-video analyzes existing video (e.g. competitor reels before building something inspired by it).

## 14. RAPID SCREEN PROTOTYPING (per Training Set #27)
| Tool | What it is | Real caveats |
|---|---|---|
| **Google Stitch** (Google Labs, free w/ usage limits) | Text/sketch/voice → full UI screens, powered by Gemini (2.5 Flash standard / 2.5 Pro experimental). March 2026 update: multi-screen generation (up to 5 connected screens, auto user-journey mapping), infinite canvas, voice input. Exports to Figma (editable layers), HTML/CSS/Tailwind/React, or Google AI Studio/Antigravity for full-app build. **Notably: exports/imports design rules as a `DESIGN.md` file** — independent validation of the exact format our own design-system practice (Sets #4/#10/#23) already uses. | No fine-grained in-tool editing (regenerate-only, can't select/adjust individual elements like Figma). UI-only — not for presentations/marketing assets. Free tier usage-limited (350 standard + 200 experimental generations/month as of latest review, ⚠️ verify before relying on it). Strongest for speed of idea→prototype exploration, weakest on depth/polish — good fit for rapid screen mockups before a full build, not a replacement for real design refinement. |

**Practical adoption:** use for exactly what Hacky proposed — generating quick multi-screen mockups to validate a direction before committing to a full app/website build, then hand off via its DESIGN.md export or Figma export into our actual build process (Sets #4/#12/#23), not as the final design tool itself.

## 15. AI-AGENT-CONNECTED DESIGN RESEARCH & BUILD TOOLS (per Training Set #28 — Mobbin's own MCP demo video)
| Tool | What it is | Real caveats |
|---|---|---|
| **Mobbin MCP** (mobbin.com/mcp) | Connects an AI agent directly to Mobbin's 600,000+ real screen/flow library for live research — compares patterns across competitors, cites sources, produces a structured comparison report before design work starts. Works with Claude, Codex, Cursor, Antigravity, "and a lot more." Demonstrated uses: cross-competitor comparison (e.g. DoorDash vs Uber Eats checkout), fast pattern lookups ("show 10 empty states from productivity apps" — ties to Set #18), cited copywriting suggestions, cross-industry remixing, edge-case research. | ⚠️ Requires a **paid** Mobbin plan (not free) — verify actual pricing before assuming it fits our budget constraint. Honest limitation stated directly in Mobbin's own demo: it can't decide what to prioritize/keep/cut — that's still a human call. |
| **Paper.design** | Code-native design canvas (built on real HTML/CSS/DOM, not a proprietary format) with a genuinely **bidirectional** official MCP server — an agent can both read AND write to the actual design file (move elements, update text, sync tokens with code), unlike most Figma-MCP bridges which lean read/inspect-only. Setup: install Paper Desktop, connect via MCP (e.g. `claude mcp add paper`). | Free tier: 100 MCP tool calls/week. Pro: $16/user/month for 1M calls/week. Newer/less mature ecosystem than Figma — worth using specifically for AI-agent-driven iterative work where Figma's export round-trip has been the actual friction point, not as an automatic full replacement for Figma. |

**Workflow lesson worth adopting regardless of which specific tools we use (the real takeaway from this video, more than either tool individually):** chain a *research* MCP tool (Mobbin) with a *build* MCP tool (Paper or Figma) as two distinct stages — research first to ground decisions in real shipped patterns with citations, then build/solve one specific design problem at a time rather than one-shotting a whole screen from a bare prompt. This is the same discipline as Huashu Design's 3-variant gate and Hallmark's macrostructure-first rule (Sets #10/#21), now demonstrated as an actual two-tool pipeline rather than a single-tool instruction.

## 16. DATA EXTRACTION / SCRAPING TOOLS (per Training Set #29 — hardware/Colab-dependent, not usable on current low-spec setup)
| Tool | What it is | Real caveats |
|---|---|---|
| **ScrapeGraphAI** (`ScrapeGraphAI/Scrapegraph-ai`, 28.6k★, MIT) | AI-powered web scraping library — plain-language prompt + URL → structured data extraction via LLM + graph logic, instead of hand-written selectors. Works with OpenAI/Groq/Gemini/Azure/local Ollama models. Also offers a paid managed API (handles browser rendering/proxies/scaling) if self-hosting isn't wanted. | Needs Playwright (real browser automation) + LLM calls — genuinely needs decent hardware or Colab, not viable on the current low-spec laptop alongside everything else. Legitimate use cases: competitor research, content migration for client work, monitoring reference sites — not a client-acquisition tool. |
| **kiryano/Scout** — ⚠️ **NOT RECOMMENDED, logged with caution attached, not for adoption** | Lead-gen CLI tool: scrapes Instagram/TikTok/Twitch/LinkedIn profiles, extracts emails from bios, SMTP-verifies them, exports to CSV for cold outreach. Small, early-access, single-maintainer project. | **Real problem is legal/ethical, not hardware.** Scraping LinkedIn/Instagram for contact info violates those platforms' ToS (LinkedIn pursues this aggressively); cold-emailing scraped non-consenting contacts directly conflicts with our own Set #14 GDPR/CCPA/DPDP compliance standards — we can't credibly help clients be privacy-compliant while our own outreach method isn't. Also practically risky: this pattern is what gets sending domains blacklisted. **Decision: do not adopt, regardless of future hardware.** Legitimate client-acquisition research is still a genuinely open topic — see `ROADMAP_AND_PENDING_WORK.md`. |

## 17. UI SOUND DESIGN (per Training Set #31 — genuinely new category, none of our prior sets covered audio)
| Tool | What it is | Real caveats |
|---|---|---|
| **UI SFX** (uisfx.com, `romainsimon/uisfx`) | Open-source UI sound-effects library — 936 sounds, 78 semantic interaction cues (hover/press/success/error/notification/checkout/etc.), 12 distinct sonic "feels" (Minimal, Soft, Glass, Arcade, Mechanical, Organic, Dreamy, Sci-fi, Rubber, Cinematic, Studio, Zen) each mapped to a product type. MIT code, **CC0 audio** — fully free. `npm install uisfx`, has an agent-prompt workflow for auto-instrumenting a whole product's sound cues. | **Hard rule from the source itself, worth adopting verbatim: "Sound should reinforce visible feedback, never replace it"** — same accessibility principle as our "never rely on color alone" rule (Set #22), now extended to sound. Strong fit for consumer/mobile/gamified work; weak default fit for formal B2B dashboards/client SaaS unless very sparingly scoped and off-by-default. |

## 18. MCP SERVER / AGENT-SKILL DIRECTORIES (per Training Set #31)
| Directory | Notes |
|---|---|
| **agenticskills.io** (Set #19) | Our original default — 185+ skills, 195+ MCP servers, pre-built workflows |
| **mcpmarket.com** | A separate, comparable directory (categorized similarly: Design Tools, Dev Tools, Browser Automation, DevOps, etc.) |
| ⚠️ **Honest finding:** there is no single canonical "MCP app store" — mcp.so, mcpmarket.com, claudemarketplaces.com, and mcp-marketplace.io are all separate, overlapping-but-not-identical directories. One site's "16,000+ security-scanned tools" claim is unverified marketing copy, not a confirmed audit. | **Practical rule: check at least 2 directories (agenticskills.io + mcpmarket.com) before assuming a tool doesn't exist** — neither is complete on its own. |

## 19. MULTI-MODEL "COUNCIL" TOOLS FOR HIGH-STAKES DECISIONS (per Training Set #32 — real caveats attached, not an unqualified recommendation)
| Tool | What it is | Real caveats |
|---|---|---|
| **hex/claude-council** (339-542★, actively maintained) | Claude Code plugin — queries multiple AI providers (Gemini/OpenAI/Grok/Perplexity) in parallel, shows answers side-by-side. "Agent mode" adds role-based deeper review (security, scalability). Auto-detects high-stakes questions to suggest enabling it. | ⚠️ Agent mode = ~4x more Claude API usage + real third-party API costs. **Privacy issue, not just cost: sends the question to multiple third-party AI companies at once** — direct tension with our Set #5 "never route real customer/sensitive data through a free-tier AI call" rule. |
| **aiwithremy/claude-skills-llm-council** | Simpler single-file skill based on Andrej Karpathy's published LLM Council methodology — 5 AI advisor personas + peer review + a synthesized "chairman's verdict." Works in both Claude Code and Claude Cowork. | Same likely multi-provider privacy consideration as claude-council (not fully confirmed which providers). Its own stated philosophy is worth keeping regardless of whether we install it: it's designed to surface disagreement, not confirm what you already want to hear. |

**Standing rule: council tools are for generic, non-client-specific technical questions only** ("what's the tradeoff between UUID and BIGINT keys" — fine; anything containing actual client code, architecture, or business specifics — not fine) **until/unless self-hosted or single-trusted-provider configurations are confirmed available.** Philosophically, this is the same "force genuine comparison instead of trusting one confident answer" principle as Huashu Design's 3-variant gate and Impeccable's worlds/challengers mechanic (Set #21), just applied to architecture/backend decisions instead of visual design.

## 20. DESIGN EXTRACTION & PAID INSPIRATION LIBRARIES (per Training Set #35 Part 2)
| Tool | What it is | Real caveats |
|---|---|---|
| **Zanwei/design-dna** (683-1000+★, actively maintained) | Agent skill — 3-phase workflow (Structure/Analyze/Generate) turning reference UIs (screenshots/URLs) into a structured "Design DNA" JSON across 3 dimensions: design tokens (measurable), qualitative style (mood/composition/voice), visual effects (WebGL/3D/particles/shaders/scroll motion). Generate phase applies that JSON to new content. Fetches real assets from sources rather than fabricating. Install: `npx skills add zanwei/design-dna -a claude-code -g -y` | One security scan flagged a single "likely real" finding (missing OAuth/API-key validation in the server component) at a 40/100 "SAFE" overall risk score — not alarming, but worth knowing rather than ignoring. **Directly extends our own Set #4/#23 DESIGN.md/token pipeline work with two dimensions (qualitative style, visual effects) our own format doesn't formally separate out** — genuinely worth adopting for real client work, especially "make it feel like [reference site]" briefs. |
| **animmasterlib.dev** | Paid, indie ($4.99-$8 one-time, not subscription), 300 manually hand-coded animated components (60% HTML/CSS/JS, 30% React, 10% Next.js) — scroll, hero, sliders, WebGL shaders, 3D, particles, physics effects. | Manually-written static code, not an AI-agent skill — no auto-integration into a project the way our newer AI-skill tools have. PRO tier ($4.99) gets no future updates, only Premium ($8) does. Trust signals in the marketing are soft (follower counts, not independent reviews) and the page has a mildly pushy conversion pattern worth noting. **Verdict: browse for visual inspiration only (useful for WebGL/physics-effect variety specifically) — not worth paying for given equivalent-or-better free, AI-agent-integrated alternatives already in Sections 9/10/19.** |

## 21. AGENT-NATIVE VIDEO EDITING (per Training Set #35 Part 3 — complements Remotion, Section 13)
| Tool | Purpose | Real caveats |
|---|---|---|
| **veedstudio/open-edit** (VEED's official tool, brand new — beta) | Agent-driven video EDITING (not creation from nothing) — no GUI/timeline, entirely prompt-driven via Claude Code/Codex/Gemini: transcribes audio, auto-designs caption style, cuts/reframes footage, layers motion graphics, **turns slides or entire websites into video, including capturing live web pages**. Editor is Apache-2.0 (open); renderer (VEED Engine) is closed-source but free to use, commercial output sellable at no cost to VEED, non-lock-in (can render via Chrome instead). Install: `npx skills add veedstudio/open-edit`. | ⚠️ **Currently Apple Silicon Mac ONLY** — Intel Mac/Windows/Linux explicitly unsupported (Windows/Linux "planned, depending on demand"). A specific-platform gate, not just a "needs power" one — verify support again before assuming a future non-Apple-Silicon machine unlocks this. Requires a free veed.io account for transcription. Brand new/beta — treat all claims (including VEED's own "2.2x faster" benchmark) as early and unverified. |

**Relationship to Remotion (Section 13):** complementary, not competing. Remotion is code-first (build a video from nothing via React). open-edit is edit-first (edit/caption/repurpose existing footage, slides, or captured webpages). Both parked pending appropriate future hardware — see `ROADMAP_AND_PENDING_WORK.md` for the specific trigger conditions, which differ between the two.

## 22. IMAGE/VIDEO GENERATION FOR CLAUDE + TASTE-LIBRARY PATTERN (per Training Set #37)
| Tool/Pattern | What it is | Notes |
|---|---|---|
| **Higgsfield MCP** (higgsfield.ai) | Gives Claude Code image and video generation it doesn't have natively — routes to multiple underlying models (GPT Image/Nano Banana for stills, model choice for video shifts every few weeks — check current best pick before use). Install via CLI from the Higgsfield site. | ⚠️ **Paid tool with a genuinely limited free tier — not free-to-use for real work.** Free tier: real but capped (watermarked output, small daily/monthly credit allowance, limited to a subset of "selected" models — the strongest models like Veo 3 are paid-tier-only). Paid entry tier starts roughly $9-19/month, scaling to $99-129/month for the top tier, credit-based, cost-per-generation varies significantly by model chosen. **Sources disagree meaningfully on exact current numbers — Higgsfield has restructured pricing multiple times through 2026 — verify live at higgsfield.ai/pricing before relying on any specific figure.** |
| **Structured taste-library app pattern** (not a tool — a technique) | Instead of a plain screenshots folder, have Claude build a small dedicated app that ingests saved design references and auto-generates, per entry: design family (auto-grouped), named vocabulary/keywords, a ready image-generation prompt, and a copy-paste project brief. | **Directly completed by Zanwei/design-dna (Set #35, Section 20)** — design-dna's "Analyze" phase (screenshot/URL → structured JSON profile) is exactly what would populate each entry in a library like this automatically, rather than manually describing each reference by hand. |

## 23. MORE COMPONENT LIBRARIES + ASSET GENERATORS (per Training Set #38, Part 1 — split across multiple responses per Hacky's request)
| Tool | What it is | Real caveats |
|---|---|---|
| **Watermelon UI** (ui.watermelon.sh, `WatermelonCorp/watermellon-registry`) | Genuinely open-source React component registry — 260+ components (buttons, dashboards, charts, modals), copy-paste architecture, shadcn CLI-compatible. React 19 + Tailwind v4 + Radix + Framer Motion. | Confirmed fully free via its own GitHub repo, no ambiguity. Directly usable now — adds to our Set #2/#20/#21 component-sourcing stack alongside 21st.dev/Aceternity/Magic UI. |
| **Motion-Primitives** (motion-primitives.com, `ibelick/motion-primitives`) | Free, MIT-licensed animated component library — Framer Motion + Tailwind, copy-paste or CLI install. Separate paid Pro tier (pro.motion-primitives.com) for advanced templates only — core library unaffected. | A community fork (`itsjwill/motion-primitives-website`) expanded this to 155+ components (adding GSAP/Three.js/SVG-morph/glassmorphism work) and is explicitly positioned as a free, zero-paid-dependency alternative to Aceternity UI and Magic UI — worth checking that fork specifically for broader coverage. |
| **Haikei** (haikei.app) | Free web tool (no signup/credit card required) generating unique SVG background assets — waves, blobs, low-poly grids, gradients, symbols — exportable as SVG/PNG for UI, slide decks, social media. Has a separate pricing page for something beyond the free generators (not yet verified what). | ⚠️ Same caution as motionsites.ai/UI UX Pro Max: fast background generation can just as easily produce the generic gradient/blob look Hallmark's anti-slop rules (Set #10) specifically warn against if used lazily — still needs the same anti-slop check before shipping, not an exemption from it. |

## 24. LOCAL UTILITY TOOLS — genuinely free, NOT hardware-gated like Remotion/open-edit (per Training Set #38, Part 2)
| Tool | What it is | Real caveats |
|---|---|---|
| **mifi/lossless-cut** | Free, open-source, cross-platform FFmpeg GUI for lossless video/audio trimming — direct stream copy, no re-encoding, so it's fast even without powerful hardware. Cuts, merges, extracts audio, fixes rotation, has a basic CLI/HTTP API. | **Usable right now, unlike Remotion/open-edit** — lightweight since lossless cutting doesn't require real rendering. Good for quickly trimming raw footage before feeding it into other tools. Not a full editor (no re-encoding effects/transitions) — that's the deliberate tradeoff for speed. |
| **Handy** (handy.computer, `cjpais/handy`) | Free, open-source (MIT, no paid tier at all — ~20-23k★), fully offline speech-to-text dictation for Mac/Windows/Linux. Press a hotkey, speak, transcribed text pastes into whatever field is focused. Runs locally via Whisper/Parakeet/Moonshine models, no cloud, no account. | ⚠️ Test on the actual low-spec laptop before relying on it — local STT models need real CPU even at their smallest, and this hasn't been verified against our current hardware constraints. If it runs acceptably: useful for dictating notes/documentation or draft captions/scripts faster than typing. |

## 25. SECURITY, WEB-INTELLIGENCE, SEO & DEV-WORKFLOW TOOLS (per Training Set #38, Part 3)
| Tool | What it is | Real caveats |
|---|---|---|
| **Strix** (`usestrix/strix`, 46k★, Apache 2.0) | Autonomous AI penetration-testing agent — actually runs your code and attempts real exploits (IDOR, injection, SSRF, XSS, auth bypass, business-logic flaws, API rate-limit bypass), validates with proof-of-concept, not just static analysis. **Directly maps onto our own Set #15 OWASP checklist** — an automated tester for what we already documented. Runs free locally via Docker, integrates into GitHub Actions CI. | Needs an LLM API key to run (supports local models via Ollama too, so not strictly zero-cost to operate). ⚠️ Only ever point this at our own projects with authorization — it actively attempts exploits. |
| **wigolo** (`KnockOutEZ/wigolo`, AGPL-3.0, "no paid tier, ever") | Local-first web search/fetch/crawl MCP server for AI agents — no API keys, no cloud, $0/query. Search, fetch, crawl, cache, extract, similarity search, change-monitoring, all as MCP tools. Respects robots.txt and rate limits by default. | A genuinely free alternative to paid search APIs for any AI-agent feature needing live web research (ties to Section 13). Solo-maintained, public beta — real and actively developed, but early-stage. |
| **OpenSEO** (openseo.so, MIT) | Open-source, self-hostable, MCP-native SEO suite — keyword research, backlinks, rank tracking, technical audits, AI-search-visibility tracking. Positioned as an Ahrefs/Semrush alternative. | ⚠️ Code is free, but real feature usage runs on a paid DataForSEO backend (self-host with your own key, pay usage-based, or hosted from $10/mo + credits). Google Search Console integration specifically is free. Genuinely cheaper than incumbents (~€119-139/mo), not zero-cost like most of our other tools — a budget-tier option once there's some budget, not a default. |
| **gstack** (`garrytan/gstack`, MIT) | Garry Tan's personal, heavily-opinionated 23-skill Claude Code bundle — product framing, design/eng review, QA, shipping, docs, security review, cross-session memory management. ⚠️ Star count claims (some sources: 127k) are unusually high for this kind of personal tool — treat with skepticism, not verified. | Too personal/opinionated to adopt wholesale. Useful as validation: `/office-hours` independently confirms our own Mandatory Clarification Protocol (Section 16), `/gbrain` independently confirms our own memory.md/lessons-learned approach. |

## 26. NOVEL TECHNIQUE / PORTFOLIO IDEA (per Training Set #38, Part 4 — closes the full 11-tool batch)
| Project | What it is | Real caveats |
|---|---|---|
| **Decimen Optical Transfer** (`bashalarmistalt/decimen-optical-transfer`; MIT fork: `tongatron/decimen-optical-transfer`; decimen.app) | Phone-to-phone (or any device-to-device) file transfer via animated QR codes on screen, read by a camera — no network, no pairing, no app install (browser PWA). Uses fountain coding (Luby transform) so missed/out-of-order frames don't need retransmission. Measured up to ~190-418 KB/s. | ⚠️ **Not encrypted** — readable by any camera pointed at the screen; gives "no network," not confidentiality. ⚠️ **Licensing changed between versions** — v0.4.0+ is AGPL-3.0 (real copyleft obligations for commercial use), releases through v0.3.0 and the `tongatron` fork remain MIT but with a lower 2MB file cap. Check exactly which version before using any code from it. |

**Genuine fit assessment:** narrow as a direct client tool (most likely clients won't have a real "zero shared network" need) — more valuable as a back-pocket UX pattern for the right specific brief (offline kiosk/demo, zero-typing device pairing) or as a technically-impressive portfolio piece. **The most valuable thing about this find isn't the tool, it's a methodology lesson from its own backstory:** the creator got a public "this already exists" pile-on for skipping a prior-art search before building — genuinely improved on the prior art by an order of magnitude, but the novelty claim wasn't verified first. **Standing rule adopted (RULES_MANIFEST Section 17): search for existing open-source prior art before building any novel-seeming feature from scratch, and report what's found — not to block building it, but to make "is this actually novel" a deliberate choice.**

---
*This file will keep growing as new tools/sites/repos come up in future Training Sets — add new categories rather than cramming into existing ones once a category gets large.*
