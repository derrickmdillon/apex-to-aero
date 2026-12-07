# Research: NASCAR Cup Series (2026 Regulation Era, Next Gen car)

Research notes for drafting the `nascar-cup` Series content. Researched 2026-12-07, so the
whole 2026 season and the first 2027 rule announcements were available. Nothing here is
Verified: every item needs a person to check its source before it becomes content.

**How to read the citations.** Every claim points to a source ID from the
[Source list](#source-list) at the end. `P` = primary (NASCAR, NASCAR-owned Jayski rule-book
pages, manufacturers, suppliers, official team or partner pages). `S` = secondary (reputable
motorsport press, used only where no primary source was found). A source marked
_(not opened)_ was seen only as a search-result summary and must be opened before it is
relied on.

---

## 1. Summary and what is (and isn't) publicly sourced

### Summary

- The NASCAR Cup Series is a single-Class Series: every car is the **Next Gen** car, introduced in
  2022, built mostly from single-source supplier parts and finished with one of three
  Manufacturers' bodies and engines (Chevrolet, Ford, Toyota in 2026) [P7][P8][P14].
- 2026 was a year of big sporting and technical change, so the 2026 Regulation Era differs from
  2022–2025 in several places learners will notice (see the change log below).
- All seven decided Locations are supported by sources, including **remote operations**
  (the race-day "war room" at the shop). Recommendation: **keep it** (see §4).
- The four Deep Dive subjects (data/performance engineering, strategy, simulation, lifing) all
  have NASCAR-specific material.

### Rule book availability

- **The full NASCAR Rule Book is not public.** It is issued to NASCAR members (teams), and
  NASCAR announces changes through press releases and "rules bulletins" on NASCAR.com [P1][P5].
  The charter agreement makes 15 November the deadline for getting the next year's rule book
  to teams [S14 _(not opened)_].
- **Selected rule-book sections are published verbatim** on Jayski, which is part of the NASCAR
  Digital Media Network. For 2026 the hub links the Damaged Vehicle Policy (Rule 8.8.9), Pit Road
  Penalties (Rule 8.8.6 with a NASCAR-branded penalty card, Rev. Jan. 2026), Inspection Penalty
  Protocol, Pit Road Speeds, Points Explanation and Qualifying Procedures (Rules 7.4–7.7)
  [P15][P16][P17][P19]. These are the closest thing to a public 2026 rule book. Cite them as
  "NASCAR Rule Book, Rule x.y, as published by Jayski".
- For 2027, Jayski publishes more: Section 13 testing (incl. 13.3 Wind Tunnel), 14.1 Overall
  Assembled Vehicle Rules, The Chase rules, and a NASCAR "2027 NCS Race Packages" PDF that lists
  every event's aero, engine (tapered spacer), brake, suspension and bumper package [P18]. These
  are the best public description of how the car is configured, but they are **2027** text.
  Where these notes use them for the 2026 car, they say so.
- **Not public:** Section 14 (Vehicle and Driver Safety Specifications) in full, the "Parts Book"
  and "Mechabook" that 14.1 refers to [P18], single-source part quantity limits, the 2026 Race
  Packages table, and the 2026 testing schedule.

### What changed for 2026 compared with 2022–2025 (flag for content)

| Area            | 2026 change                                                                                                                                                                                                                     | Source                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Championship    | Playoffs replaced by **The Chase**: 16 drivers on points after a 26-race regular season, one points reseed, 10 races, **no eliminations**, no "win and in". Rule book removed every mention of "playoffs" and "playoff points". | [P2][P3][S14]            |
| Points          | A win is worth **55** points (was 40). Other positions and stage points unchanged.                                                                                                                                              | [P2]                     |
| Fastest lap     | The "Xfinity Fastest Lap" bonus point can't be earned once the car has been repaired in the garage.                                                                                                                             | [P3]                     |
| Horsepower      | Target raised from 670 to **750 hp** at road courses and ovals under 1.5 miles, with a larger tapered spacer.                                                                                                                   | [P11][P1]                |
| Aero            | Short-track/road-course package (3-inch spoiler, fewer diffuser strakes) extended to Bristol, Darlington, Dover, Nashville and Gateway.                                                                                         | [P1][P6]                 |
| Safety          | **A-post flaps mandatory at every track**; the surface under the flap must be bright orange.                                                                                                                                    | [P1]                     |
| Superspeedway   | From Daytona in August: spoiler cut from 7 to 4 inches and power from 510 to **465 hp**; Talladega in October went to 3.5 inches.                                                                                               | [P12][S9 _(not opened)_] |
| Bumpers         | From June: energy-absorbing foam no longer allowed in the front or rear bumper structure at the remaining short-track races.                                                                                                    | [P20]                    |
| Practice        | From New Hampshire in July: one **50-minute** session for all cars, replacing split groups; teams get an extra practice tyre set.                                                                                               | [P4]                     |
| Stages          | From August: a caution with 10 or fewer laps left in Stage 1 or 2 **ends the stage** there and then.                                                                                                                            | [S3][S4 _(not opened)_]  |
| Electronics     | New Motion Applied (formerly McLaren Applied) TAG-510 ECU, EIU-510 engine interface unit and PCU-510 display debuted at the 2026 All-Star Race.                                                                                 | [P21]                    |
| New OEM testing | New rules for test sessions by manufacturers entering any national series.                                                                                                                                                      | [P1]                     |

Already announced for 2027 (useful as "what's next", not 2026 content): intermediate tracks to
750 hp from the Coca-Cola 600; 800 hp trial at the All-Star Race; splitter stuffers removed;
superspeedway qualifying back to 510–530 hp with a 2-inch spoiler; crew chiefs choose wet or slick
tyres on ovals; owner points (not the performance metric) set rain-out grids; sealed-engine
events up from 17 to 20; mid-stop correction allowed to avoid a pitting-outside-the-box penalty;
Dodge returns [P5][S12 _(not opened)_].

---

## 2. Series Overview

### Race weekend format

- **Practice.** Until July 2026 the field ran split-group practice before qualifying. From New
  Hampshire (July 2026) Cup runs one 50-minute session with every car, no mandated break, except at
  superspeedways and designated extended-practice weekends [P4].
- **Impound.** After qualifying the car is impounded, which restricts what the team can change
  before the race [P4][P17 Rule 7.5G]. _(Compare F1 Term `parc-ferme`.)_
- **Qualifying (Rules 7.4–7.7)** [P17]:
  - Single-car runs. Cars go out in two groups set by a **performance metric** (Group 1 = higher
    metric scores). Teams get one set of tyres for qualifying.
  - Format by track type: one round with one timed lap at most intermediates and some short
    tracks (e.g. Charlotte, Phoenix, Darlington); one round with two timed laps at short tracks
    (Bristol, Martinsville, Richmond, North Wilkesboro, Iowa); two rounds with one lap each at
    superspeedways (Daytona, Talladega, Atlanta), top ten into the final round; one 20-minute
    session per group on road courses, with NASCAR declaring "dry" or "wet" conditions.
  - **Charter Teams** are guaranteed a starting spot; Open Teams race in on speed or, if qualifying
    is lost, on owner points. If qualifying is cancelled, the performance metric sets the grid.
  - Daytona 500: single-car qualifying sets the front row and two Open Team spots, then two
    150-mile qualifying races set the rest of the 40-car (41 with an Open Exemption Provisional)
    field.
- **Charters.** 36 charters guarantee entry; the field is 40 cars [P17][S11 _(not opened)_].

### Stages

