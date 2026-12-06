# Frontend Design & Motion Engineering Protocol

Routing matrix for component and animation engine selection across the EverySkill frontend stack.

## Routing Matrix (When to Use What)

| Registry / Engine | Use Cases | When NOT to Use |
|---|---|---|
| **Aceternity UI (`@aceternity`)** | Hero sections, 3D cards, spotlights, bento grids, dramatic landing page flair, glass morphism | Subtle micro-interactions, data-dense tables, mobile-first components |
| **React Bits (`@react-bits`)** | Kinetic typography, split-text reveals, interactive cursors, JS/CSS/WebGL backgrounds | Production data forms, accessible navigation, SEO-critical content |
| **Magic UI (`@magicui`)** | SaaS polish, marquees, blur-fade reveals, animated beams/orbits, gradient text | Complex state machines, dark-mode-first UIs, print stylesheets |
| **Motion Primitives (`@motion-primitives`)** | Subtle micro-interactions, morphing dialogs, accordions, spring UI states, hover effects | Full-page choreography, scroll-driven timelines, SVG morphing |
| **GSAP + `gsap-skills`** | Complex scroll timelines, pinned sections, SVG morphing, multi-step choreography | Simple hover states, components that must work without JavaScript, elements shared with Motion |
| **OpenShaders / Codrops** (`tympanus.net/codrops`) | Bespoke WebGL shaders, distortion effects, experimental scroll galleries | When `@magicui` or `@react-bits` already cover the effect, production-critical paths |
| **Google Stitch Skills** | Screen layout ideation, typography scale, visual hierarchy | Component implementation, interactive behavior |
| **Impeccable** | Anti-slop UI audits, generic-design detection, visual weight review | Writing new components from scratch |

## Search & Discovery Instructions

Before writing any custom component or animation, the agent MUST query connected MCPs or `shadcn` registries first:

| Registry | Search Pattern |
|---|---|
| Aceternity UI | `site:https://aceternity.com` |
| React Bits | `site:reactbits.dev` |
| Magic UI | `site:magicui.design/docs/components` |
| Motion Primitives | `site:motion-primitives.com` |
| Codrops | `site:tympanus.net/codrops` |
| GSAP | `site:motion.dev` + `gsap` |

Exact search template:
```
site:<registry-domain> <component-slug>
```

Example: `site:magicui.design/docs/components marquee`

## Execution Guardrails

1. **Registry limit:** Each project may use at most 2–3 component registries. Do not register more than three.
2. **Animation engine limit:** Use exactly ONE primary animation engine per project — either GSAP or Motion/react — never both.
3. **No mixing:** Never mix GSAP and Motion on the same DOM element. Choose one engine per component.
4. **Reduced motion:** Always respect `prefers-reduced-motion: reduce`. Disable all non-essential animation when enabled.
5. **No slop:** Run unslop audit (`unslop ui`) on every custom component before committing. Components that read as templated or generic must be rewritten.

## Component Selection Workflow

1. Identify the UI pattern needed (hero, card, marquee, accordion, etc.)
2. Search the appropriate registry using the search pattern above
3. If a matching component exists, adapt it — do not rewrite from scratch
4. If no match exists, write a minimal custom component using Motion/react (default engine)
5. Run unslop audit on the result
6. Verify `prefers-reduced-motion` compliance
