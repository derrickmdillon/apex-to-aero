# Content standards

The rules for everything under `content/`: Series Overviews, Locations,
Departments, Roles, Assemblies, Ecosystem entries, Deep Dives and Terms. A
writer follows them; a reviewer checks every rule against the diff. Written
after the v2 build (spec #23), where reviews sent the same content findings
back to ticket after ticket.

`pnpm run check` enforces the rules marked **Checked**, in
`src/catalogue/build/content.test.ts` and
`src/catalogue/build/contentStandards.test.ts`. The rest are for review.

## Sources

### Every claim cites a public source that says it

Each claim is supported by a source in the entry's `sources` list, and the
source says what the text says: the same number, the same direction, the same
series. Reviews caught claims that reversed their source, and figures the
source never gave. When a source's title reads as another series (an Xfinity
headline over a Cup rule), say in the text which series it covers, or find a
better source.

New content starts `verified: false`. Only the user sets Verified.

### Facts are as of the Regulation Era

Rules, figures and procedures come from sources for the current Regulation
Era (2026). A rule announced for a later season is labelled with its year
("from 2027"). How teams are organised and what a Role does changes slowly, so
a 2024–25 source is accepted for those when nothing newer exists; say so in
the ticket report.

### Check each claim against the source's own words, before hand-in

Most v3 review findings were claims the writer could have caught alone. For
every claim, before reporting done:

1. Find the sentence in the source that says it. Match who is counted (per
   team or per car), who said it (the driver, or the reporter), and how
   much (a lap, or laps). A step of your own reasoning stays out of the text.
2. Check the source's date against the Regulation Era rule below.
3. Search the Series' other content files for the same subject
   (`rg -i <subject> content/<series>`), and agree with what they say, or
   point to it (see "One place for each fact").

A reviewer runs the same three checks.

### Leave out what no source supports, and say so

When a fact the spec or research asks for has no source that qualifies, leave
it out of the content and list it in the ticket report. The main session
records these omissions on the ticket when closing it.

## Naming

### The NASCAR Cup Series is always named in full

Bare "NASCAR" means the Sanctioning Body ("NASCAR sets the rules"). The series
is "the NASCAR Cup Series": "a NASCAR Cup Series team", never "a NASCAR team",
"a Cup team" or "Cup racing". Within a paragraph that has already named it,
"the series" or "a team" is fine. The same goes for test titles. The GLOSSARY
holds the rule; source titles are quoted as published.

**Checked** for content prose and test titles.

### Glossary words, used as defined

Use the words in [`GLOSSARY.md`](../GLOSSARY.md) for the things it defines
(Location, Role, Assembly, Lifing…), with their capitals.

## Comparisons with Formula 1

### An F1 claim cites an F1 source

When NASCAR Cup Series content compares with Formula 1 ("unlike a Formula 1
crew…"), the F1 side is a claim too. Cite the source the matching F1 content
already cites (usually the FIA 2026 regulations), so the two never drift.

**Checked** per file: a NASCAR Cup Series file that mentions Formula 1 or F1
cites at least one source the F1 content also cites. Review checks that the
source covers the specific F1 claim.

### Compare once, then point

Each comparison lives in one place, usually the Term that overlaps an F1
Term. Elsewhere, point to it ("the sealed engine Term compares…") rather than
repeating it. A Term that shares a definition with its F1 counterpart keeps
the same wording, so the two don't drift.

## One place for each fact

### Point to the Series Overview; don't repeat its figures

Package horsepower, tyre allocations, points, the number of manufacturers and
similar figures live in the Series Overview. Assemblies, Ecosystem entries and
Deep Dives point to the Overview section for them and stay on their own
subject: an Assembly is about the part and its Lifing.

### Each Assembly owns its own parts

Text about a part sits on the Assembly that owns it (the roof flaps on the
safety Assembly, not the body), following the research notes'
breakdown.

## No branding

### Suppliers are generic; real names are cited side notes

Following [ADR-0001](./adr/0001-reference-cars-and-archetypal-teams.md),
Ecosystem entries describe the kind of supplier ("the tyre supplier", "an
engine builder"), as the F1 content does. A real company's name appears only
as a cited side note, never in Role, Assembly or Deep Dive prose. Teams are
archetypal; real teams appear only as cited side examples. No team colours or
marks.