- Races are split into stages; the top ten at the end of Stage 1 and Stage 2 score stage points
  from 10 down to 1 [P2]. The final stage decides the race.
- 2026 change: a caution with 10 or fewer laps left in Stage 1 or 2 ends the stage at the moment of
  caution; the next stage still ends on its scheduled lap, so it gets longer [S3][S4].
- Road courses: in 2023 NASCAR first dropped and then restored stage-end cautions on road courses
  [S-search only]. 2026 team race reports refer to a "stage caution" at Sonoma, which suggests
  stage cautions were in use, but no 2026 rule text was found (open question).

### Points and championship (2026: The Chase)

- Race points: win 55, 2nd 35, 3rd 34, 4th 33 and so on; stage points 10 to 1 for the top ten in
  Stages 1 and 2 [P2].
- A bonus point for the race's fastest lap, which can't be earned after garage repairs [P3].
- 26-race regular season. Top 16 in points enter The Chase. No "win and in" [P2].
- One reseed: 1st 2,100, 2nd 2,075, 3rd 2,065, then 5 points apart down to 16th at 2,000. The
  regular-season champion gets a 25-point cushion [P2].
- 10 Chase races, no eliminations; most points after the finale wins [P2].
- Owner points are separate from driver points (they break qualifying ties and set some grids)
  [P17]. A manufacturer championship also exists (2027 rule page "Manufacturer Points") [P18].
- _Overlap with F1:_ F1 has `drivers-championship` and `constructors-championship`. In Cup the
  team-side equivalent is the **owner** championship, and there's a manufacturer championship.

### Pit stop rules (NASCAR Rules Rev. Jan. 2026) [P16]

- Up to **six** crew members in the pit box: five service crew (jackman, two tyre changers, tyre
  carrier, fueler) plus a driver-assist member who may do nothing else on the service side.
- **Fueler** does fuelling only, stays by the wall until the car is one box away, and must control
  the can.
- One **dual-purpose crew member** may step off the wall early carrying two tyres, a gun and a tyre,
  or a jack and a tyre, and their job must be done first.
- No crew over the wall until the car is one pit box away.
- **Pit guns** are supplied by NASCAR's approved manufacturer; the front gun must go back to the
  wall before the car leaves. NASCAR issues guns, hoses and regulators per event (since 2018, Paoli
  guns) [P9].
- **Four-tyre stops:** outside tyres first.
- **Uncontrolled tyre** penalty if a removed tyre strays outside the proximity limits.
- **Commitment line** at pit entry (all four tyres below the orange box); **pit road speed limit**
  set per event; no driving through more than three pit boxes; must stay **in the box**; no work
  above the **blend line** at exit.
- Penalties: under green usually a **pass-through**; under yellow usually **restart at the tail of
  the field**; refuelling before the green flag or before a competition caution = minimum one lap.
- Losing a wheel on track: two-lap hold plus two-race suspensions for tyre changer and jackman
  [S5].
- Cars have no speedometer; drivers hold pit speed using rpm [S5]. _(Compare F1 Term `pit-limiter`.)_

### Cautions and restarts

- Under caution the field forms a single line behind the leader and may not pass unless NASCAR
  says so; positions are frozen when the caution starts [P16 item 24].
- **Free pass** (the "lucky dog"): the first car one lap down gets its lap back [S7].
- **Wave around:** lapped cars that don't pit when the leaders pit may pass the pace car to regain
  a lap and restart at the rear [S7].
- **Choose rule:** before a restart drivers pick the inside or outside lane at a marked point [S7][S3].
- **Overtime:** if a late caution pushes the race past its distance, NASCAR adds laps; unlimited
  attempts [S7].
- **Competition caution:** a pre-planned caution (e.g. after rain or a new tyre); no fuel may be
  added before it [P16 item 13].
- **Damaged Vehicle Policy (Rule 8.8.9):** a damaged car has a **7-minute** pit-road repair clock
  (8 at Atlanta), only fasteners and tape for body repairs, must then reach **minimum speed**
  within three green-flag laps, or it's out [P15].
- **Red flag:** all cars stop. 2027 rules let cars move aside for safety vehicles [P5].
- _Overlap with F1:_ the caution is closest to F1's `safety-car`, but every caution in Cup bunches
  the field, opens pit road (after the leaders pass), and brings the free pass and wave around,
  which F1 has no equivalent for. There's no `virtual-safety-car` equivalent.

### Tyres

- **Goodyear** is the sole tyre supplier for all three national series (2026 is its 30th season)
  [P6][P7].
- 18-inch forged-aluminium wheel, 12-inch-wide tyre with a lower sidewall, **single centre-locking
  lug nut** [P8].
- **Left-side and right-side tyres are different constructions**, chosen per track [P6].
- Allocation is set per event: e.g. Darlington 2026 = 12 sets (10 race, 1 practice, 1 qualifying
  set that transfers to the race) [P6]; the 50-minute-practice change added one practice set [P4].
- **Wet-weather tyres:** used on road courses and some ovals. On road courses NASCAR declares wet
  conditions and the crew chief chooses; in 2026 NASCAR still controlled the tyre choice on ovals
  (handed to crew chiefs for 2027) [P5]. The 2027 Race Packages list "wet weather equipment" (full
  kit on road courses, "defogger only" at short ovals) [P18].
- Goodyear and NASCAR have moved to softer tyres that wear more, to reward tyre management [P5][P11].
- _Overlap with F1:_ F1 has several named `compound`s per weekend and the `wet-tyre` and
  `intermediate-tyre`. Cup has one dry tyre per side per event and one wet tyre; there's no
  intermediate.

---

## 3. Sanctioning Body and Ecosystem

