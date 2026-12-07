# Design system v0.11.1
Status: Phase 1 implementation candidate. User approved eight enhancements; staged rollout.
## Principles
Premium simplicity, evidence-first workflows, no decorative metrics, no inferred approval status. Five workspaces remain intact. All six determination engines and QA/approval controls remain separate from visual presentation.
## Visual language
Forest and charcoal header, warm ivory surfaces, subtle gold accents, semantic status colors, restrained shadows and layered surfaces. System fonts only, no network assets. Use semantic CSS tokens rather than raw colors in new features. Light and dark surfaces have separate contrast-aware tokens. Status also uses explicit text, never color alone.
## Interaction
44px minimum primary button height, keyboard focus outlines, native expandable review cards, reduced-motion support, session-local theme preference with system default. Review fields and handlers are retained when collapsed. Unverified cards open by default; verified cards can be collapsed. No persistence of application data or preferences.
## QA gates
Preserve existing DOM IDs, app engine and approval behavior; test desktop, tablet and mobile, keyboard navigation, light/dark contrast, expanded/collapsed field state, source edits, and exports. Visual/browser and assistive technology acceptance pending.
## Roadmap
0.11.2 real calculated dashboard, financial visuals, determination center; 0.11.3 contextual intelligence; 0.11.4 design acceptance.