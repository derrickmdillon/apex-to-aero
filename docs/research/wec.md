# Research: FIA World Endurance Championship (2026 Regulation Era)

Research notes for drafting the `wec` Series content (spec #43, ticket #45). Researched
2026-12-10, so the whole 2026 season, the 2027 regulations (published October 2026) and the
2026 champions were available. Nothing here is Verified: every item needs a person to check its
source before it becomes content.

**How to read the citations.** Every claim points to a source ID from the
[Source list](#source-list) at the end. `P` = primary (FIA and ACO regulations, WEC Committee
decisions, FIA technical lists, FIA/ACO/WEC news, manufacturers, suppliers, official team or
partner pages). `S` = secondary (motorsport press, used only where no primary source was found).
A source marked _(not opened)_ was seen only as a search-result summary and must be opened before
it is relied on. Article numbers such as "P1 Art. 12.2.2" point into the regulation.

**Where the regulations live.** The FIA publishes the 2026 WEC Sporting Regulations and the
2026 LMH, LMDh and LMGT3 Technical Regulations as public PDFs on its WEC regulations page [P1][P3][P4][P5].
The WEC Committee publishes in-season decisions (technical information, compensation ballast,
clarifications) as public PDFs [P6][P7][P8]. The 24 Hours of Le Mans has its own Supplementary
Regulations, which take precedence over the Sporting Regulations at Le Mans [P1 Art. 1.2.4][P2].
The Sporting Regulations are bilingual; the French text is the reference version [P1 Art. 1.2.1].

---

## 1. Summary and what is (and isn't) publicly sourced

### Summary

- WEC is a **two-Class** Series in 2026: **Hypercar** (prototypes) and **LMGT3** (GT3-based
  cars). It "is the result of cooperation between the FIA and the ACO" [P1 Art. 1.1]. Both are
  Sanctioning Bodies: the FIA (with the WEC Committee and Stewards) and the ACO (Le Mans organiser,
  co-author of the technical rules, which are published on joint FIA/ACO letterhead) [P1][P3][P5].
- Hypercar has two kinds of car under one Balance of Performance: **LMH** (Le Mans Hypercar, own
  design, optional front-axle hybrid) and **LMDh** (Le Mans Daytona h, a spec "spine" from one of
  four chassis constructors plus the Manufacturer's engine and bodywork and a common rear-axle
  hybrid kit) [P1 Art. 6.1.1][P3][P4 Art. 0][P13].
- LMGT3 cars are FIA GT3 cars (Appendix J Art. 257a) with an FIA/ACO "LMGT3" homologation
  extension, entered by customer teams that a Manufacturer nominates [P5 Foreword][P1 Art. 3.2.4].
- Michelin is the single tyre supplier for Hypercar and Goodyear for LMGT3 [P1 Art. 6.5.2,
  Appendix 3 items 9–10][P10].
- **Balance of Performance** is set by the WEC Committee for both Classes, adjusting weight,
  power and energy per stint [P1 Art. 6.2.1][P6]. **From 2026 the BoP tables are no longer
  published** [S1].
- All eight Locations the spec names are supported, but the engineering office, driver room and
  remote operations have only thin or secondary sources (see §4).

### Rule book availability

- **Public and primary:** 2026 Sporting Regulations v1.2 (published 16.10.2025, applies from
  01.01.2026), clean and marked-up versions [P1]; 2026 Le Mans Supplementary Regulations v1
  (3 December 2025), found on a third-party mirror [P2]; 2026 LMH, LMDh and LMGT3 Technical
  Regulations (16.10.2025) [P3][P4][P5]; WEC Committee decisions for 2026 [P6][P7][P8];
  FIA Technical List 46 (mandatory equipment suppliers) [P9].
- **Not public:** the 2026 BoP tables [S1]; the LMGT3 control diagrams ("for the Competitor's
  internal use only") [P7]; the LMDh Hybrid System Documentation Package and Equity Model
  [P4 Art. 5.3.10]; manufacturer homologation forms.
- **2027 text exists** (Sporting Regulations v1.2 final; LMH and LMGT3 Technical Regulations of
  19.10.2026; LMDh of 19.10.2026) on the same FIA page. These notes use only 2026 text unless
  marked "2027".

### What changed for 2026 compared with 2025 (flag for content)

| Area                  | 2026 change                                                                                                                                                               | Source                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Calendar              | Qatar (planned opener) postponed then cancelled; Bahrain cancelled; replaced by 6 Hours of Barcelona (16–18 Oct) and 6 Hours of Monza (6–8 Nov). Imola became the opener. | [P11][S4]                  |
| Race lengths          | With Qatar 1812 km and the 8 Hours of Bahrain gone, **every 2026 race was 6 hours except Le Mans (24 hours)**. The 8h/10h points scale was not used.                      | [P11][P12][S4]             |
| BoP                   | BoP figures no longer published; set per event, never changed during a race weekend.                                                                                      | [S1]                       |
| Success handicap      | The Sporting Regulations allow "success handicap ballast" (not at Le Mans), but the FIA/ACO said at Imola that no success handicap was introduced in 2026.                | [P1 Art. 6.2.2][S1]        |
| LMGT3 tyres           | LMGT3 dry-tyre allocation raised (free practice 12→16, 6h race 18→24, 8h 26→32, 10h 32→40).                                                                               | [P1 Art. 6.5.4, marked-up] |
| Hypercar field        | Porsche absent; Genesis (LMDh, Oreca chassis) joins. 17 Hypercars on the season entry list.                                                                               | [P10][P13]                 |
| Fuel                  | TotalEnergies "Excellium Racing evo" replaces Excellium Racing 100.                                                                                                       | [P17]                      |
| New LMH homologations | ERS becomes mandatory for newly homologated LMH cars from 2026 (existing non-hybrid LMH such as the Aston Martin Valkyrie stay eligible).                                 | [P3 Art. ERS][S3]          |

Already announced for 2027 (useful as "what's next", not 2026 content): Ford and McLaren join
Hypercar with LMDh cars; Qatar and Bahrain return; a nine-round calendar [P11][S3].

---

## 2. Series Overview

### Race weekend format

- **Practice:** 2 or 3 timed free practice sessions of 1, 1.5 or 2 hours, total limit 4 hours
  [P1 Art. 1.4.1].
- **Qualifying:** per Class, a first qualifying session of at least 12 minutes sets places 11+;
  the top 10 go to **Hyperpole** (at least 10 minutes), which sets the first 10 places
  [P1 Art. 1.4.1, 10.2.1]. Hypercar and LMGT3 qualify separately.
- **LMGT3 qualifying drivers:** only a Bronze driver may qualify the car in the first session;
  only a Silver driver may run in Hyperpole [P1 Art. 10.1.2].
- **Race:** at least 6 hours [P1 Art. 1.4.1]. No warm-up unless the event's Appendix 1 says so.
- **To start the race** a driver must have set a time within 110% of the fastest car in their
  Class in practice or qualifying, and, if the race runs at night, have done at least five night
  laps [P1 Art. 10.1.2].
- **Le Mans** runs its own format: qualifying (Q), then Hyperpole 1 and Hyperpole 2, under its
  Supplementary Regulations [P2 Art. 1.4, 10.2].
- **Official test:** a pre-season "Prologue" (Imola, 14 April 2026) [P1 Art. 6.2.2][S4].

### Calendar and race lengths (2026, as run)

| Round | Race                         | Length | Source    |
| ----- | ---------------------------- | ------ | --------- |
| 1     | 6 Hours of Imola             | 6 h    | [S4]      |
| 2     | 6 Hours of Spa-Francorchamps | 6 h    | [S4][P19] |
| 3     | 24 Hours of Le Mans          | 24 h   | [P2][S4]  |
| 4     | 6 Hours of São Paulo         | 6 h    | [S4][P19] |
| 5     | Lone Star Le Mans (COTA)     | 6 h    | [P12]     |
| 6     | 6 Hours of Fuji              | 6 h    | [S4][P19] |
| 7     | 6 Hours of Barcelona         | 6 h    | [P11]     |
| 8     | 6 Hours of Monza             | 6 h    | [P11]     |

Gap: no single FIA page listing the final eight rounds was found; the list above is assembled
from P11, P12 and S4. Find the WMSC-approved calendar (P11 says "subject to approval").

### Points and championships

- **Scales** [P1 Art. 15.3.1]:

  | Position | 6h race | 8h / 10h / 1812 km | 24 Hours of Le Mans |
  | -------- | ------- | ------------------ | ------------------- |
  | 1st      | 25      | 38                 | 50                  |
  | 2nd      | 18      | 27                 | 36                  |
  | 3rd      | 15      | 23                 | 30                  |
  | 4th      | 12      | 18                 | 24                  |
  | 5th      | 10      | 15                 | 20                  |
  | 6th      | 8       | 12                 | 16                  |
  | 7th      | 6       | 9                  | 12                  |
  | 8th      | 4       | 6                  | 8                   |
  | 9th      | 2       | 3                  | 4                   |
  | 10th     | 1       | 2                  | 2                   |

- **Le Mans weighting:** Le Mans pays double a 6-hour race (50 vs 25 for a win) [P1 Art. 15.3.1].
- **Pole:** +1 point to the car and its drivers for the best Hyperpole time in each Class
  [P1 Art. 15.3.2].
- **Minimum drive to score:** a driver who drives less than 45 minutes in total (60 minutes at
  Le Mans) scores no points [P1 Art. 13.2.3][P2 Art. 13.2.3].
- **Shortened races:** no points if the leader completed fewer than two green laps; half points
  below 75% of the race time; full points above [P1 Art. 15.3.4].
- **Titles per Class** [P1 Art. 15.2]:
  - Hypercar: FIA Hypercar World Endurance **Drivers'** Championship; FIA Hypercar World
    Endurance **Manufacturers'** Championship (the two cars each Manufacturer designates); FIA World
    Cup for Hypercar **Teams** (extra, non-manufacturer-designated cars).
  - LMGT3: FIA Endurance **Trophy** for LMGT3 Drivers; FIA Endurance Trophy for LMGT3 Teams.
  - Only Hypercar carries "World Champion" titles; LMGT3 titles are Trophies.
- **Entry rules behind the titles:** a Hypercar Manufacturer must enter two cars under its name;
  more cars go into the Hypercar Team World Cup [P1 Art. 3.2.3]. An LMGT3 entry needs a
  designation from the car's Manufacturer, which may designate two cars from the same company
  [P1 Art. 3.2.4]. Season entry is at most two cars per Class [P1 Art. 3.1.1].
- **2026 champions** (side note): Hypercar drivers Buemi/Hartley/Hirakawa and Manufacturer
  Toyota; LMGT3 Trophy to the No. 33 TF Sport Corvette [S4].

### Pit stop rules [P1 Art. 12]

- **Pit lane speed** 60 km/h [P1 Art. 12.1.4].
- **Car controller:** one person stops the car safely in its working area, supervises the whole
  stop and does nothing else [P1 Art. 12.2.2 a].
- **Engine off:** people and equipment may be in the working area only when the car is stopped
  and its engine off; the driver restarts the car without help [P1 Art. 12.2.1].
- **Driver change** at any time during a stop, car stopped, engine off; drivers do nothing else;
  "Driver help" is one crew driver or a dedicated person, no tools [P1 Art. 12.2.2 b].
- **Refuelling first:** refuelling happens at the beginning of a pit stop (end of the stop only
  after garage repairs), car on its wheels, engine off, grounded, with a **deadman valve
  attendant** and a **fire extinguisher attendant**. During refuelling at most four people may
  only ground, clean and visually check the car; **tools are not allowed during refuelling**, so
  tyres are changed after it [P1 Art. 12.2.2 c][P1 Appendix 8 Art. 6].
- **Intervention:** at most **four people** may then work on the car; tyres are changed with at
  most **two pneumatic wheel guns**; two tyre/brake technicians may check but do nothing else
  [P1 Art. 12.2.2 d].
- **Pneumatic jacks** on board are allowed; no on-board air bottles [P5 Art. jacks][P4].
- **Garage repairs:** the car may go into its garage for any work, but refuelling only happens in
  the stopping area, and during the race the engine (head, block), gearbox (main and differential
  housings) and survival cell may not be replaced [P1 Art. 12.3.1].
- **Out on track** a driver may repair only with tools and parts carried in the car
  [P1 Art. 12.3.2].
- **Hypercar refuelling equivalence (energy refill):** while the hose is connected, the "virtual
  energy tank" refills at a set rate equal to a full stint's energy in 40 s, after an
  "additional docking time" set in the BoP [P6 "Refueling equivalance"]. So stop length depends on
  energy, not on how fast fuel flows. Gap: no equivalent published LMGT3 refill rule beyond
  "energy per stint" [P5 Art. 6.5][P7].
- _Overlap with F1:_ F1 has no refuelling and changes four tyres with a large crew
  (`pit-stop`); compare once, in the WEC `pit-stop` Term.
- _Overlap with the NASCAR Cup Series:_ six over-the-wall crew, fuel added during the stop by a
  dedicated fueler (`pit-stop`, `fueler`).

### Multi-class racing

- Both Classes race together; each has its own grid order, Hyperpole and classification
  [P1 Art. 1.4.1, 10.2.1, 15.2]. The overall winner is the car with the greatest distance
  [P1 Art. 15.1.5].
- A **Pass-Around** under the Safety Car lets cars that have their own Class leader behind them
  in the queue pass the Safety Car and rejoin at the back [P1 Art. 14.6.4]. It exists because
  queues mix Classes.
- Traffic: no rule text describes how Hypercars pass LMGT3 cars. Gap: find a WEC/ACO explainer.
- The top 4 starting drivers of _each_ Class attend the starting drivers' meeting [P1 Art. 9.2.3].

### Balance of Performance

- "The BoP aims to allow cars of different engineering designs to compete within the same
  category." The **WEC Committee** alone designs and changes it, by decision, using data the
  Competitors and Manufacturers must supply; teams may not comment on it publicly [P1 Art. 6.2.1].
- **What it adjusts (Hypercar):** minimum weight (BoP weight, above the 1,030 kg minimum)
  [P3 Art. 4.1][P4 Art. 4.1]; power (the homologated power curve, with BoP high/low margins)
  [P4 Art. 5.1.2]; **energy per stint** [P6]; the speed above which an LMH front axle may drive
  [P3 Art. ERS spec]; the "additional docking time" at refuelling [P6]. LMDh cars must accept up
  to +70 kg of BoP ballast between the axles [P4 Art. 4.3].
- **What it adjusts (LMGT3):** BoP weight [P5 Art. 4.1]; power, as a step from P0 (full power)
  down to P20 in 1% steps, checked with driveshaft torquemeters [P5 Art. 5.2]; energy per stint
  [P5 Art. 6.5].
- **When it changes:** per event; not during a race weekend; possibly after dedicated tests (for
  Le Mans) [S1]. Not published in 2026 [S1].
- **Driver-weight compensation ballast** (separate from BoP): the car carries ballast to bring
  the crew's average weight up to a reference (82 kg; 78 kg in Hypercar races). In LMGT3 it sits
  in a homologated ballast box in the cockpit [P8].
- _Overlap:_ neither F1 nor the NASCAR Cup Series has BoP. NASCAR uses a tapered spacer per
  rules package (`tapered-spacer`), which is the nearest comparison.

### Driver line-ups and ratings

- **Ratings:** FIA Driver Categorisation, Platinum / Gold / Silver / Bronze, based on age and
  career record and adjusted by race pace and results [P1 Art. 13.1][P16][P10].
- **Hypercar:** crew composition free, but **no Bronze driver**; FIA Grade A licence
  [P1 Art. 13.3.2, 3.1.6].
- **LMGT3:** a crew of two or three must include at least one Bronze plus another Bronze or a
  Silver [P1 Art. 13.3.3]. LMGT3 Bronze and Silver drivers have minimum drive times
  [P1 Art. 13.2.3]:

  | Rating | 6h race | 8h race | 10h / 1812 km |
  | ------ | ------- | ------- | ------------- |
  | Silver | 1h45    | 2h20    | 2h55          |
  | Bronze | 1h45    | 2h20    | 2h55          |

  With two Silvers, only one must meet the minimum [P1 Art. 13.3.3].

- **Le Mans:** every driver may drive at most **4 hours in any 6 hours**; LMGT3 Bronze and Silver
  have a minimum of 6 hours and a maximum of 14 hours [P2 Art. 13.2.3]. _Check P2 p. 91: the
  table extracts badly; read the PDF before quoting the LMGT3 numbers._
- **Drive time** is measured per stint from pit exit to pit entry; a **stint** "is driven each
  time a car is going into the pit lane, with a Driver change or not" [P1 Art. 13.2.2].
- A driver who doesn't drive at all disqualifies the car [P1 Art. 13.2.5].
- Hypercar has **no maximum drive time** outside Le Mans: none was found in P1. Content should say
  so only if a person confirms.

### Neutralisations: FCY, Slow Zones, Safety Car, VSC

- **Full Course Yellow (FCY):** every car slows to **80 km/h** in single file, keeps its gaps, no
  overtaking; pit entry closes when "PREPARE FOR FCY" shows; only an emergency stop (8 s of
  refuelling plus BoP docking time, damaged tyres) or a stop that loses a lap is allowed
  [P1 Art. 14.5].
- **Slow Zone (Le Mans only):** a local neutralisation; the circuit is divided into zones between
  marshal posts; "NEXT SLOW" then "SLOW ZONE" with an 80 km/h limit and no overtaking
  [P2 Art. 14.9]. Not in the WEC Sporting Regulations [P1].
- **Safety Car:** one in WEC [P1 Art. 14.6.1], **three at Le Mans** [P2 Art. 14.6]. Pit entry
  closed for the first three laps (two after an FCY), except emergency stops [P1 Art. 14.6.5];
  wave-by and Pass-Around [P1 Art. 14.6.3–14.6.4].
- **Virtual Safety Car (VSC):** 80 km/h, no overtaking, used for about 2 laps and **always
  followed by a Safety Car**; pit lane open [P1 Art. 14.7].
- _Overlap with F1:_ F1's `virtual-safety-car` is a delta-time neutralisation that may end
  without a Safety Car; WEC's VSC always leads into one. F1 has no FCY or Slow Zone.

### Tyres

- **Suppliers:** Michelin (Hypercar), Goodyear (LMGT3) [P1 Art. 6.5.2, Appendix 3][P10].
- **Sizes (LMDh):** 29/71-18 front, 34/71-18 rear [P4 Art. 12.3].
- **Specifications per season:** Hypercar 3 dry specs at Le Mans, 2 elsewhere, 3 in total, 1 wet;
  LMGT3 2 dry specs, 1 wet [P1 Art. 6.5.3]. The tyre maker picks which to bring, 30 days before.
- **Allocation (dry tyres, counted singly)** [P1 Art. 6.5.4][P2 Art. 6.5.4]:

  | Class    | Free practice | Hyperpole | 6h race | 8h race | 10h race | Le Mans: FP+Q / H1+H2 / race |
  | -------- | ------------- | --------- | ------- | ------- | -------- | ---------------------------- |
  | Hypercar | 12            | 4         | 18      | 26      | 32       | 24 / 12 / 56                 |
  | LMGT3    | 16            | 4         | 24      | 32      | 40       | 28 / 12 / 60                 |

  Wet tyres are unlimited, once the track is declared wet [P1 Art. 6.5.4].

- **No tyre heating:** any warming of tyres (blankets, heated wheels, warmed brakes or hubs) is
  banned; heat guns only to remove debris [P1 Art. 6.5.6]. Tyre pressures and cambers are
  set by the tyre maker, monitored by TPMS [P1 Art. 6.5.7].
- **Tyre storage:** at most 3 sets per car inside the garage, visible from the pit lane; the rest
  in an approved area behind it [P1 Art. 6.5.5].
- **Tyre supplier staff:** only one operational person per car [P1 Appendix 7 Art. 4].
- _Overlap with F1:_ F1 uses several `compound`s and tyre blankets; WEC bans warming.

### Energy per stint

- **Hypercar:** "the maximum cumulative deployed energy per stint" must stay below the BoP value,
  counted as a **virtual energy tank** from the integral of the **driveshaft torque sensors**,
  pit-out to pit-in. A deficit is penalised and repaid at the next stop [P6][P4 Art. 5.5.1].
- **LMGT3:** same principle, "E (in MJ), defined by the Endurance Committee", from driveshaft
  torque [P5 Art. 6.5].
- **Fuel flow meters** and torquemeters homologated by the FIA are mandatory; their readings are
  the only authentic ones [P1 Art. 6.3.2].

---

## 3. Sanctioning Bodies and Ecosystem

| Entity                               | Type             | One-line summary                                                                                                                                                                                                            | Source                                                     |
| ------------------------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| FIA                                  | sanctioning-body | Owns the World Championship; publishes the Sporting Regulations; appoints Stewards and FIA delegates; runs entry and categorises drivers; co-homologates cars with the ACO.                                                 | [P1 Art. 1.1, 3.1.1, 7][P16]                               |
| ACO (Automobile Club de l'Ouest)     | sanctioning-body | Co-founder of the Championship with the FIA; organises the 24 Hours of Le Mans and writes its Supplementary Regulations; co-author of the LMH and LMGT3 rules and (with IMSA) the LMDh rules.                               | [P1 Art. 1.1][P2][P3][P4][P5]                              |
| WEC Committee                        | (part of both)   | Joint FIA/ACO body that alone sets and changes BoP and issues in-season decisions.                                                                                                                                          | [P1 Art. 6.2.1, 7.1][P6]                                   |
| Le Mans Endurance Management (LMEM)  | promoter         | The Championship's Promoter; commercial agreements with each Competitor. Not a Sanctioning Body (spec lists only FIA and ACO).                                                                                              | [P1 Art. 1.1, 3.2.1]                                       |
| IMSA                                 | (other series)   | Co-author of the LMDh rules with the ACO; side note only (IMSA is a later spec).                                                                                                                                            | [P4 cover]                                                 |
| Hypercar Manufacturers (one entity)  | manufacturer     | Homologate a Hypercar, enter two factory cars; LMH (own design) or LMDh (spec spine + own engine/body). 2026: Alpine, Aston Martin, BMW, Cadillac, Ferrari, Genesis, Peugeot, Toyota.                                       | [P1 Art. 3.2.3][P10][P13]                                  |
| GT3 Manufacturers (same entity)      | manufacturer     | Sell FIA GT3 cars to customer teams and designate which teams race in LMGT3. 2026: Aston Martin, BMW, Corvette, Ferrari, Ford, Lexus, McLaren, Mercedes-AMG, Porsche (via Manthey).                                         | [P1 Art. 3.2.4][P5][P10]                                   |
| LMDh chassis constructors            | supplier         | Dallara, Ligier, Multimatic, Oreca supply the LMDh "spine"; at most 5 operational support staff at events. 2026 pairings: BMW and Cadillac with Dallara; Alpine and Genesis with Oreca.                                     | [P13][P4 Art. 0][P1 App. 7 Art. 4][S3][P15 _(not opened)_] |
| LMDh hybrid suppliers                | supplier         | Common, sealed hybrid kit: Bosch Motorsport (motor generator, inverter, vehicle control unit, brake-by-wire, integration), Williams Advanced Engineering (battery), Xtrac (gearbox). Supplier staff may help any LMDh team. | [P14][P4 Art. 5.3][P1 App. 7 Art. 4][S2]                   |
| Michelin                             | supplier         | Single Hypercar tyre supplier.                                                                                                                                                                                              | [P1 Art. 6.5.2, App. 3][P10]                               |
| Goodyear                             | supplier         | Single LMGT3 tyre supplier.                                                                                                                                                                                                 | [P1 App. 3][P10]                                           |
| TotalEnergies                        | supplier         | Official fuel supplier since 2022; 2026 fuel "Excellium Racing evo", made from residues and waste; the organiser supplies one fuel per Class.                                                                               | [P17][P1 App. 8 Art. 1][P5 Art. 17]                        |
| Al Kamel Systems                     | supplier         | Timekeeping; supplies the two MYLAPS X2 Plus transponders per car.                                                                                                                                                          | [P9][S11 _(not opened)_]                                   |
| Marelli (Magneti Marelli Motorsport) | supplier         | FIA/ACO telemetry and marshalling system on every car.                                                                                                                                                                      | [P9]                                                       |
| Melectronics                         | supplier         | Display panels, medical/ERS safety lights, rain lights.                                                                                                                                                                     | [P9]                                                       |
| Others on Technical List 46          | supplier         | PerSysTec (CAN bridge), SSP ACO (accident data recorder), Sentronics (fuel-rig flow sensor), Isabellenhütte (ERS current sensor, Hypercar).                                                                                 | [P9]                                                       |

Supplier names are cited facts; Ecosystem prose stays generic ("the tyre supplier") per
`docs/CONTENT_STANDARDS.md`.

---

## 4. Locations

| #   | Location               | What happens there                                                                                                                                                                                                                                                                                         | Who works there                                                      | Sources                                                   |
| --- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------- |
| 1   | **Cockpit**            | Driver drives; FIA marshalling display always in view; radio in English, open to officials; driver changes with a per-driver seat insert; hybrid ERS light; at night, headlights on. Hypercar drivers manage energy per stint and (LMH) front-axle deployment; LMGT3 drivers use ABS and traction control. | Driver, with the Car Engineer on the radio                           | [P1 Art. 4.3.1, 6.3.5, 6.4, 12.2.2][P8][P6][P5 Art. 9.1]  |
| 2   | **Garage**             | Car prepared and repaired; shutter and curtains open and car visible all day; monitoring camera; at most 3 tyre sets inside; up to 400 l of fuel stored; 1 m safety passage. One team may share garages or staff between its Hypercar and LMGT3 entries (staff declared on both lists).                    | Mechanics, Chief Mechanic, Tyre Engineer, supplier technicians       | [P1 Art. 4.4, 6.3.4, 6.5.5, App. 7 Art. 6, App. 8 Art. 3] |
| 3   | **Pit wall**           | Each car's "signalling area" on the pit wall: at most **3 people per car**; pit boards; Race Control radio must be monitored ("Pit-wall radio"). Engineers work through the race; no source on shift rotas.                                                                                                | Car Engineer, Strategist, Team Manager                               | [P1 App. 6 Art. 5, Art. 4.3.2][P21]                       |
| 4   | **Engineering office** | Technical areas include "garages, trucks, offices" and "villas"; engineering and monitoring staff work from trucks behind the garages; detailed data is downloaded after each run because telemetry channels are few.                                                                                      | Performance, Data, Hybrid and Tyre Engineers                         | [P1 App. 7 Art. 1, 5][P20][S2]                            |
| 5   | **Driver room**        | Off-duty drivers rest, eat, see their physio and review data. Drivers' "medical staff" are non-operational staff. One 2026 Hypercar driver had under two hours' rest in 24 hours.                                                                                                                          | Drivers, Physio / Performance Coach                                  | [P1 App. 7 Art. 3][P20][S5][S6 _(not opened)_]            |
| 6   | **Remote operations**  | See verdict below.                                                                                                                                                                                                                                                                                         | Engineers at the factory                                             | [S2]                                                      |
| 7   | **Factory**            | Design, build and homologation; LMDh teams buy the spine; development limited by homologation and EVO Jokers; testing limited to set days.                                                                                                                                                                 | Technical Director, Aerodynamicists, Powertrain engineers, Car Build | [P3 Art. 19.2][P4 Art. 0][P1 App. 9]                      |
| 8   | **Ecosystem**          | FIA, ACO, Manufacturers, Suppliers (§3).                                                                                                                                                                                                                                                                   | —                                                                    | §3                                                        |

**Multi-class at each Location (for "where the crews differ"):** different tyre makers and
allocations [P1 Art. 6.5]; LMGT3 Bronze must qualify and drive minimum times, Hypercar may not
use a Bronze [P1 Art. 10.1.2, 13]; Hypercar hybrid cars need ERS safety procedures (green light
or "green hat", an eSafety contact) [P1 Art. 4.3.3, 6.4.5]; different personnel caps
(e.g. LMDh two cars 50, LMGT3 two cars 32) [P1 App. 7 Art. 5].

### Verdict on remote operations: **keep it, flagged weak**

- Alpine (2025, secondary): at non-Le Mans rounds "we have an operations room [at Viry] with
  several engineers following the data"; at Le Mans "a very limited team back at Viry" [S2].
- Toyota (2025, secondary): engine calibration mostly done in Japan, trackside only "fine tuning"
  [S2].
- At-track personnel caps make remote work attractive: two-car LMDh team 50 operational people,
  LMH 51 [P1 App. 7 Art. 5]. _Note:_ S2 quotes a cap of 42; P1 2026 says 50/51. Use P1.
- Telemetry channels are limited in WEC [S2], and telemetry must be open to FIA/ACO [P5].
- Gap: no 2024–2026 primary source describes a WEC team's remote race room. A partner page
  (ALTEN, 2026) says its engineers analyse race data "on track and at the factory" for Alpine
  [S14 _(not opened)_].

---

## 5. Departments (Archetypal Team) and Roles

### Departments (spec list)

One Archetypal Team enters a Hypercar and an LMGT3 car with a crew for each under shared
Departments (ADR-0004). The rules support this shape: one Competitor may share operational staff
between a Hypercar and an LMGT3 entry if declared on both lists [P1 App. 7 Art. 6], and personnel
caps are per car type [P1 App. 7 Art. 5].

| ID                      | Name                  | Responsibility                                                                                       | Source                                   |
| ----------------------- | --------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `team-management`       | Team Management       | Team Principal, Team Manager, Technical Director: entry, officials, budget.                          | [P1 Art. 4.3.3, 9.2.2, App. 7][P20][P21] |
| `drivers`               | Drivers               | The three-driver crews and their support (physio).                                                   | [P1 Art. 13][P20]                        |
| `trackside-engineering` | Trackside Engineering | Car Engineer per car, Chief Engineer, Tyre Engineer: setup and the car's running.                    | [P18][P20][P21]                          |
| `strategy`              | Strategy              | Fuel, energy, tyre and driver stint plans; FCY/SC calls.                                             | [P20][P21]                               |
| `race-operations`       | Race Operations       | Mechanics, car controller, refuelling crew, pit stops.                                               | [P1 Art. 12][P21]                        |
| `vehicle-performance`   | Vehicle Performance   | Performance and data engineering, simulation.                                                        | [P20][S2]                                |
| `aerodynamics`          | Aerodynamics          | Bodywork and aero configurations, homologated in the FIA/ACO wind tunnel.                            | [P5 Art. 3.3][P4 Art. 3.9]               |
| `powertrain-and-hybrid` | Powertrain and Hybrid | Engine, ERS, energy and power compliance.                                                            | [P4 Art. 5][P3][S2]                      |
| `electronics`           | Electronics           | ECU, mandatory FIA/ACO systems, sensors, data logger, lights.                                        | [P1 Art. 6.3][P9]                        |
| `car-build`             | Car Build             | Builds and rebuilds cars; for LMDh, assembles on the supplied spine; for LMGT3, on the customer car. | [P4 Art. 0][P5]                          |

### Roles

`comparableTo` uses role IDs in `content/f1/roles/` and `content/nascar-cup/roles/`.

| Role (proposed ID)                            | Department            | Locations                       | Comparable to                                                | One-line summary                                                                                                                               | Source                                      |
| --------------------------------------------- | --------------------- | ------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Driver (`driver`)                             | drivers               | cockpit, driver-room            | f1 `driver`, nascar-cup `driver`                             | One of two or three drivers sharing a car; rated Platinum to Bronze; must meet drive-time rules.                                               | [P1 Art. 13][P10]                           |
| Driver Coach (`driver-coach`)                 | drivers               | driver-room, engineering-office | —                                                            | **No qualifying source.** Closest: in LMGT3 the pro teammate passes data and driving lessons to the Bronze (2024). Leave out or find a source. | [P19] (weak)                                |
| Physio / Performance Coach (`physio`)         | drivers               | driver-room                     | —                                                            | Keeps drivers fit through the race; one per car at a 2017 factory team; drivers' medical staff are recognised non-operational staff.           | [P1 App. 7 Art. 3][P20] (2017)              |
| Team Principal (`team-principal`)             | team-management       | factory, pit-wall               | f1 `team-principal`, nascar-cup `team-owner`                 | Leads the programme; listed as non-operational staff.                                                                                          | [P1 App. 7 Art. 3][S2]                      |
| Team Manager (`team-manager`)                 | team-management       | garage, pit-wall                | f1 `sporting-director`                                       | The team's contact with Race Control; must attend the Team Managers' briefing; tells timing which driver is in the car.                        | [P1 Art. 4.3.3, 6.3.1, 9.2.2][P21]          |
| Technical Director (`technical-director`)     | team-management       | factory                         | f1 `technical-director`, nascar-cup `competition-director`   | Leads engineering across both cars.                                                                                                            | [P20] (2017, LMP2 example)                  |
| Chief Engineer (`chief-engineer`)             | trackside-engineering | pit-wall, engineering-office    | f1 `chief-race-engineer`                                     | Leads all engineers at the track.                                                                                                              | [P20] (2017)[P21] (2018)                    |
| Car Engineer (`car-engineer`)                 | trackside-engineering | pit-wall, garage                | f1 `race-engineer`, nascar-cup `crew-chief`                  | Runs one car: works with its drivers, setup, and calls on strategy, fuel and tyres.                                                            | [P18][P20][P21]                             |
| Performance Engineer (`performance-engineer`) | vehicle-performance   | engineering-office, garage      | f1 `performance-engineer`, nascar-cup `performance-engineer` | Car data and setup with the Car Engineer. Only job adverts describe it.                                                                        | [S7 _(not opened)_][P19]                    |
| Data Engineer (`data-engineer`)               | electronics           | engineering-office              | f1 `race-support-engineer`                                   | Downloads and analyses logged data (telemetry is limited); manages mandatory data uploads to officials.                                        | [P1 Art. 6.3.1][P20][S2]                    |
| Hybrid / Energy Engineer (`hybrid-engineer`)  | powertrain-and-hybrid | engineering-office, garage      | —                                                            | Manages ERS use and energy per stint; LMDh teams work with the hybrid supplier's staff; ERS safety (eSafety) contact.                          | [P6][P1 Art. 4.3.3, App. 7 Art. 4][S2][P20] |
| Powertrain Engineer (`powertrain-engineer`)   | powertrain-and-hybrid | garage, factory                 | nascar-cup `engine-tuner`                                    | Trackside engine lead; calibration mostly done at the factory.                                                                                 | [S2]                                        |
| Tyre Engineer (`tyre-engineer`)               | trackside-engineering | garage, engineering-office      | nascar-cup `tire-technician`                                 | Tracks the tyre allocation, storage, pressures and cambers set by the tyre maker; double-stint calls.                                          | [P1 Art. 6.5][P20] (2017 "tire manager")    |
| Strategist (`strategist`)                     | strategy              | pit-wall, engineering-office    | f1 `strategy-engineer`, nascar-cup `strategist`              | Plans fuel/energy, tyre and driver stints, and reacts to FCY and Safety Cars.                                                                  | [P20][P21][S8 _(not opened)_]               |
| Chief Mechanic (`chief-mechanic`)             | race-operations       | garage                          | f1 `number-one-mechanic`, nascar-cup `car-chief`             | Leads a car's mechanics. **Title not found in a WEC source**; mechanics and pit-stop roles are.                                                | [P21] (weak)                                |
| Mechanic (`mechanic`)                         | race-operations       | garage                          | f1 `mechanic`, nascar-cup `mechanic`                         | Prepares and repairs the car; up to four work on it in a pit stop.                                                                             | [P1 Art. 12.2.2][P21]                       |
| Car Controller (`car-controller`)             | race-operations       | garage                          | —                                                            | Stops the car in its box, supervises the stop, releases it; does nothing else.                                                                 | [P1 Art. 12.2.2 a]                          |
| Refueller (`refueller`)                       | race-operations       | garage                          | nascar-cup `fueler`                                          | Fuels the car (engine off, grounded) with the deadman-valve and extinguisher attendants beside them.                                           | [P1 Art. 12.2.2 c, App. 8][P21]             |
| Aerodynamicist (`aerodynamicist`)             | aerodynamics          | factory                         | f1 `aerodynamicist`                                          | Develops bodywork and aero configurations within homologation.                                                                                 | [P20][P4 Art. 3.9][P3 Art. 19.2]            |
| Electronics Engineer (`electronics-engineer`) | electronics           | garage, engineering-office      | —                                                            | Fits and keeps working the mandatory FIA/ACO systems (data logger, telemetry, transponders, sensors).                                          | [P1 Art. 6.3][P9]                           |
| Build Technician (`build-technician`)         | car-build             | factory                         | nascar-cup `car-builder`                                     | Builds and rebuilds cars between races. Only general sources.                                                                                  | [P4 Art. 0] (weak)                          |

Roster facts: operational personnel caps per Competitor (outside Le Mans): LMH two cars 51, one
car 26; LMDh 50/25; LMH without ERS 46/23; LMGT3 two cars 32 [P1 App. 7 Art. 5]. Non-operational
and uncapped: management and Team Principal, hospitality, marketing, logistics and truck drivers,
drivers and their medical staff [P1 App. 7 Art. 3].

---

## 6. Hypercar Reference Car Assemblies (LMDh-based)

**Baseline:** an LMDh car: a spine bought from one of the four chassis constructors (maximum
selling price €369,150), with the Manufacturer's own bodywork, engine and electronics, the common
rear-axle hybrid, and free choice of dampers, wheels and brakes [P4 Art. 0]. LMH differs: the
whole car is the Manufacturer's design, an ERS is optional (mandatory for new homologations from 2026) and drives the **front** axle above a BoP speed, up to 200 kW [P3 Art. ERS][S3]. Both have a
1,030 kg minimum and the same BoP [P3 Art. 4.1][P4 Art. 4.1][P1 Art. 6.2].

| #   | Assembly (proposed ID)                | Owning dept           | Key components                                                                                                                        | Supplied / team                                               | Lifing                                                                   | Sources                                        |
| --- | ------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------- |
| 1   | Survival cell (`survival-cell`)       | car-build             | Carbon monocoque (min. 95 kg), doors, roll structures, crash structures                                                               | Chassis constructor (LMDh)                                    | May not be replaced during the race                                      | [P4 Art. 13, 15][P1 Art. 12.3.1]               |
| 2   | Bodywork (`bodywork`)                 | aerodynamics          | Manufacturer-styled panels, engine cover and fin, wheel arches (low-friction coating allowed), protective tape                        | Manufacturer                                                  | Panels replaced after damage                                             | [P4 Art. 3.4, 3.7][P6]                         |
| 3   | Underfloor (`underfloor`)             | aerodynamics          | Floor, splitter, rear diffuser, front and rear skid blocks, brake ducts                                                               | Manufacturer / constructor                                    | Deflection-tested at scrutineering                                       | [P4 Art. 3.5, 3.10][P6]                        |
| 4   | Rear wing (`rear-wing`)               | aerodynamics          | Wing elements, gurney, endplates, supports                                                                                            | Manufacturer                                                  | —                                                                        | [P4 Art. 3.6][P6]                              |
| 5   | Engine (`engine`)                     | powertrain-and-hybrid | Manufacturer's ICE, engine ECU, exhaust                                                                                               | Manufacturer                                                  | Head and block may not be replaced in the race; homologated, EVO Jokers  | [P4 Art. 5.2][P1 Art. 12.3.1][P3 Art. 19.2]    |
| 6   | Hybrid system (`hybrid-system`)       | powertrain-and-hybrid | Motor generator (P2 position, in the bellhousing), battery (ESS), inverter, DC-DC, vehicle control unit, cooling pumps, charger       | Common sealed kit (hybrid suppliers)                          | **Sealed; serviced only by the supplier**; derates if run outside limits | [P4 Art. 5.3][P14]                             |
| 7   | Gearbox (`gearbox`)                   | powertrain-and-hybrid | Common sequential gearbox, differential, clutch, driveshafts with torque sensors                                                      | Common (Xtrac)                                                | Main and differential housings may not be replaced in the race           | [P4 Art. 5.3.2, 5.5.1, 9][P14][P1 Art. 12.3.1] |
| 8   | Fuel system (`fuel-system`)           | race-operations       | Fuel cell, refuelling coupling with proximity sensor, FIA fuel flow meter                                                             | Mixed                                                         | Fuel flow meters calibrated (Technical List 44/45)                       | [P4 Art. 6][P1 Art. 6.3.2]                     |
| 9   | Cooling (`cooling`)                   | powertrain-and-hybrid | Radiators, oil system and catch tank, charge-air cooling, ERS cooling                                                                 | Manufacturer                                                  | —                                                                        | [P4 Art. 7]                                    |
| 10  | Front suspension (`front-suspension`) | vehicle-performance   | Wishbones, uprights, dampers (team's choice), springs, anti-roll bar, steering rack                                                   | Constructor spine + team dampers                              | —                                                                        | [P4 Art. 0, 10]                                |
| 11  | Rear suspension (`rear-suspension`)   | vehicle-performance   | Wishbones, uprights, dampers, springs, anti-roll bar                                                                                  | Same                                                          | —                                                                        | [P4 Art. 0, 10]                                |
| 12  | Brakes (`brakes`)                     | vehicle-performance   | Discs, pads, calipers, rear **brake-by-wire** (part of the hybrid kit)                                                                | Team's choice (cost-capped friction set: €24,000); BBW common | Friction material changed during the race (no public limit found)        | [P4 Art. 0, 5.3.9, 11]                         |
| 13  | Wheels and tyres (`wheels-and-tyres`) | trackside-engineering | 18-inch wheels, Michelin 29/71-18 front and 34/71-18 rear, TPMS, wheel nuts                                                           | Michelin tyres                                                | **Per-event tyre allocation**; no tyre heating                           | [P4 Art. 12][P1 Art. 6.5]                      |
| 14  | Electronics (`electronics`)           | electronics           | Manufacturer ECU, FIA/ACO data logger, telemetry/marshalling unit, transponders, accident data recorder, torque sensors, CAN bridge   | Mandatory systems from listed suppliers                       | Sensors need valid calibration and FIA sticker                           | [P1 Art. 6.3][P9][P4 Art. 8]                   |
| 15  | Lights and signals (`lights`)         | electronics           | Two headlights, rear and rain lights, ERS safety light, display panels, medical light                                                 | Melectronics (mandatory items)                                | —                                                                        | [P1 Art. 6.4][P9]                              |
| 16  | Cockpit (`cockpit`)                   | drivers               | Seat with per-driver insert, harness, steering wheel, FIA marshalling display, driver cooling, rear-view camera, compensation ballast | Mixed                                                         | —                                                                        | [P8][P1 Art. 6.3.5][P4 Art. 13][P9]            |

### Component notes worth turning into text

- **Energy per stint** shows up on the Hypercar as the driveshaft torque sensors and the BoP
  number [P6][P4 Art. 5.5.1]; **weight** as BoP ballast between the axles [P4 Art. 4.3];
  **power** as the BoP margin on the homologated power curve, max about 500 kW at the wheels
  [P4 Art. 5.1.2].
- **LMH front axle:** MGU-K up to 200 kW DC, may drive the front wheels only above a BoP speed
  (or below 120 km/h on the way to the pits), 20 kW under SC/VSC/FCY [P3 Art. ERS]. Reported 2026
  thresholds: 190 km/h for Toyota and Ferrari, 150 km/h for Peugeot [S3].
- **LMDh hybrid** is rear-axle (P2 off-axis, geared to the clutch shaft), its stored energy and
  power governed by a standard "Equity Model" [P4 Art. 5.3.2, 5.3.10].
- **No movable aero** while the car is moving [P4 Art. 3].
- **EVO Jokers:** at most 5 evolution changes per Manufacturer from 2021 to end of 2027, for
  performance or styling [P3 Art. 19.2].
- **Le Mans setup:** the Le Mans-specific aero configuration and LMGT3 Le Mans gear ratio are
  text only (spec says no variant car) [P5 Art. 9][P4 Art. 3.9.2].

### 2026 Hypercar Manufacturers: LMH or LMDh (fact to settle)

| Manufacturer / car          | Type | Chassis | Hybrid           | Source                      |
| --------------------------- | ---- | ------- | ---------------- | --------------------------- |
| Toyota GR010 / TR010 Hybrid | LMH  | own     | front-axle       | [S3][P10][S4]               |
| Ferrari 499P                | LMH  | own     | front-axle       | [S3][P10]                   |
| Peugeot 9X8                 | LMH  | own     | front-axle       | [S3][P10]                   |
| Aston Martin Valkyrie       | LMH  | own     | **none**         | [S3][P10]                   |
| BMW M Hybrid V8             | LMDh | Dallara | common rear-axle | [S3][P15 _(not opened)_]    |
| Cadillac V-Series.R         | LMDh | Dallara | common rear-axle | [S3][S10 _(not opened)_]    |
| Alpine A424                 | LMDh | Oreca   | common rear-axle | [S3][S2][S9 _(not opened)_] |
| Genesis GMR-001             | LMDh | Oreca   | common rear-axle | [P13][S3]                   |

Gap: no single FIA/ACO 2026 document lists LMH vs LMDh per Manufacturer; S3 is the only source
covering all eight. Toyota entered as "GR010 - Hybrid" on the provisional list [P10] and raced as
"TR010 Hybrid" [S4]: check the name.

---

## 7. LMGT3 Reference Car Assemblies

**Baseline:** a front-engined GT3 coupé built under FIA GT3 rules (Appendix J Art. 257a), with an
FIA/ACO LMGT3 homologation extension, bought by a customer team that the Manufacturer designates
[P5 Foreword, Art. 2][P1 Art. 3.2.4]. The 2026 field includes front-, mid- and rear-engined cars
[P10]; the spec's front-engined coupé is a valid generic choice.

| #   | Assembly (proposed ID)                 | Owning dept           | Key components                                                                                                                              | Lifing                                              | Sources                       |
| --- | -------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------- |
| 1   | Body and chassis (`body-and-chassis`)  | car-build             | Road-car-derived shell with roll cage, bodywork panels                                                                                      | Engine block and survival cell not replaced in race | [P5 Foreword][P1 Art. 12.3.1] |
| 2   | Aerodynamics (`aerodynamics`)          | aerodynamics          | Splitter, diffuser, rear wing (homologated angle range), gurney                                                                             | Configurations homologated in FIA/ACO wind tunnel   | [P5 Art. 3.3]                 |
| 3   | Engine (`engine`)                      | powertrain-and-hybrid | Road-derived engine; power set by BoP step P0–P20                                                                                           | Homologated power curve                             | [P5 Art. 5.2][P10]            |
| 4   | Transmission (`transmission`)          | powertrain-and-hybrid | Gearbox (optional Le Mans ratio), differential, driveshafts with torquemeters                                                               | —                                                   | [P5 Art. 5.2, 9]              |
| 5   | Driver aids (`driver-aids`)            | electronics           | **Traction control** (allowed), **ABS** (a compulsory electronic safety system the FIA/ACO may test)                                        | —                                                   | [P5 Art. 8, 9.1]              |
| 6   | Brakes (`brakes`)                      | vehicle-performance   | Discs, pads, calipers, cooling                                                                                                              | —                                                   | [P5 Art. 10]                  |
| 7   | Suspension and steering (`suspension`) | vehicle-performance   | GT3-homologated suspension, dampers, steering                                                                                               | —                                                   | [P5 Art. 2]                   |
| 8   | Wheels and tyres (`wheels-and-tyres`)  | trackside-engineering | Goodyear tyres (air or nitrogen only), wheels, pneumatic jacks                                                                              | Per-event allocation (larger than Hypercar's)       | [P5 Art. 11][P1 Art. 6.5]     |
| 9   | Fuel and energy (`fuel-and-energy`)    | race-operations       | Fuel tank, couplings with proximity sensor, fuel flow meter, **energy per stint**                                                           | —                                                   | [P5 Art. 6]                   |
| 10  | Cockpit and electronics (`cockpit`)    | electronics           | Homologated ballast box (BoP and driver-weight ballast), data logger with homologated sensors only, open telemetry and radio, display panel | —                                                   | [P5 Art. 4.3, 8][P8]          |

**What makes it a GT3 car (for text):** road-car base and FIA GT3 homologation [P5]; ABS and
traction control [P5]; BoP on weight, power step and energy per stint [P5 Art. 4–6]; bought and
run by a customer team the Manufacturer designates [P1 Art. 3.2.4]; Bronze-driver line-up rules
[P1 Art. 13.3.3]. LMGT3 replaced LMGTE in 2024 [P22]. LMGT3 rules run 2024 to end of 2028
[P5 Foreword].

---

## 8. Deep Dive outlines

### Data and performance engineering (locations: garage, engineering office, remote operations)

1. **What's logged.** Mandatory FIA/ACO data logger and live scrutineering; teams download data
   to officials at refuelling stops and after sessions [P1 Art. 6.3.1]. LMGT3 data acquisition is
   limited to homologated sensors [P5 Art. 8].
2. **Limited telemetry.** Few telemetry channels, so detailed data comes off the car after each
   run [S2]; all telemetry and radio open to officials [P5 Art. 8][P1 Art. 4.3.1].
3. **Three drivers, one setup.** Seat inserts per driver, driver-weight compensation [P8]; drivers
   review data between stints [S5].
4. **BoP data.** Teams must supply data for BoP and it is binding [P1 Art. 6.2.1].
5. **Remote support** from the factory [S2].

### Strategy (locations: pit wall, engineering office)

1. **Energy per stint** sets stint length (Hypercar virtual energy tank; refill time) [P6].
2. **Tyres:** fixed allocation, so **double stints** (two stints on one set) save tyres; no
   warming [P1 Art. 6.5]. Gap: no primary definition of "double stint"; find one.
3. **Driver stints:** minimum times (LMGT3), 45-minute scoring minimum, Le Mans 4-in-6-hours
   maximum [P1 Art. 13.2][P2 Art. 13.2.3].
4. **Neutralisations:** FCY (pit entry closes), Slow Zones (Le Mans), SC (pit closed 3 laps, three
   cars at Le Mans), VSC [P1 Art. 14][P2 Art. 14.9].
5. **Multi-class traffic and Pass-Around** [P1 Art. 14.6.4].
6. **Points:** double at Le Mans, pole point [P1 Art. 15.3].

### Simulation (locations: factory, remote operations)

1. **Why:** testing is limited: 2 Manufacturer test days, 2 Manufacturer collective test days per
   Championship, 2 team test days a year (2026) [P1 App. 9 Art. 3.5, 4, 5.5].
2. **Night:** drivers must do five night laps before racing at night [P1 Art. 10.1.2]; simulator
   night prep has no source yet.
3. **Homologation freeze** and EVO Jokers make simulation the main development tool
   [P3 Art. 19.2].
4. Gap: **no 2024–2026 source on WEC simulators** was found. A Ford item mentions running Le Mans
   on a dyno [S-search _(not opened)_]. Find a primary source before writing.

### Lifing (locations: garage, factory)

1. **No replacement in the race** of engine head/block, gearbox main/differential housings or
   survival cell [P1 Art. 12.3.1].
2. **Sealed hybrid kit**, serviced only by the supplier [P4 Art. 5.3.1].
3. **Tyre allocation** per event and per Class [P1 Art. 6.5.4].
4. **Sensors** with calibration and FIA stickers; defective sensors penalised [P1 Art. 6.3.2].
5. **Homologation and EVO Jokers** limit changes over years [P3 Art. 19.2].
6. Gap: **no public per-season engine or gearbox quantity limit** was found for 2026.

---

## 9. Terms (54 candidates)

Overlap column names an existing Term (`f1/…`, `nascar-cup/…`) and how the WEC Term differs.

| Term                         | Definition (one line)                                                          | Source                          | Overlap                               |
| ---------------------------- | ------------------------------------------------------------------------------ | ------------------------------- | ------------------------------------- |
| Hypercar                     | The top WEC Class: LMH and LMDh prototypes under one BoP.                      | [P1 Art. 6.1.1]                 | —                                     |
| LMH                          | Le Mans Hypercar: own-design prototype, optional front-axle hybrid.            | [P3][P13]                       | —                                     |
| LMDh                         | Le Mans Daytona h: spec spine + own engine/body + common rear hybrid.          | [P4 Art. 0, 1.1][P13]           | —                                     |
| LMGT3                        | The GT Class: FIA GT3 cars with an LMGT3 extension.                            | [P5]                            | —                                     |
| Spine                        | The LMDh base car bought from a chassis constructor.                           | [P4 Art. 0]                     | —                                     |
| Chassis constructor          | One of four makers of the LMDh spine.                                          | [P13][P4]                       | —                                     |
| ERS                          | Energy Recovery System: the hybrid motor, battery and electronics.             | [P3][P4 Art. 5.3]               | `f1/power-unit`                       |
| MGU                          | The hybrid motor generator.                                                    | [P4 Art. 5.3.2][P3]             | —                                     |
| Deployment speed             | Speed above which an LMH may drive its front wheels electrically (set in BoP). | [P3][S3]                        | —                                     |
| Balance of Performance (BoP) | Per-event weight, power and energy settings that equalise different cars.      | [P1 Art. 6.2.1]                 | `nascar-cup/rules-package`: different |
| Energy per stint             | Maximum energy a car may use between pit stops.                                | [P6][P5 Art. 6.5]               | —                                     |
| Virtual energy tank          | The running energy count for a Hypercar stint, refilled at the stop.           | [P6]                            | —                                     |
| Docking time                 | Extra BoP time a Hypercar must stay connected when refuelling.                 | [P6]                            | —                                     |
| Torque sensor                | Driveshaft sensor that measures power and energy for BoP checks.               | [P4 Art. 5.5.1][P5 Art. 5.2]    | —                                     |
| Success ballast              | Allowed by the rules but not used in 2026.                                     | [P1 Art. 6.2.2][S1]             | — _(probably leave out)_              |
| Compensation ballast         | Ballast to bring a crew up to a reference driver weight.                       | [P8]                            | —                                     |
| Homologation                 | FIA/ACO approval of a car's design, fixed for years.                           | [P1 Art. 6.1][P3 Art. 19]       | —                                     |
| EVO Joker                    | One allowed change to a homologated Hypercar.                                  | [P3 Art. 19.2]                  | —                                     |
| Stint                        | Time a car runs between pit lane visits.                                       | [P1 Art. 13.2.2]                | —                                     |
| Double stint                 | Two stints on the same tyres (or driver).                                      | _(no primary found)_ [S-search] | —                                     |
| Driver change                | Swapping drivers during a stop, engine off.                                    | [P1 Art. 12.2.2 b]              | —                                     |
| Crew (driver crew)           | The two or three drivers who share a car.                                      | [P1 Art. 13.3]                  | —                                     |
| Driver rating                | FIA categorisation: Platinum, Gold, Silver, Bronze.                            | [P16][P1 Art. 13.1][P10]        | —                                     |
| Bronze driver                | Lowest rating; required in LMGT3, banned in Hypercar.                          | [P1 Art. 13.3]                  | —                                     |
| Minimum drive time           | Least time a rated LMGT3 driver must drive.                                    | [P1 Art. 13.2.3]                | —                                     |
| Maximum drive time           | Le Mans limit (4 h in 6; 14 h total in LMGT3).                                 | [P2 Art. 13.2.3]                | —                                     |
| Hyperpole                    | Final qualifying session for each Class's top 10.                              | [P1 Art. 1.4.1, 10.2]           | `f1/qualifying`                       |
| Prologue                     | Official pre-season test.                                                      | [P1 Art. 6.2.2]                 | —                                     |
| Pole position                | Best Hyperpole time; worth one point.                                          | [P1 Art. 15.3.2]                | `f1/pole-position`                    |
| Double points                | Le Mans pays twice a 6-hour race.                                              | [P1 Art. 15.3.1]                | —                                     |
| Manufacturers' Championship  | Hypercar title for the two designated cars of each Manufacturer.               | [P1 Art. 15.2.2]                | `f1/constructors-championship`        |
| Hypercar Team World Cup      | Title for extra, non-designated Hypercars.                                     | [P1 Art. 15.2.2]                | —                                     |
| Endurance Trophy             | LMGT3 drivers' and teams' titles.                                              | [P1 Art. 15.2.3]                | —                                     |
| Customer team                | Team that buys and races a Manufacturer's car.                                 | [P1 Art. 3.2.4][P5]             | `f1/customer-team`: different         |
| Factory team                 | Manufacturer's own two-car Hypercar entry.                                     | [P1 Art. 3.2.3]                 | `f1/works-team`                       |
| Multi-class racing           | Several Classes on track at once, each classified separately.                  | [P1 Art. 15.2]                  | —                                     |
| Pit stop                     | Engine-off stop: refuel first, then up to four crew and two wheel guns.        | [P1 Art. 12.2]                  | `f1/pit-stop`, `nascar-cup/pit-stop`  |
| Car controller               | Person who stops, supervises and releases the car.                             | [P1 Art. 12.2.2 a]              | `f1/unsafe-release`                   |
| Refuelling                   | Adding fuel (energy) at the start of a stop.                                   | [P1 Art. 12.2.2 c][P6]          | `nascar-cup/fuel-only`                |
| Emergency pit stop           | Stop allowed while the pit entry is closed: 8 s fuel, damaged tyres.           | [P1 Art. 14.5.2]                | —                                     |
| Full Course Yellow (FCY)     | Whole-track 80 km/h neutralisation, gaps kept.                                 | [P1 Art. 14.5]                  | `f1/virtual-safety-car`               |
| Slow Zone                    | Le Mans local 80 km/h zone.                                                    | [P2 Art. 14.9]                  | —                                     |
| Safety Car                   | Car that bunches the field; three at Le Mans.                                  | [P1 Art. 14.6][P2]              | `f1/safety-car`, `nascar-cup/caution` |
| Virtual Safety Car           | 80 km/h phase that always leads to a Safety Car.                               | [P1 Art. 14.7]                  | `f1/virtual-safety-car`: differs      |
| Pass-Around                  | Cars ahead of their Class leader under the SC go round to the back.            | [P1 Art. 14.6.4]                | `nascar-cup/wave-around`              |
| Wave-by                      | Cars between the SC and the leader pass the SC.                                | [P1 Art. 14.6.3]                | —                                     |
| Red flag                     | Session or race stopped.                                                       | [P1 Art. 14.2–14.4]             | `f1/red-flag`                         |
| Pit lane speed limit         | 60 km/h.                                                                       | [P1 Art. 12.1.4]                | `f1/pit-limiter`                      |
| Tyre allocation              | Set number of dry tyres per event and Class.                                   | [P1 Art. 6.5.4]                 | —                                     |
| Tyre heating ban             | No tyre blankets or warming of any kind.                                       | [P1 Art. 6.5.6]                 | —                                     |
| Wet tyre                     | Unlimited, once the track is declared wet.                                     | [P1 Art. 6.5.4]                 | `f1/wet-tyre`                         |
| Signalling area              | Each car's pit-wall space, three people max.                                   | [P1 App. 6 Art. 5]              | —                                     |
| Night practice               | Five night laps needed before a night race.                                    | [P1 Art. 10.1.2]                | —                                     |
| Green hat                    | Board showing a hybrid car is electrically safe when its ERS light can't.      | [P1 Art. 6.4.5]                 | —                                     |

---

## 10. Spec "facts to check": settled

| Fact                                         | Settled as                                                                                                                                                                                 | Source                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| Calendar and race lengths                    | 8 rounds; Le Mans 24 h, all others 6 h (Qatar 1812 km and Bahrain 8 h cancelled).                                                                                                          | [P11][P12][S4]               |
| Points and the Le Mans weighting             | 25-18-15-12-10-8-6-4-2-1 (6 h); Le Mans 50-36-30-24-20-16-12-8-4-2 (double); +1 pole.                                                                                                      | [P1 Art. 15.3]               |
| Minimum/maximum drive times; LMGT3 line-ups  | 45 min to score (60 at Le Mans); LMGT3 Bronze/Silver 1h45 in 6 h; Le Mans max 4 h in any 6 h, LMGT3 6 h min / 14 h max; LMGT3 crew has ≥1 Bronze + a Bronze or Silver; Hypercar no Bronze. | [P1 Art. 13][P2 Art. 13.2.3] |
| Hypercar energy limit per stint, measurement | BoP value (not published in 2026); virtual energy tank from driveshaft torque sensors, pit-out to pit-in; refill = stint energy / 40 s after docking time.                                 | [P6][S1]                     |
| Tyre Suppliers and allocations per Class     | Michelin (Hypercar), Goodyear (LMGT3); allocations in §2.                                                                                                                                  | [P1 Art. 6.5][P2][P10]       |
| Pit stop rules                               | Engine off; refuel first with no tools; then up to 4 crew, 2 wheel guns; car controller; 60 km/h.                                                                                          | [P1 Art. 12]                 |
| LMDh vs LMH Manufacturers                    | LMH: Toyota, Ferrari, Peugeot, Aston Martin (non-hybrid). LMDh: BMW, Cadillac (Dallara), Alpine, Genesis (Oreca).                                                                          | [S3][P13]                    |

---

## 11. Open questions and gaps

1. **BoP figures** for 2026 are not public [S1]; content can say what BoP adjusts, not by how much.
2. **Driver Coach** has no qualifying source (spec requires the Role). Leave out or find a team
   source.
3. **Chief Mechanic**, **Performance Engineer**, **Tyre Engineer** and **Technical Director** have
   only old (2017–2018) or unopened sources [P20][P21][S7]. Content standards accept 2024–25 role
   sources; none found yet.
4. **Engineering office, driver room, remote operations**: only thin sources (P1 personnel
   appendix, S2 2025, S5 2026). No source on pit-wall shift rotas.
5. **Double stint** has no primary definition.
6. **WEC simulation** (simulators, night prep) has no 2024–2026 source.
7. **Per-season engine/gearbox limits** not found; may not exist.
8. **LMH/LMDh per Manufacturer** rests on one secondary source [S3]; primary manufacturer pages
   were not opened.
9. **Final 2026 calendar** WMSC approval not seen [P11].
10. **Le Mans LMGT3 drive-time table** extracts badly from P2; read p. 91.
11. **Multi-class traffic** (how prototypes lap GT cars, blue flags) has no rule text found.
12. **Hypercar maximum drive time** outside Le Mans: none in P1.
13. **P2** was obtained from a third-party mirror (endurance-info.com); find the ACO/WEC-hosted copy.

---

## Source list

### Primary

- **P1** "2026 FIA World Endurance Championship Sporting Regulations", v1.2 (WMSC), published 16.10.2025, applies from 01.01.2026. FIA. Clean: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_clean_v1.2wmsc.pdf ; marked-up: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_mu_v1.2wmsc.pdf (index: https://api.fia.com/regulation/category/118)
- **P2** "2026 - 24 Hours of Le Mans - Supplementary Regulations", v1, 3 December 2025. ACO. Copy at https://www.endurance-info.com/sites/default/files/2026-01/R%C3%A8glement%20sportif%20Le%20Mans%202026.pdf (third-party host; see gap 13)
- **P3** "2026 Le Mans Hypercar Technical Regulations", WMSC 16.10.2025, published 17.10.2025. FIA/ACO. https://www.fia.com/system/files/documents/2026_lmh_technical_regs_2025.10.16_published_2025.10.17_clean_version_0.pdf
- **P4** "LMDh Technical Regulations", revision 16 October 2025. ACO/IMSA. https://www.fia.com/system/files/documents/lmdh-technical-regulations-2025.10.16-blackline.pdf
- **P5** "2026 LMGT3 Technical Regulations", 16.10.2025, published 17.10.2025. FIA/ACO. https://www.fia.com/system/files/documents/2026_lmgt3_technical_regulations_2025.10.16_published_2025.10.17_clean_version.pdf
- **P6** WEC Committee, "WEC_2026_D01_Hypercar_Technical_Information_Amended", 25/03/2026. https://www.fia.com/sites/default/files/wec_2026_d01_hypercar_technical_information_amended_25032026.pdf
- **P7** WEC Committee, "WEC_2026_D07_LMGT3_Technical_Information", 25/03/2026. https://www.fia.com/sites/default/files/wec_2026_d07_lmgt3_technical_information_25032026.pdf
- **P8** WEC Committee, "WEC_2026_D06_All_Compensation_ballast_amended", 02/07/2026. https://www.fia.com/sites/default/files/wec_2026_d06_all_compensation_ballast_amended_02072026.pdf
- **P9** FIA Technical List n°46, "List of suppliers of mandatory equipments and systems for eligible cars in WEC", 26.08.2025. https://www.fia.com/sites/default/files/2026_tl_46-wec_mandatory_equipment_and_systems.pdf
- **P10** "2026 FIA WEC Season Provisional Entry List v1". FIA. https://www.fia.com/sites/default/files/2026_fia_wec_provisional_entry_list_v1.pdf
- **P11** "FIA and FIA WEC confirm venues for final two rounds of 2026". FIA, 28.07.2026. https://www.fia.com/news/fia-and-fia-wec-confirm-venues-final-two-rounds-2026
- **P12** "WEC: COTA clash kick-starts second half of captivating campaign". FIA, 02.09.2026. https://www.fia.com/news/wec-cota-clash-kick-starts-second-half-captivating-campaign
- **P13** "24 Hours of Le Mans: the 2026 Hypercar class preview". 24h-lemans.com (ACO), 04/06/2026. https://www.24h-lemans.com/en/news/24-hours-of-le-mans-the-2026-hypercar-class-preview-60632
- **P14** "Bosch Motorsport is exclusive hybrid powertrain supplier for the new LMDh category". Bosch press release, 21.09.2020. https://www.bosch-presse.de/pressportal/de/en/bosch-motorsport-is-exclusive-hybrid-powertrain-supplier-for-the-new-lmdh-category-219264.html
- **P15** BMW Group press release on the Dallara LMDh chassis contract, 08.09.2021 _(not opened)_. https://press.bmwgroup.com/global/article/attachment/T0342795EN/516238
- **P16** "FIA Driver Categorisation" (Season 2026; Driver Categorisation Regulations 2025). FIA. https://www.fia.com/fia-driver-categorisation
- **P17** "Excellium Racing evo, 2026 new fuel for the FIA World Endurance Championship". TotalEnergies. https://competition.totalenergies.com/en/auto/endurance/wec/excellium-racing-100-new-100-certified-sustainable-fuel
- **P18** "The Woman Behind the Data: A Race Engineer's Journey to the WEC". Ford, 26.03.2026. https://www.fromtheroad.ford.com/us/en/articles/2026/leena-gade-ford-racing-wec
- **P19** "Manthey WEC LMGT3 champions interview". Porsche Motorsport, 21.11.2024. https://racing.porsche.com/articles/manthey-wec-lmgt3-champions-interview
- **P20** "24 Hours of Le Mans – Anatomy of a racing team". 24h-lemans.com (ACO), 14/06/2017. https://www.24h-lemans.com/en/news/24-hours-of-le-mans-anatomy-of-a-racing-team-46920
- **P21** "Who does what at the 24 Hours of Le Mans?". 24h-lemans.com (ACO), 05/06/2018. https://www.24h-lemans.com/en/news/who-does-what-at-the-24-hours-of-le-mans-49258
- **P22** "WEC regulations". TotalEnergies Competition (updated May 2026). https://competition.totalenergies.com/en/auto/endurance/wec/wec-regulations

### Secondary

- **S1** Francesco Corghi, "WEC will stop publishing BoP data in 2026". Motorsport.com, edited 2026-04-16. https://motorsport.com/lemans/news/wec-will-stop-publishing-bop-data-2026/10813085/
- **S2** "Upfront: The Hypercar pioneers". Race Engine Technology, 2025-06-27 (interviews with Alpine and Toyota engineers). https://www.raceenginetechnology.com/Suppliers/upfront-the-hypercar-pioneers
- **S3** "What is a Le Mans Hypercar? Entries, rules and specs for the sports car category". Motor Sport Magazine, updated 2026-05-18. https://www.motorsportmagazine.com/articles/sports-cars/le-mans-hypercar-latest-entries-rules-and-specs-for-the-new-sports-car-category
- **S4** "2026 FIA World Endurance Championship". Wikipedia (tertiary; use only to find primaries). https://en.wikipedia.org/wiki/2026_FIA_World_Endurance_Championship
- **S5** "Malthe Jakobsen Le Mans, Part 3: A Quiet Race". DailySportscar, 2026-07-03. https://www.dailysportscar.com/2026/07/03/malthe-jakobsen-le-mans-part-3-a-quiet-race.html
- **S6** "Driver secrets from Le Mans: sleep, food and exercise". Ferrari _(not opened: page did not render; primary once opened)_. https://www.ferrari.com/en-EN/hypercar/articles/driver-secrets-from-le-mans-sleep-food-and-exercise
- **S7** WEC Performance Engineer job adverts (Porsche Penske Motorsport, Alpine, WRT) on motorsportjobs.com and fluidjobs.com _(not opened: 403)_. https://www.motorsportjobs.com/en/job/performance-engineer-wec ; https://www.motorsportjobs.com/us/job/performance-engineer-hypercar ; https://www.motorsportjobs.com/en/company/wrt-w-racing-team
- **S8** "The right strategy in Le Mans: a high-paced game with many unknowns". Motorsport.com (Porsche 919 era) _(not opened)_. https://www.motorsport.com/wec/news/the-right-strategy-in-le-mans-a-high-paced-game-with-many-unknowns-743049/743049/
- **S9** "Alpine – WEC – A424". Alpine _(not opened; primary once opened)_. https://alpine-cars.co.uk/fia-wec/a424.html
- **S10** "Cadillac V-LMDh". Cadillac; and "LMDh". Dallara _(not opened; primary once opened)_. https://cadillac.com/world-of-cadillac/racing/cadillac-v-lmdh ; https://www.dallara.it/en/racing/lmdh
- **S11** "It's all a matter of timing: spotlight on Al Kamel Systems". fiawec.com, 2014 _(not opened; primary once opened)_. https://www.fiawec.com/en/news/its-all-a-matter-of-timing-spotlight-on-al-kamel-systems/2231
- **S14** "24 Hours of Le Mans 2026". ALTEN _(not opened: 403)_. https://www.alten.com/24-hours-of-le-mans-2026-when-industrial-engineering-holds-up-for-24-hours-at-300-km-h/
- **S-search** Claims marked this way came only from search-result summaries. Find a proper source before using them.