| Entity                                    | Type                       | One-line summary                                                                                                                                                                                                                                                                                                                                             | Source                   |
| ----------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| NASCAR                                    | sanctioning-body           | Writes and enforces the Cup rule book, runs officiating, inspection and race control; its R&D Center in Concord, NC, developed the Next Gen car.                                                                                                                                                                                                             | [P1][P8][P9]             |
| NASCAR Remote Race Control                | (part of sanctioning body) | Support room in Concord where up to 24 officials review video for every race weekend; officials at the track keep the final call.                                                                                                                                                                                                                            | [S10 _(not opened)_]     |
| Chevrolet                                 | manufacturer               | One of three 2026 Cup Manufacturers; body and engine. Engines built by Hendrick Motorsports and ECR Engines.                                                                                                                                                                                                                                                 | [P8][S16 _(not opened)_] |
| Ford                                      | manufacturer               | 2026 Cup Manufacturer; engines by Roush Yates Engines. Runs an at-track tech trailer linked to its Concord tech centre.                                                                                                                                                                                                                                      | [P8][P11][S-search]      |
| Toyota                                    | manufacturer               | 2026 Cup Manufacturer; engines by Toyota Racing Development (TRD).                                                                                                                                                                                                                                                                                           | [P8][S16 _(not opened)_] |
| Dodge                                     | manufacturer               | Returns to Cup in 2027 (side note; not a 2026 manufacturer).                                                                                                                                                                                                                                                                                                 | [P5][S12 _(not opened)_] |
| Goodyear                                  | supplier                   | Sole tyre supplier.                                                                                                                                                                                                                                                                                                                                          | [P6][P7]                 |
| Sunoco                                    | supplier                   | Official fuel, Sunoco Green E15 (98-octane, 15% ethanol), delivered by Sunoco's own distribution at each race.                                                                                                                                                                                                                                               | [P22][P7]                |
| Motion Applied (formerly McLaren Applied) | supplier                   | Standard ECU, engine interface unit and driver display; new 510-series platform from May 2026.                                                                                                                                                                                                                                                               | [P21][P7]                |
| Technique Chassis                         | supplier                   | Single-source chassis (front, centre, rear sections) and body mounts.                                                                                                                                                                                                                                                                                        | [P7]                     |
| Xtrac                                     | supplier                   | Transaxle, clutch shaft, driveshafts.                                                                                                                                                                                                                                                                                                                        | [P7]                     |
| Five Star Race Car Bodies                 | supplier                   | Composite body panels (doors, fenders, bumper covers, quarter panels, windows).                                                                                                                                                                                                                                                                              | [P7][P8]                 |
| Roush Advanced Composites                 | supplier                   | Greenhouse, roof flaps, roof hatch, brake ducts, spoiler base.                                                                                                                                                                                                                                                                                               | [P7]                     |
| Roush Yates Manufacturing Solutions       | supplier                   | Uprights/hubs, anti-roll bars, shifter, transaxle mounts.                                                                                                                                                                                                                                                                                                    | [P7]                     |
| Fibreworks Composites                     | supplier                   | Underwing, hood, deck lid, rockerbox cooling ducts.                                                                                                                                                                                                                                                                                                          | [P7]                     |
| AP Racing                                 | supplier                   | Brake systems.                                                                                                                                                                                                                                                                                                                                               | [P7]                     |
| BBS of America                            | supplier                   | Wheels.                                                                                                                                                                                                                                                                                                                                                      | [P7]                     |
| Öhlins USA                                | supplier                   | Dampers.                                                                                                                                                                                                                                                                                                                                                     | [P7]                     |
| Hyperco                                   | supplier                   | Springs.                                                                                                                                                                                                                                                                                                                                                     | [P7]                     |
| Visser Precision                          | supplier                   | Front and rear control arms.                                                                                                                                                                                                                                                                                                                                 | [P7]                     |
| Woodward Machine                          | supplier                   | Steering rack and shaft.                                                                                                                                                                                                                                                                                                                                     | [P7]                     |
| PWR North America                         | supplier                   | Radiator, oil cooler.                                                                                                                                                                                                                                                                                                                                        | [P7]                     |
| Dallara                                   | supplier                   | Radiator ducts.                                                                                                                                                                                                                                                                                                                                              | [P7]                     |
| Others on the vendor list                 | supplier                   | Aero Tec Laboratories (fuel cell bladder), Bald Spot Sports (bumper and door foam), Kirkey Racing Fabrication (bumpers), Lentus Composites (propshaft), Pro-Fabrication (tailpipes), RCR Manufacturing Solutions (wheel nut), Schultz Engineered Products (fuel adaptor/coupler), Thermal Control Products (window nets), Tilton Engineering (bell housing). | [P7]                     |
| Paoli                                     | supplier                   | NASCAR-issued pit guns.                                                                                                                                                                                                                                                                                                                                      | [P9][P16]                |
| Wind tunnels                              | supplier                   | NASCAR-approved tunnels (Aerodyn, ARC, Penske Technology Group, Windshear, Ford RRWT, Stellantis AAWT); **testing hours are allocated to manufacturers (125/year), not teams** (2027 text).                                                                                                                                                                  | [P18]                    |

