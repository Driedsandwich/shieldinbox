# ShieldInbox — design

## Four requirements

1. **Audience** — Young women who publish online and English-speaking Safety & Accessibility judges.
2. **Understanding** — One mixed comment can yield a reply-ready idea and a sealed-away original for a trusted person.
3. **First three elements** — The creator-focused headline, **Load fictional sample**, and the fork from comment thread to the two destinations.
4. **Next action** — Load the fictional batch, find a reply-ready question, and see the matching incident record without opening its original.

## Name

Creator vocabulary includes *comment thread, reply, feedback, incident record, inbox,* and *draft*. The name should avoid associations with guaranteed protection, policing, surveillance, censorship, and legal evidence. An exact-name web search paired each candidate with app, tool, or comment-related terms. This was a lightweight collision check.

| Name | Form | Search result / decision |
| --- | --- | --- |
| ShieldInbox | Metaphor and functional descriptor | No exact-name app or project appeared in the targeted results. |
| Comment Triage | Descriptive | Exact phrase used by an existing comment-classification app. [Utilora](https://www.utilora.app/tools/ai-tools/comment-triage) |
| Comment Sieve | Descriptive metaphor | No clear exact-name app surfaced. “Sieve” gives little indication of shareable records. |
| ReplySift | Coined compound | Exact-name browser extension surfaced. [Chrome Web Store](https://chromewebstore.google.com/detail/replysift-%E2%80%93-instagram-com/hfodoljgnbabgmdlngcdmgljacbcilbk) |
| ThreadHarbor | Metaphor | Exact-name extension and software project surfaced. [Chrome Web Store](https://chromewebstore.google.com/detail/threadharbor-%E2%80%94-automatic/kjdiepoggflegdoofigdhbjfdhemainj) |
| ThreadLedge | Coined compound | No clear exact-name app surfaced. “Ledge” can evoke danger or a balancing act. |

**Selected name** — ShieldInbox pairs a familiar place for replies with an image of distance from harmful originals. The interface explains that automated triage can miss context.

## Grayscale layout

| Layout | Hierarchy, center and controls | Refinement |
| --- | --- | --- |
| A · [Hero and workspace](mocks/01-wireframe-hero.png) | Hero pairs the main action with a diagram. The two destinations share a row below the status strip, and content controls live in the panels. | Large display type, compact navigation, broad spacing between sections. Cut a separate tutorial and later removed the mockup’s table actions. |
| B · [Routing table](mocks/02-wireframe-routing.png) | Sidebar navigation frames a three-column routing table. Import and sample are in a right-aligned toolbar, with detail below. | Compact sans-serif and narrow repeated rows give the table a predictable scan. Cut the separate hero to make room for the routing trace. |

**Selected A** — The first viewport pairs the sample action with a picture of the outcome and lets judges compare both destinations after one click.

## Palette

| Palette | Meaning, audience and contrast | Refinement |
| --- | --- | --- |
| A · [Forest and apricot](mocks/03-palette-forest.png) | Low-chroma mint and warm ivory set a calm tone. Deep forest on white gives the action a strong luminance edge, and pale apricot frames records without making every item look urgent. | Serif for display with readable sans-serif controls, lighter density and simple rounded cards. Cut repeated calls to action and decorative florals. |
| B · [Cobalt and pale yellow](mocks/04-palette-cobalt.png) | Blue ink, blue-white canvas and cream yellow resemble a student utility. Cobalt has a strong value contrast, yellow is paired with a lock. | Tightened card framing and role-based icon accents. Cut the brightest yellow except for the record surface and dropped a third accent. |
| C · [Plum and oat](mocks/05-palette-plum.png) | Dark plum over pale lilac and oat feels quieter and editorial. The dark berry action makes the low-saturation background easy to scan. | Loose body spacing and delicate borders around a tighter serif heading. Cut high-chroma lavender and ornamental dividers. |

**Selected A** — The warm record surface is legible as a separate destination through its lock icon, heading and border. The forest action remains easy to spot under low color discrimination.

## Implementation

| Area | Specification |
| --- | --- |
| Canvas | `#F6F7F3` canvas, `#FFFFFF` cards, `#E8F2E9` mint, `#FAEFE5` apricot. |
| Ink and control | `#172921` ink, `#164C3C` actions, `#50635A` secondary text, `#D6E0D7` dividers, `#215E93` keyboard outline. White on forest is about 9.8:1 and muted ink on the canvas is about 6.0:1 (sRGB relative luminance). Severity uses written labels. |
| Type | Local Georgia for the 39–67 px display title and 18–27 px section headings. System sans for the 14–16 px body, 12–13 px controls, and 11 px metadata. |
| Grid and spacing | 1,280 px maximum content width, 48 px desktop margins when space permits. Hero has 48 px horizontal padding and roughly equal columns. Results use about 60/40 width with a 16 px gutter. Both grids stack below 810 px. |
| Parts | 43 px minimum-height main actions, 8 px buttons, 13 px result cards, 21 px hero. Visible focus, native dialogs, labelled counts, and polite updates for the result. A user copies a reply or downloads a record with a separate action. |
| Artwork | The selected mock sets the visual direction. The live routing diagram uses CSS, simple connector paths, and Lucide icons. Generated images are design references. |

The five built-in ImageGen prompts and image paths are in [mocks/PROMPTS.md](mocks/PROMPTS.md).