**Caveat on the vendor list:** it is NASCAR's 2021 launch list [P7]. Some vendors may have
changed by 2026 (e.g. McLaren Applied's rename to Motion Applied [P21]). Re-check each against a
2026 source before Verifying. Supplier names are cited facts, so naming them is vendor-neutral
as long as content doesn't promote one.

---

## 4. Locations

| #   | Location                                          | What happens there                                                                                                                                                                                                                                                                                                                                      | Who works there                                                                                                                  | Sources                                                                                                                                                           |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Cockpit**                                       | Driver drives with a sequential shifter, digital dash and a rear-view camera; talks to the crew chief and spotter on the radio; holds pit speed on the tach.                                                                                                                                                                                            | Driver (with spotter and crew chief on radio)                                                                                    | [P8][P21][S5][P10]                                                                                                                                                |
| 2   | **Garage** (stall + hauler)                       | Car is prepared and adjusted; goes through NASCAR inspection (optical scanning station etc.); impounded after qualifying; the Damaged Vehicle Policy "garage repair area" is here. The **hauler** (transporter) carries the cars and tools and is the team's at-track base; pit boxes are now too big to fit in haulers and travel separately.          | Car chief, mechanics, tire specialist, engine tuner, race engineer, crew chief, hauler drivers                                   | [P4][P15][P23][S-search: inspection]. Car chiefs are ejected when cars fail inspection twice [S-search: NASCAR.com Bristol 2026 inspection report _(not opened)_] |
| 3   | **Pit box** (crew chief's cart + pit stall)       | The crew chief calls the race from the top of the **pit box** ("war wagon"), a mobile work area holding 800+ tools and parts, seating crew chiefs, engineers and guests. In front of it, the **pit stall** is where the over-the-wall crew services the car under the rules in §2.                                                                      | Crew chief, race engineer, strategist (some teams), over-the-wall crew, crew members on the wall handing fuel and catching tyres | [P23][P16][S5][S8]                                                                                                                                                |
| 4   | **Spotter stand**                                 | A stand high above the track (e.g. 115 ft at Martinsville) where each car's spotter is the driver's "mirrors": clears the driver past traffic, warns of wrecks, relays restarts and race procedure. The spotter is one of three people required for every lap of every race (with driver and crew chief). Road and street courses use several spotters. | Spotter(s)                                                                                                                       | [P10][S7]                                                                                                                                                         |
| 5   | **Remote operations** (race-day room at the shop) | See verdict below.                                                                                                                                                                                                                                                                                                                                      | Engineers, strategists, data analysts; sometimes a suspended crew chief                                                          | [P24][S1][S2]                                                                                                                                                     |
| 6   | **Race shop**                                     | Cars are **assembled** from single-source parts (about 85% of the car), parts are measured and catalogued (e.g. a metrology lab whose scans feed the simulation), simulation and simulator work, engine shops at the engine builders, pit crew training.                                                                                                | Assembly mechanics, fabricators, quality control, simulation engineers, simulator driver, pit crew coaches                       | [P14][P13][S-search: Sawyer, motorsport.com _(not opened)_]                                                                                                       |
| 7   | **Ecosystem**                                     | NASCAR, manufacturers and suppliers (§3).                                                                                                                                                                                                                                                                                                               | —                                                                                                                                | §3                                                                                                                                                                |

### Verdict on remote operations: **keep it**

Cup teams do run a race-day room at the shop. Sources:

- **Hendrick Motorsports, via its technology partner (primary, 2019):** race engineers, mechanical
  experts and strategists sit in a **Team Operations Center** at the shop during races, analyse
  data and talk in real time to the team at the track [P24].
- **NBC Sports (secondary, 2020):** "the sport's top teams have places in their race shop dedicated
  for engineers and team officials to use to study in-race data and provide input for the crew
  chief at the track". Richard Childress Racing's command centre has 10 stations and a wall-sized
  screen; its tool estimates rivals' real pace and likely strategies and gives instant pit-call
  analysis (e.g. how many tyres, where the car will restart). That room's two-tyre call won a race
  [S1].
- **NBC Sports (secondary, 2023):** engineers routinely work from the "war room"; suspended crew
  chiefs have called races from there; one team's strategist notes that from the shop you relay
  through the person on the radio rather than talking to the driver directly [S2].

Content notes: use the generic name "race-day support room" or "war room" (teams use both);
it is advisory, while the crew chief on the pit box decides. Keep Hendrick/RCR only as cited side
examples. Gap: no 2024–2026 primary source; the newest primary is from 2019 [P24].

---

## 5. Departments (archetypal Cup team) and Roles

### Departments (proposed)

A Cup team is much smaller in engineering than an F1 team, because the car is mostly
single-source: no team designs its own chassis, body or aero parts, and wind-tunnel hours belong to
manufacturers [P7][P14][P18]. NASCAR's roster rules split at-track staff into **organizational
staff**, **road crew** (engineers, crew/car chief, spotters) and **pit crew** [P9].

| ID (proposed)           | Name                  | Responsibility                                                                                                                                                                                                           | Source              |
| ----------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------- |
| `team-management`       | Team Management       | Owner, president and competition director; runs the organisation, charters and alliances.                                                                                                                                | [P9][S11]           |
| `drivers`               | Drivers               | The driver.                                                                                                                                                                                                              | —                   |
| `trackside-engineering` | Trackside Engineering | Crew chief and race engineers: set-up, strategy, the driver's calls.                                                                                                                                                     | [S2][S8]            |
| `race-operations`       | Race Operations       | Car chief, mechanics, tyre specialist, spotter, hauler drivers: prepare and run the car at the track.                                                                                                                    | [P9][P10][S-search] |
| `pit-crew`              | Pit Crew              | The over-the-wall crew and their coach.                                                                                                                                                                                  | [P9][P16]           |
| `vehicle-performance`   | Vehicle Performance   | Performance/vehicle-dynamics engineers, data and simulation, simulator driver, strategy analysis (often from the remote room).                                                                                           | [P13][P14][S1]      |
| `car-build`             | Car Build             | Assembles cars from single-source parts, fabrication, quality control and metrology at the race shop.                                                                                                                    | [P14]               |
| `engine`                | Engine                | Engines are built by the manufacturer's engine builder (an affiliated company or the team itself), with an **engine tuner** at the track. Consider modelling the builder as Ecosystem and only the tuner as a team role. | [P11][S-search]     |

### Roles

`comparableTo` uses F1 role IDs from `content/f1/roles/`.

| Role (proposed ID)                                               | Department            | Locations                    | Comparable F1 role                              | One-line summary                                                                                                                                                                                                    | Source                                                                                             |
| ---------------------------------------------------------------- | --------------------- | ---------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Driver (`driver`)                                                | drivers               | cockpit, garage              | `driver`                                        | Drives; one of three people NASCAR requires for every lap of every race.                                                                                                                                            | [P10]                                                                                              |
| Crew Chief (`crew-chief`)                                        | trackside-engineering | pit-box, garage              | `race-engineer` (and partly `head-of-strategy`) | Leads the car's team like a head coach: sets up the car, calls strategy and pit stops, talks to the driver on the radio. Notified of pit-road infractions; with the driver, decides whether a repaired car is safe. | [S7][P15][P16][S2]                                                                                 |
| Car Chief (`car-chief`)                                          | race-operations       | garage, pit-box              | `number-one-mechanic`                           | Responsible for the physical car: turns the set-up into hardware and leads the mechanics; the person NASCAR ejects when the car fails inspection twice.                                                             | [S-search: NASCAR.com inspection reports _(not opened)_][S-search: role descriptions, low quality] |
| Race Engineer (`race-engineer`)                                  | trackside-engineering | garage, pit-box, race-shop   | `performance-engineer`                          | Engineering lead on the car: set-up analysis, data, advising the crew chief on race day; the usual step up to crew chief.                                                                                           | [S8][S2]                                                                                           |
| Performance / Vehicle Dynamics Engineer (`performance-engineer`) | vehicle-performance   | race-shop, remote-operations | `performance-engineer`                          | Springs, shocks, sway bars, suspension geometry and simulation work for each track.                                                                                                                                 | [S8]                                                                                               |
| Simulation Engineer (`simulation-engineer`)                      | vehicle-performance   | race-shop                    | `performance-engineer` _(no exact F1 match)_    | Builds and correlates the car and tyre models used in the simulator.                                                                                                                                                | [P13]                                                                                              |
| Simulator Driver (`simulator-driver`)                            | vehicle-performance   | race-shop                    | `simulator-driver`                              | Drives the sim to correlate it with real data and try set-up options before the drivers do.                                                                                                                         | [P13]                                                                                              |
| Strategist (`strategist`)                                        | vehicle-performance   | pit-box, remote-operations   | `strategy-engineer`                             | Some teams have a dedicated person calling strategy alongside the crew chief; race-day rooms model pit calls.                                                                                                       | [S2][S1]                                                                                           |
| Spotter (`spotter`)                                              | race-operations       | spotter-stand                | — (no F1 equivalent)                            | The driver's eyes above the track.                                                                                                                                                                                  | [P10][S7]                                                                                          |
| Mechanic (`mechanic`)                                            | race-operations       | garage, race-shop            | `mechanic`                                      | Makes adjustments to the car on request of the crew chief.                                                                                                                                                          | [S-search _(low quality)_]                                                                         |
| Tire Specialist (`tire-specialist`)                              | race-operations       | garage, pit-box              | —                                               | Tracks tyre pressures, heat and wear.                                                                                                                                                                               | [S-search _(low quality)_]                                                                         |
| Engine Tuner (`engine-tuner`)                                    | engine                | garage                       | —                                               | Looks after the engine at the track.                                                                                                                                                                                | [S-search _(low quality)_]                                                                         |
| Jackman (`jackman`)                                              | pit-crew              | pit-box                      | `mechanic`                                      | Raises each side of the car; may be the dual-purpose crew member carrying jack plus tyre.                                                                                                                           | [P16][S5]                                                                                          |
| Front Tire Changer (`front-tire-changer`)                        | pit-crew              | pit-box                      | `mechanic`                                      | Removes and fits the front wheels with the NASCAR-issued gun; must return the gun to the wall.                                                                                                                      | [P16][S5]                                                                                          |
| Rear Tire Changer (`rear-tire-changer`)                          | pit-crew              | pit-box                      | `mechanic`                                      | Same for the rears.                                                                                                                                                                                                 | [P16][S5]                                                                                          |
| Tire Carrier (`tire-carrier`)                                    | pit-crew              | pit-box                      | `mechanic`                                      | Carries the new tyres and returns used ones under control.                                                                                                                                                          | [P16][S5]                                                                                          |
| Fueler (`fueler`)                                                | pit-crew              | pit-box                      | —                                               | Adds fuel from hand-held cans; may do nothing else.                                                                                                                                                                 | [P16][P9]                                                                                          |
| Pit Crew Coach (`pit-crew-coach`)                                | pit-crew              | race-shop                    | —                                               | Trains the over-the-wall crew. _No source found yet: leave out unless one is found._                                                                                                                                | —                                                                                                  |
| Hauler Driver (`hauler-driver`)                                  | race-operations       | garage                       | —                                               | Drives the transporter; exempt from NASCAR's roster cap.                                                                                                                                                            | [P9]                                                                                               |
| Assembly Mechanic / Car Builder (`car-builder`)                  | car-build             | race-shop                    | `mechanic`                                      | Builds cars from single-source parts.                                                                                                                                                                               | [P14][S-search]                                                                                    |
| Quality Control / Metrology (`quality-control`)                  | car-build             | race-shop                    | —                                               | Measures every supplied part on receipt and feeds measurements into the simulation database.                                                                                                                        | [P14]                                                                                              |
| Competition Director (`competition-director`)                    | team-management       | race-shop                    | `technical-director`                            | Leads competition across all of a team's cars (the 2018 roster rules list "tech director, competition manager" as organizational staff).                                                                            | [P9][P14]                                                                                          |
| Team Owner (`team-owner`)                                        | team-management       | race-shop                    | `team-principal`                                | Owns the team and its charters.                                                                                                                                                                                     | [P9][S11]                                                                                          |

Roster facts (2018 rule, check if still current): 12 road crew slots and 5 pit crew positions per
car; 3 organizational staff for one- or two-car teams (+1 for bigger teams); owners, PR and hauler
drivers exempt; crew wear role patches [P9].

---

## 6. Reference Car Assemblies

**Baseline:** the short-track/road-course ("ST/RC") configuration, 750 hp, 3-inch spoiler, fewer
diffuser strakes [P1][P11]. This is what most 2026 races used (5 of the first 8; 17 venues)
[P11]. It's a better baseline than the intermediate package because it applies to more 2026 races.
If the intermediate oval is preferred: 670 hp, 4-inch spoiler [P12][P5].

**Single source:** about 85% of the car comes from single-source suppliers [P14]. Teams may not
modify, add to, or counterfeit single-source parts, must respect quantity limits, and may not buy
extra to sort for the best ones (2027 Rule 14.1) [P18].

| #   | Assembly (proposed ID)                | Owning dept         | Key components                                                                                                                          | Single-source / team                                         | Lifing                                               | Sources            |
| --- | ------------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------- | ------------------ |
| 1   | Chassis (`chassis`)                   | car-build           | Front clip, centre section, rear clip, body mounts; rectangular tubing                                                                  | Single source (Technique); team bolts together               | — (Next Gen chassis limits: gap)                     | [P7][P8]           |
| 2   | Body (`body`)                         | car-build           | Composite panels (doors, fenders, quarter panels, bumper covers), hood, deck lid, greenhouse, OEM-specific hood louvers; symmetric body | Single source; OEM-specific styling                          | Panels replaced after damage                         | [P7][P8]           |
| 3   | Underwing (`underwing`)               | vehicle-performance | Flat underwing, splitter, rear diffuser and strakes, splitter stuffers                                                                  | Single source (Fibreworks)                                   | —                                                    | [P7][P8][P1][P5]   |
| 4   | Rear spoiler (`rear-spoiler`)         | vehicle-performance | Spoiler blade, spoiler base                                                                                                             | Single source                                                | —                                                    | [P7][P1][P12]      |
| 5   | Safety flaps (`safety-flaps`)         | car-build           | Roof flaps, **A-post flaps** (2026: every track, bright orange underneath), diffuser flap                                               | Single source                                                | —                                                    | [P1][P7][P8]       |
| 6   | Bumpers (`bumpers`)                   | car-build           | Front and rear bumper structures, energy-absorbing foam                                                                                 | Single source                                                | —                                                    | [P7][P8][P20]      |
| 7   | Safety cell (`safety-cell`)           | car-build           | Seat, window nets, door foam, roof hatch, rear door crush panels                                                                        | Mixed                                                        | —                                                    | [P7]               |
| 8   | Engine (`engine`)                     | engine              | OEM V8, intake manifold, **tapered spacer**, fuel injection, exhaust/tailpipes                                                          | Built by manufacturer's engine builder; spacer set by NASCAR | **Sealed engines** (below)                           | [P11][P5][P18][P7] |
| 9   | Cooling (`cooling`)                   | car-build           | Radiator, oil cooler, radiator ducts, rockerbox cooling ducts, hood louvers                                                             | Single source (PWR, Dallara, Fibreworks)                     | —                                                    | [P7][P8]           |
| 10  | Transaxle (`transaxle`)               | car-build           | Rear transaxle (5-speed sequential), clutch shaft, bell housing, propshaft, driveshafts, transaxle mounts                               | Single source (Xtrac and others)                             | **Sealed; vendor-serviced only** (2027 Rule 14.1J)   | [P7][P8][P18]      |
| 11  | Front suspension (`front-suspension`) | vehicle-performance | Control arms, uprights and hubs, springs, five-way adjustable dampers, anti-roll bar, travel limiter                                    | Single source                                                | Upright rotating assemblies sealed (2027 Rule 14.1J) | [P7][P8][P18]      |
| 12  | Rear suspension (`rear-suspension`)   | vehicle-performance | Independent rear suspension (no solid axle, **no track bar**), control arms, uprights, springs, dampers                                 | Single source                                                | Same                                                 | [P7][P8][P18]      |
| 13  | Steering (`steering`)                 | car-build           | Rack-and-pinion rack, steering shaft                                                                                                    | Single source (Woodward)                                     | —                                                    | [P7][P8]           |
| 14  | Brakes (`brakes`)                     | car-build           | Calipers, rotors, brake ducts, brake cooling                                                                                            | Single source (AP Racing)                                    | Package chosen per event                             | [P7][P8][P18]      |
| 15  | Wheels and tyres (`wheels-and-tyres`) | race-operations     | 18-in forged aluminium wheel, **single centre-lock wheel nut**, Goodyear tyres, wet-weather tyres                                       | Single source                                                | **Per-event tyre allocation**                        | [P7][P8][P6]       |
| 16  | Fuel system (`fuel-system`)           | car-build           | 20-gallon fuel cell and bladder, fuel adaptor/coupler                                                                                   | Single source                                                | —                                                    | [P7][P8]           |
| 17  | Electronics (`electronics`)           | vehicle-performance | ECU (TAG-510 from 2026), engine interface unit (EIU-510), driver display (PCU-510), data logging                                        | Single source (Motion Applied)                               | —                                                    | [P21][P7][S6]      |
| 18  | Cockpit (`cockpit`)                   | car-build           | Shifter, digital dash, rear-view camera, mirrors, defogger and wet-weather kit                                                          | Mixed                                                        | —                                                    | [P7][P8][P5][P18]  |

### Component notes worth turning into text

- **Tapered spacer.** NASCAR sets engine output with a tapered spacer on top of the intake
  manifold; a larger spacer gave the 2026 jump from 670 to 750 hp. The 2027 Race Packages name
  them by code (TS843 superspeedway, TS891 Atlanta, TS1050/TS1170 elsewhere) [P11][P18]. _(Compare
  F1's power unit: there's no restrictor in F1.)_
- **Splitter stuffers** were added early in the Next Gen era to calm pitch sensitivity; removed for
  2027 [P5].
- **No track bar.** The Next Gen's independent rear removed the solid axle and track bar, a
  traditional NASCAR adjustment. Teams tune with five-way adjustable dampers instead [P8]. A wedge
  or track-bar Term would be historical, not 2026.
- **Hood louvers** vent radiator air through manufacturer-specific openings so engine cooling no
  longer depends on taping the grille [P8].
- **Single lug nut.** One centre nut replaced five, taking about half a second to tighten [P8].
- **Pit guns** belong to NASCAR, not the car, but are a Lifing-style "issued per event" item [P9][P16].

### Setup differences by track type (for component text and Terms)

| Track type                                                        | Aero                                                                              | Power                                   | Other                                                                                                                                                           | Source              |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Short track / road course (baseline)                              | 3-inch spoiler, fewer diffuser strakes                                            | 750 hp                                  | Road courses: full wet-weather kit, road-course suspension; short ovals: defogger, short-track bumper package (foam removed mid-2026), heavy-duty brake cooling | [P1][P11][P18][P20] |
| Intermediate (1.5-mile ovals and up)                              | 4-inch spoiler                                                                    | 670 hp in 2026 (750 from late May 2027) | Oval suspension                                                                                                                                                 | [P12][P5][P18]      |
| Superspeedway (Daytona, Talladega; Atlanta/EchoPark is a variant) | 7-inch spoiler until mid-2026; then 4 in (Daytona Aug) and 3.5 in (Talladega Oct) | 510 hp, cut to 465 mid-2026             | Light-duty brakes, superspeedway suspension                                                                                                                     | [P12][S9][P18]      |

---

## 7. Deep Dive outlines

### Data and performance engineering (locations: garage, pit box, remote operations, race shop)

1. **Where the data comes from.** The standard ECU logs up to 200 channels; NASCAR picks a set
   (steering, brake, throttle, rpm and more) and shares it with every team in real time, along with
   **loop data** (sector speeds from timing loops). Teams pick the rest of their logged channels and
   keep those private [S6][S-search: Autosport 2018 _(not opened)_]. Many teams have argued about
   whether rivals should see this data [S-search]. _Differs from F1:_ F1 teams don't see each
   other's telemetry.
2. **Measuring the parts.** With ~85% single-source parts, teams find performance by measuring and
   matching supplied parts (metrology feeding the simulation database) [P14].
3. **Test car data.** Hundreds of channels per wheel on test cars (brake pressure, wheel speed and
   temperature, tyre pressure) [P13].
4. **Race day.** Engineers on the pit box and in the race-day room watch rival pace and model pit
   calls [S1][S2][P24].
5. **Debrief and notebook.** Data plus experience; crew chiefs still keep notebooks and binders
   [S8]. _(Compare F1 `debrief`.)_

### Strategy (locations: pit box, spotter stand, remote operations)

1. **Stages.** Stage points vs track position: stay out to score stage points, or pit before the
   stage ends to gain track position for the next stage. 2026 stage-end rule changes timing [P2][S3].
2. **Cautions.** The core decision. Pit or stay out, **two tyres vs four**, fuel only; free pass and
   wave around for lapped cars; the choose rule for restart lane [S1][S7][P16].
3. **Fuel windows.** 20-gallon cell; green-flag cycles; superspeedway fuel saving (the reason
   NASCAR changed the package and stage lengths in 2026) [P8][P12].
4. **Tyres.** Softer, high-wear Goodyears and 750 hp increase fall-off; left/right sides differ;
   limited sets per weekend; wet-weather calls (crew chief on road courses; NASCAR on ovals in 2026)
   [P5][P6][P11].
5. **Short pit / green-flag stops.** Pitting early for fresh tyres [S7]. _(F1 `undercut`.)_
6. **Overtime and late cautions** [S7].
7. **Damaged Vehicle Policy** as strategy: 7-minute clock vs going to the garage [P15].
8. **Chase math.** 55-point wins, one reseed, no eliminations [P2].
9. **Who decides.** Crew chief on the pit box, with spotter input and remote room analysis [S1][S2].

### Simulation (locations: race shop, remote operations)

1. **Why.** Limited on-track testing and practice (one 50-minute session in late 2026) [P4][P13].
2. **The models.** Laser-scanned tracks, tyre models, shocks, aero packages; parts measured in the
   shop feed the vehicle model [P13][P14].
3. **Correlation.** The sim driver drives last year's car with last year's data and matches lap
   times, lines and inputs before trying set-ups [P13]. _(F1 Term `correlation`.)_
4. **Simulators** at teams and at manufacturer tech centres [P13][S-search: Ford Concord].
5. **Wind tunnel and testing rules.** Tunnel hours are allocated to manufacturers, not teams (125
   per year in 2027 text); NASCAR runs a unified testing schedule and Goodyear tyre tests give data
   for new or repaved tracks [P18][P13]. _(F1 `aerodynamic-testing-restrictions`.)_
6. **Shaker rig** (seven-post) [S8].

### Lifing (locations: garage, race shop)

1. **Sealed engines.** NASCAR seals engines so key internals can't be changed between uses. In 2026
   full-time teams had to run sealed engines in **17** points events (20 in 2027), with seal credits
   carried between years [P5]. What a seal covers (block, crank, cams, rods, pistons, heads) comes
   only from secondary reporting [S-search _(not opened)_].
2. **Sealed single-source assemblies.** The transaxle and upright rotating assemblies are sealed and
   may only be serviced by the vendor (2027 text) [P18].
3. **Quantity limits** on single-source parts, and no sorting by buying extras [P18].
4. **Tyre allocation per event** with qualifying sets transferring to the race [P6][P4].
5. **NASCAR-issued equipment.** Pit guns issued and collected each event [P9].
6. **Damage.** Composite bodies are meant to tolerate contact; the DVP limits repairs [P8][P15].
7. Gap: team-side mileage tracking of suspension and other parts has no public NASCAR source.

---

## 8. Terms (58 candidates)

Overlap column names an F1 Term in `content/f1/terms/` and how the Cup Term differs.

| Term                      | Definition (one line)                                                         | Source                    | Overlap with F1                                    |
| ------------------------- | ----------------------------------------------------------------------------- | ------------------------- | -------------------------------------------------- |
| Next Gen                  | The Cup car introduced in 2022, mostly built from single-source parts.        | [P8][P14]                 | —                                                  |
| Stage                     | A segment of a race; top ten score stage points at the end of Stages 1 and 2. | [P2]                      | `sprint`: different; a stage is part of one race   |
| Stage points              | 10 down to 1 points for the top ten at the end of Stages 1 and 2.             | [P2]                      | —                                                  |
| The Chase                 | 2026's 10-race championship format with one reseed and no eliminations.       | [P2]                      | `drivers-championship`                             |
| Regular season            | The first 26 races, setting the 16-driver Chase field.                        | [P2]                      | —                                                  |
| Reseed                    | Resetting Chase drivers' points to 2,000–2,100 by regular-season rank.        | [P2]                      | —                                                  |
| Owner points              | Points standing tied to the car/team owner, used for ties and grids.          | [P17]                     | `constructors-championship`: per car, not per team |
| Charter                   | A permanent entry guaranteeing a starting spot.                               | [P17][S11]                | —                                                  |
| Open Team                 | A non-chartered entry that must qualify on speed or points.                   | [P17]                     | —                                                  |
| Performance metric        | Formula setting qualifying order and rain-out grids.                          | [P17][P5]                 | —                                                  |
| Impound                   | Post-qualifying restrictions on adjustments.                                  | [P4][P17]                 | `parc-ferme`                                       |
| Duel                      | One of two 150-mile qualifying races for the Daytona 500.                     | [P17]                     | `sprint-qualifying`: different                     |
| Caution                   | Yellow flag; field slows behind the pace car.                                 | [P16][S7]                 | `safety-car`                                       |
| Competition caution       | Pre-planned caution to check tyres.                                           | [P16]                     | —                                                  |
| Free pass                 | First car one lap down regains its lap under caution.                         | [S7]                      | —                                                  |
| Wave around               | Lapped cars that don't pit pass the pace car to regain a lap.                 | [S7]                      | —                                                  |
| Choose rule               | Driver picks inside or outside restart lane.                                  | [S7][S3]                  | —                                                  |
| Restart                   | Field takes the green after a caution, two by two.                            | [S7]                      | —                                                  |
| Overtime                  | Extra laps after a late caution, unlimited attempts.                          | [S7]                      | —                                                  |
| Red flag                  | All cars stop.                                                                | [P5]                      | `red-flag`                                         |
| Pit road                  | NASCAR's pit lane.                                                            | [P16]                     | `pit-lane`                                         |
| Pit box / pit stall       | A team's marked service area; also the crew chief's cart.                     | [P16][P23]                | `pit-wall`: no pit wall stand                      |
| Commitment line           | Pit-entry line all four tyres must cross.                                     | [P16]                     | —                                                  |
| Blend line                | Line the car must stay below when leaving pit road.                           | [P16][S5]                 | —                                                  |
| Pit road speed            | Per-event limit, held by watching rpm.                                        | [P16][S5]                 | `pit-limiter`                                      |
| Pass-through              | Penalty: drive through pit road without stopping.                             | [P16][S7]                 | —                                                  |
| Tail of the field         | Penalty under caution: restart at the back.                                   | [P16][S7]                 | —                                                  |
| Uncontrolled tire         | A tyre leaving the allowed area; penalty.                                     | [P16]                     | `unsafe-release`                                   |
| Dual-purpose crew member  | The one crew member allowed off the wall early with two items.                | [P16]                     | —                                                  |
| Over-the-wall crew        | The five-person service crew (plus driver assist).                            | [P9][P16]                 | `pit-stop`                                         |
| Damaged Vehicle Policy    | 7-minute repair clock and limits after damage.                                | [P15]                     | —                                                  |
| Minimum speed             | Pace a repaired car must reach to stay in the race.                           | [P15]                     | —                                                  |
| Two-tire stop             | Changing only one side's tyres.                                               | [S1]                      | —                                                  |
| Fuel only                 | Pit stop with fuel and no tyres.                                              | [S-search]                | —                                                  |
| Short pit                 | Pitting earlier than expected for fresh tyres.                                | [S7]                      | `undercut`                                         |
| Stickers / scuffs         | New tyres vs used tyres.                                                      | [S7]                      | —                                                  |
| Wet-weather tire          | Goodyear's treaded rain tyre.                                                 | [P5][P6]                  | `wet-tyre`                                         |
| Single-source part        | A part every team must buy from one supplier.                                 | [P18][P14]                | `standard-supply-component`                        |
| Sealed engine             | An engine sealed by NASCAR to be reused.                                      | [P5]                      | `power-unit`                                       |
| Tapered spacer            | Intake plate that sets horsepower.                                            | [P11][P18]                | —                                                  |
| Rules package             | Combination of aero, engine and other settings per track type.                | [P1][P18]                 | —                                                  |
| Superspeedway             | Daytona/Talladega-type tracks with reduced power.                             | [P12]                     | —                                                  |
| Short track               | Ovals under about 1 mile.                                                     | [P1]                      | —                                                  |
| Intermediate              | 1.5-mile-type oval.                                                           | [P12]                     | —                                                  |
| Spoiler                   | Rear blade; height varies by package.                                         | [P1][P12]                 | `rear-wing`: different                             |
| Splitter                  | Front underbody lip that adds downforce.                                      | [P8][S7]                  | `front-wing`: different                            |
| Diffuser                  | Rear underbody exit.                                                          | [P8][P1]                  | `floor`                                            |
| Roof flaps / A-post flaps | Flaps that pop up to stop liftoff in a spin.                                  | [P1][P8]                  | —                                                  |
| Loose / tight             | Oversteer / understeer.                                                       | [S7]                      | —                                                  |
| Dirty air                 | Turbulent air behind a car.                                                   | [S7]                      | —                                                  |
| Draft                     | Running in line to save drag.                                                 | [P12]                     | —                                                  |
| Spotter                   | The driver's eyes above the track.                                            | [P10]                     | —                                                  |
| Crew chief                | The car's team leader.                                                        | [S7]                      | `race-engineer`                                    |
| Car chief                 | Leads mechanics; held responsible for inspection.                             | [S-search]                | `number-one-mechanic`                              |
| War room                  | Race-day support room at the shop.                                            | [S2][P24]                 | `remote-operations` location                       |
| Hauler                    | The team's transporter.                                                       | [P9][P23]                 | —                                                  |
| Optical scanning station  | NASCAR's laser body-measuring inspection station.                             | [S-search _(not opened)_] | —                                                  |
| Fastest lap point         | Bonus point for the race's fastest lap.                                       | [P3]                      | —                                                  |

---

## 9. Open questions and gaps

1. **2026 rule book text** for the car (Section 14), race packages and testing is not public; the
   only public package table is for 2027 [P18].
2. **Stage cautions on road courses in 2026** were not confirmed by rule text.
3. **Engine specifics** (displacement, rpm, what a seal covers) came only from secondary search
   summaries; find a manufacturer or NASCAR source.
4. **Chassis limits** for Next Gen teams were not found.
5. **Roster numbers** (12 road crew, 5 pit crew) are from 2018 [P9].
6. **Car chief, mechanic, tire specialist, engine tuner** role descriptions only have low-quality
   sources. A team careers page or NASCAR.com feature would help.
7. **Pit crew coach** has no source; leave it out until one is found.
8. **Fuel can capacity** was not found in a primary source.
9. **Remote operations** has no primary source newer than 2019 [P24].
10. **Vendor list** is from 2021 [P7].
11. **Free pass, wave around, overtime and choose rule** only have secondary sources.
12. **Data sharing** source is from 2018 [S6].

---

## Source list

### Primary

- **P1** "NASCAR issues technical updates, specifying rules for 750-horsepower tracks, A-post flaps". NASCAR.com, 2025-11-14. https://www.nascar.com/news-media/2025/11/14/nascar-2026-rule-book-technical-updates/
- **P2** "The Chase 101: How NASCAR's new championship format works". NASCAR.com, 2026-08-31 (first published 2026-01-12). https://www.nascar.com/news-media/2026/08/31/the-chase-101-how-nascars-new-championship-format-works/
- **P3** Nate Ryan, "Hauler Talk: NASCAR alters Xfinity Fastest Lap eligibility, age restrictions and more for 2026". NASCAR.com, 2026-01-16. https://www.nascar.com/news-media/2026/01/16/hauler-talk-nascar-adjusts-fastest-lap-age-restrictions-rules-for-2026-season/
- **P4** "NASCAR to implement 50-minute Cup practices beginning at New Hampshire". NASCAR.com, 2026-07-22. https://www.nascar.com/news-media/2026/07/22/nascar-to-implement-50-minute-cup-practices-beginning-at-new-hampshire/
- **P5** Zack Albert, "NASCAR to roll out horsepower increase, sporting rules updates for 2027". NASCAR.com, 2026-11-20. https://www.nascar.com/news-media/2026/11/20/nascar-to-roll-out-horsepower-increase-sporting-rules-updates-for-2027/
- **P6** "Goodyear tire notes: Anticipation rises for new package, increased horsepower at Darlington". NASCAR.com, 2026-03-17. https://www.nascar.com/news-media/2026/03/17/cup-series-2026-goodyear-tires-rules-darlington-preview/
- **P7** "Full list of vendors, parts suppliers for NASCAR's Next Gen car" (with the "Next Gen Vendor List" image). NASCAR.com, 2021-05-05. https://www.nascar.com/news-media/2021/05/05/vendors-parts-suppliers-list-next-gen-car/
- **P8** Zack Albert, "Stock reborn: NASCAR, manufacturers unveil Next Gen models for 2022 Cup Series". NASCAR.com, 2021-05-05 (republished 2021-08-17). https://www.nascar.com/news-media/2021/05/05/stock-reborn-nascar-manufacturers-unveil-next-gen-models-for-2022-cup-series/
- **P9** Zack Albert, "On pit road, more emphasis returns to the athletes". NASCAR.com, 2018-02-01. https://www.nascar.com/news-media/2018/02/01/pit-road-emphasis-roster-standardization-2018/
- **P10** Matt Crossman, "NASCAR's spotters: Drivers' eyes in the sky and so much more". NASCAR.com, 2016-10-27. https://www.nascar.com/news-media/2016/10/27/nascars-spotters-drivers-eyes-in-the-sky-and-so-much-more/
- **P11** Zack Albert, "NASCAR officials to boost Cup Series horsepower on select tracks in 2026". NASCAR.com, 2025-10-08. https://www.nascar.com/news-media/2025/10/08/nascar-officials-to-boost-cup-series-horsepower-on-select-tracks-in-2026/
- **P12** Zach Sturniolo, "NASCAR announces rule changes for summer Cup race at Daytona". NASCAR.com, 2026-07-15. https://www.nascar.com/news-media/2026/07/15/nascar-announces-rule-changes-for-summer-cup-race-at-daytona/
- **P13** Aly McNair, "A peek behind the curtain: Inside the simulation world of 23XI Racing". NASCAR.com, 2024-08-09. https://www.nascar.com/news-media/2024/08/09/a-peek-behind-the-curtain-inside-the-simulation-world-23xi-racing/
- **P14** Zach Sturniolo, "Hendrick Motorsports unveils Hexagon Metrology Lab". NASCAR.com, 2025-02-08. https://www.nascar.com/news-media/2025/02/08/hendrick-motorsports-unveils-hexagon-metrology-lab/
- **P15** "NASCAR Damaged Vehicle Policy – Rule 8.8.9" (current as of 2026-01-23). Jayski / NASCAR Digital Media. https://www.jayski.com/nascar-corporate-and-rules-news/damaged-vehicle-policy/
- **P16** "NASCAR Pit-Road Penalties – Rule 8.8.6" (updated 2026-01-23) and PDF "NASCAR Rules Rev. Jan. 2026 / National Series Pit Road Penalties". Jayski / NASCAR. https://www.jayski.com/jayski-nascar-penalties/nascar-pit-road-penalties/ and https://www.jayski.com/wp-content/uploads/sites/31/2026/1/16/pit-road-penalties.pdf
- **P17** "NASCAR Cup Series 2026 Qualifying Procedures" (Rules 7.4–7.7, updated 2026-01-23). Jayski / NASCAR. https://www.jayski.com/nascar-cup-series/nascar-cup-series-2026-qualifying-procedures/
- **P18** "2027 NASCAR Rules" hub, incl. "13.3 Wind Tunnel Testing", "14.1 Overall Assembled Vehicle Rules" and PDF "2027 NCS Race Packages (Rev A)". Jayski / NASCAR, 2026-11. https://www.jayski.com/2027-nascar-rules/ ; https://www.jayski.com/2027-wind-tunnel-testing/ ; https://www.jayski.com/2027-overall-assembled-vehicle-rules/ ; https://www.jayski.com/wp-content/uploads/sites/31/2026/11/24/RACE-PACKAGES_NCS_2027_REV-A-1.pdf
- **P19** "2026 NASCAR Rules" hub. Jayski / NASCAR. https://www.jayski.com/nascar-rules/
- **P20** "NASCAR updates bumper rules for short tracks". Jayski (crediting RACER), 2026-06-25. https://www.jayski.com/2026/06/25/nascar-updates-bumper-rules-for-short-tracks/
- **P21** "Powering first NASCAR race with next-generation electronics platform". Motion Applied, 2026-05-20. https://motionapplied.com/news/powering-first-nascar-race-with-next-generation-electronics-platform/
- **P22** "Official Fuel of NASCAR". Sunoco. https://sunoco.com/official-fuel-of-nascar
- **P23** "Next Gen Era Brings Changes on NASCAR Pit Lane". Team Penske, 2022-01-19. https://www.teampenske.com/news/index.cfm/c/718/54644/Next_Gen_Era_Brings_Changes_on_NASCAR_Pit_Lane_
- **P24** Lori Wright, "NASCAR racing team Hendrick Motorsports finds competitive edge with Microsoft Teams". Microsoft 365 Blog, 2019-02-15. https://www.microsoft.com/en-us/microsoft-365/blog/?p=232671

### Secondary

- **S1** Dustin Long, "How Austin Dillon's Texas win was set in motion 1,100 miles away". NBC Sports, 2020-07-23. https://www.nbcsports.com/nascar/news/how-austin-dillons-texas-win-was-set-in-motion-by-events-1100-miles-away-command-center
- **S2** Dustin Long, "Friday 5: Is a Cup crew chief's place still atop the pit box?". NBC Sports, 2023-04-07. https://www.nbcsports.com/nascar/news/friday-5-is-a-cup-crew-chiefs-place-still-atop-the-pit-box
- **S3** Bob Pockrass, "Inside the Garage: NASCAR's new stage policy aims to condense cautions". Fox Sports, 2026-08-10. https://www.foxsports.com/stories/nascar/inside-garage-nascars-new-stage-policy-condense-cautions
- **S4** "NASCAR to implement new stage break procedure this weekend". RACER, 2026-08-06 _(not opened)_. https://racer.com/2026/08/06/nascar-to-implement-new-stage-break-procedure-this-weekend
- **S5** Nick DeGroot, "What happens during a NASCAR pit stop?". Motorsport.com, 2026-04-06. https://www.motorsport.com/nascar-cup/news/how-do-nascar-pit-stops-work/10810575/
- **S6** Nate Ryan, "NASCAR will begin providing teams with loop data in real time this season". NBC Sports, 2018-02-02. https://www.nbcsports.com/nascar/news/nascar-will-begin-providing-teams-with-loop-data-in-real-time-this-season
- **S7** Logan Reardon, "Unfamiliar with NASCAR? Here's a guide to all the unique racing terms". NBC New York, 2023-06-28. https://www.nbcnewyork.com/news/sports/unfamiliar-with-nascar-heres-a-guide-to-all-the-unique-racing-terms/4460691/
- **S8** Chris Saunders, "Track Stars". NC State Magazine, 2025-02-10 (republished 2013 story). https://magazine.ncsu.edu/2025/track-stars
- **S9** "NASCAR adjusts superspeedway package for Talladega". RACER, 2026-10-01 _(not opened)_. https://racer.com/2026/10/01/nascar-adjusts-superspeedway-package-for-talladega
- **S10** "Hauler Talk: Scott Miller gives inside tour of Remote Race Control center". NASCAR.com, 2026-06-30 _(not opened; primary once opened)_. https://www.nascar.com/news-media/2026/06/30/hauler-talk-scott-miller-gives-inside-tour-of-remote-race-control-center/
- **S11** "How NASCAR's ownership charter system works". Motorsport.com _(not opened)_. https://www.motorsport.com/nascar-cup/news/how-nascars-ownership-charter-system-works/10779373/
- **S12** "Dodge returns to NASCAR Cup Series in 2027 with Kaulig Racing". NASCAR.com, 2026-11-02 _(not opened; primary once opened)_. https://www.nascar.com/news-media/2026/11/02/dodge-returns-to-nascar-cup-series-in-2027-with-kaulig-racing/
- **S14** "NASCAR rule book update formally abolishes the playoffs". Motorsport.com, 2026-01-16 _(not opened)_. https://www.motorsport.com/nascar-cup/news/nascar-rule-book-update-formally-abolishes-the-playoffs/10790656/
- **S16** "2026 NASCAR Cup Series team/driver chart" (engine builders). Jayski _(not opened)_. https://www.jayski.com/cup-teams/2026-nascar-cup-series-team-driver-chart/
- **S-search** Claims marked this way came only from search-result summaries of low-quality or unopened pages. Find a proper source before using them.
