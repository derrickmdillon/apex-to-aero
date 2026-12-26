# Research: IndyCar Series (2026 Regulation Era)

Research notes for drafting the `indycar` Series content (spec #64, ticket #65). Researched
2026-12-26, so the whole 2026 season and the first 2027 and 2028 announcements were available.
Nothing here is Verified: every item needs a person to check its source before it becomes content.

**How to read the citations.** Every claim points to a source ID from the
[Source list](#source-list) at the end. `P` = primary (INDYCAR's rulebook, INDYCAR and INDYCAR
Officiating pages, Manufacturers, Suppliers, official team pages and team job adverts). `S` =
secondary (motorsport and trade press). A source marked _(not opened)_ was seen only as a
search-result summary and must not be relied on. "R" followed by a number is a rule in the 2026
rulebook, P1: "R7.10.5" is P1 Rule 7.10.5. Years in brackets after a source mark anything older
than 2026. Some pages carry **no date**: P6, P15, P17, P18, P19, P20, P25, P37 and P47. They are live
pages, read on 2026-12-26, and each is marked "undated" in the source list. Where a rule or figure rests
on one of them alone, check it again before writing.

**The date exception.** The content standards accept a 2024–25 source for how teams are organised
and what a Role does. Where that is used, the year is given. **Rules, figures and technical facts need a 2026
source.** Anything older is marked "background only: not for content" and must be left out of content
unless a 2026 source is found.

---

## 1. Summary and what is (and isn't) publicly sourced

### Summary

- The IndyCar Series is a single-Class Series. Every car is the same Dallara chassis with the same
  universal aero kit, with a 2.2-litre twin-turbo V6 leased from Chevrolet or Honda and a standard
  low-voltage hybrid unit [P1 R14, R16][P6][P19].
- The **full 2026 rulebook is public**, including technical rules, engine and hybrid mileage, pit
  crew positions and inspection dimensions [P1]. No other Series in the app has a better single source.
- **INDYCAR writes the rules; INDYCAR Officiating enforces them.** The glossary is right (see §3
  for the detail a content writer needs).
- **All seven Locations are supported**, including remote operations: Rahal Letterman Lanigan
  Racing's race-day control room is a citable team example [S1 (2024)]. **Keep it** (see §4).
- **One Role has no 2024–26 source for its title: Simulation Engineer.** Only 2021 and 2023 sources use
  the title, though the work itself is currently sourced. **The user decided on 2026-12-26 to keep the Role**
  on those title sources. **Data Engineer** is weakly sourced: the one 2026 source is a closed advert for a "Data &
  Systems Engineer". See §5.
- The spec's 17 Assemblies all hold. Each can say whether it is standard, Manufacturer-supplied or
  open to the team, from the rulebook alone (§6).

### Rule book availability

- INDYCAR publishes the rulebook at a fixed address, which currently redirects to
  `2026-indycar-rulebook.pdf`. **The edition read is the 2026 one**: 106 pages, each footed
  "NTT INDYCAR SERIES | RULEBOOK | 9.10.2026" (10 September 2026, four days after the last race) [P1].
- A 2027 edition may replace it at the same address. Check the footer date before citing it.
- Several tables are **images**, so a text search of the PDF misses them: pit lane speeds (p. 33),
  wing, bodywork and underwing parts by track (pp. 65–70), push to pass times (p. 82) and tyre
  allotments (p. 85). They were read from the rendered pages.
- **The rulebook is not the whole story of 2026.** INDYCAR may change the rules at any time by
  notice or bulletin [P1 R1.1.2.2]. Two things run differently from the September text:
  - The 2026 Indianapolis 500 used an extra **Final 15** qualifying round, announced on 11 May [P9].
    Rule 8.5 still describes only Last Chance, Top 12 and Fast 6.
  - The rulebook glossary names two Race Stewards. INDYCAR says a formal **three-steward** model
    has run since June 2026 and continues in 2027 [P5].
- **Not public:** the hybrid operations manual (which holds the per-lap deployment limits,
  R14.23.1.1), the engine regulations, event bulletins and memos, and Dallara's technical bulletins.

### What changed for 2026 (flag for content)

| Area               | 2026 change                                                                                                                      | Source              |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Officiating        | INDYCAR Officiating, an independent not-for-profit, took over enforcement. Its managing director was named in April.             | [P2 (2025)][P3][P4] |
| Street race tyres  | Two sets of alternates and one of primaries must be used (one alternate set more than before).                                   | [P7][P1]            |
| Push to pass       | From the Indianapolis road course race in May, allowed on restarts too. The duty not to use it when banned moved to competitors. | [P8][P10]           |
| Full course yellow | From 12 May, race control no longer weighs pit windows or running order before calling one.                                      | [P11]               |
| Indianapolis 500   | Final 15 round added to qualifying; tyre ramp flaps mandatory.                                                                   | [P9][P7]            |
| Street qualifying  | The Fast Six became single-car, one-lap runs from Arlington; the running order was chosen by Segment 2 result from Long Beach.   | [S2][P1]            |
| Lapped cars        | The late-race window in which lapped cars restart at the rear was widened at almost all races.                                   | [P7]                |
| Tyres              | Alternates are **red** again on street courses. The green-banded guayule sidewall was used for the three seasons before 2026.    | [P12][P20]          |
| Calendar           | 18 races; new events at Phoenix, Arlington, Markham and Washington, D.C.                                                         | [P7]                |

### After 2026 (label with the year if used)

- **2027:** only the 25 chartered entries may race outside the Indianapolis 500 [S3]; a new fuel
  formulation from Shell [P13]; stricter driver licensing [S4]; new multi-year Chevrolet and Honda
  agreements start [P14].
- **2028:** a new car, the IR-28, with a 2.4-litre engine, a battery-based hybrid and
  driver-adjustable electronic anti-roll bars [P15].

---

## 2. Series Overview

Sections follow the spec's order.

### Race weekend

- **Road and street courses:** Practice 1 and Practice 2 each open with 40 minutes for all cars,
  then split into two 12-minute groups; a 30-minute warm-up comes before the race [P7]. A typical
  weekend is practice on Friday, qualifying on Saturday, warm-up and race on Sunday [P16].
- **Ovals (other than the Indianapolis 500):** a two-day weekend. Day 1 has Practice 1, qualifying, a
  "high line" practice, then final practice. Day 2 is the race. **There is no warm-up.** Phoenix, World
  Wide Technology Raceway and Nashville all ran this order in 2026 [P53][P54][P55]. (The Nashville race was then moved to
  the Monday.) Milwaukee's schedule wasn't found.
  - The high line session has its own set of tyres at those three tracks: the allotment table's
    "Upper/Low Groove" column (p. 85). No source opened explains the session's purpose.
- **Road and street qualifying** (R8.3.3): three knockout segments.
  - Segment 1: two groups, 10 minutes each; the fastest six of each go on.
  - Segment 2: 12 cars, 10 minutes; the fastest six go on.
  - Segment 3 (the Fast Six): six minutes of guaranteed green time on road courses; one single-car
    timed lap each on street courses.
- **Oval qualifying** (R8.2): one car at a time, in reverse order of entrant points; the result is
  the total of **two** timed laps. At a double-header each lap sets the grid for one race.
- **Impound:** INDYCAR may impose it at selected events. On an oval, the car then starts the race in
  its qualifying configuration and on its qualifying tyres (R8.4.2). _(Compare the Terms
  `parc-ferme` in F1 and `impound` in NASCAR.)_
- **Team orders are not permitted** (R9.3)[P17].

### Track types

- 2026 calendar: **18 races, 6 each on ovals, road courses and street circuits.** Counted from the
  rulebook's event tables [P1 p. 82, p. 85] and [P16] (which gives six road and six street):
  - Ovals: Phoenix, Indianapolis 500, World Wide Technology Raceway (near St. Louis), Nashville,
    Milwaukee (two races).
  - Road courses: Barber, Indianapolis road course, Road America, Mid-Ohio, Portland, Laguna Seca.
  - Street circuits: St. Petersburg, Arlington, Long Beach, Detroit, Markham, Washington, D.C.
- The rulebook has **two** kinds of oval: a **short oval** is 1.4 miles or less; a **speedway or
  superspeedway** is longer (P1 glossary). In 2026 **only the Indianapolis 500** is raced in the
  superspeedway setup [P1 pp. 65–70]. (INDYCAR's fan glossary says a short oval is "typically under
  one mile" [P18]; use the rulebook.)
- What changes with the track [P1 R14.4, R14.7, R14.9][P19]:
  - **Superspeedway:** small wings and low drag.
  - **Short ovals:** the road course wing family, with fewer or limited flaps at some tracks
    (Nashville and Phoenix have their own limits).
  - **Road and street courses:** the largest wings and most downforce.
  - Ovals only: the weight jacker. Road and street courses only: push to pass, wet tyres.

### The Indianapolis 500

- 200 laps of the 2.5-mile oval; 33 cars start [P1 R8.5][P21][P22].
- **Charters guarantee nothing here**: the grid is the 33 fastest [P1 glossary "Charter", R8.5].
- **Schedule in 2026** [P22]: Open Test 28–29 April (R6.6.2.1); practice from Tuesday 12 May; "Fast
  Friday" on the 15th; qualifying on 16–17 May; practice on Monday 18 May; final practice on "Carb
  Day", Friday 22 May; race on Sunday 24 May.
- **Entries in 2026:** exactly 33, so **nobody was bumped** [P21]. Eight of them ran only this race
  (or a part season): the 33 on the entry list less the 25 full-time cars [P24][P16].
- **Qualifying run:** four consecutive timed laps; the average counts [P25][P1 R8.5].
- **2026 format as run** [P9]:
  1. Day 1: every car gets one guaranteed run, then may try again. Sets positions 16–33; the
     fastest nine go straight to the Top 12.
  2. Day 2, Final 15: cars 10–15 get one run each; the fastest three join the Top 12.
  3. Top 12: one run each; sets positions 7–12.
  4. Firestone Fast Six: one run each; sets positions 1–6 and pole.
- **With more than 33 entries** (not 2026), a **Last Chance** session sets the last row and the
  slowest go home (R8.5.13).
- **Repeat attempts on Day 1:** Lane 1 has priority but the car must give up its time first; Lane 2
  keeps the time (R8.5.13.1)[P25].
- Two spotters are required, not one (R5.5.2). Pit lane limit 60 mph (p. 33).
- Boost is raised for qualifying: 1,500 mbar, against 1,300 mbar for superspeedway racing [P6].
- **2026 worked example:** see the strategy Deep Dive in §7.

### Points and championships

- Three championships: **Driver, Entrant and Engine Manufacturer** (R12.1). An "Entrant" is one car
  number, not the whole team (R12.2) _(so it is like NASCAR's owner points, not F1's constructors')_.
- **Race points** (R12.6.2, p. 55), the same at every race, including the Indianapolis 500:

| Pos. | Pts | Pos. | Pts | Pos. | Pts | Pos.  | Pts    |
| ---- | --- | ---- | --- | ---- | --- | ----- | ------ |
| 1    | 50  | 7    | 26  | 13   | 17  | 19    | 11     |
| 2    | 40  | 8    | 24  | 14   | 16  | 20    | 10     |
| 3    | 35  | 9    | 22  | 15   | 15  | 21    | 9      |
| 4    | 32  | 10   | 20  | 16   | 14  | 22    | 8      |
| 5    | 30  | 11   | 19  | 17   | 13  | 23    | 7      |
| 6    | 28  | 12   | 18  | 18   | 12  | 24    | 6      |
|      |     |      |     |      |     | 25–33 | 5 each |

- **Bonuses:** 1 for leading a lap, 2 for leading the most laps, 1 for pole (R12.6.2–3).
- **Indianapolis 500 qualifying:** 12 points for first down to 1 for twelfth (R12.6.4)[P9].
- **Manufacturer points:** the top two finishing full-season cars of each Manufacturer score, plus 5
  for a win (R12.6.5).
- The whole season counts: the rulebook has no playoff or reset (R12.1.2).

### Pit stops

- **At most seven people over the wall** (R7.10.5): four tire changers, one airjack operator, one
  fueler, and one aeroscreen/driver attendant.
  - The fueler may do nothing else.
  - The attendant waits until the car has stopped, works only while its rear tyres are off the
    ground, may only see to the aeroscreen, drink bottle and helmet cooling tube, and then goes back
    over the wall.
- Crew may take their places one lap before the car arrives (R7.10.5).
- **Tyres and fuel are done together** [S5]. A full fill takes about 7.5 seconds, so a full-fuel stop is
  decided by the fuel; the tyre changes take about 5 [S5].
- The car lifts on **its own built-in air jacks**, set off by the airjack operator at the rear [S5].
- Fuel flows by **gravity only**, from a pit tank, through a dry-break hose (R14.22.3).
- Wheel guns must be pneumatic with no electronics (R14.18).
- Front wing: on road courses each front changer adjusts his own side's flap; on speedways there is
  one adjuster on the nose [S5].
- No pushing the car out of its box without permission (R7.10.7).
- **Pit lane speed** (p. 33): 60 mph at the Indianapolis 500, Phoenix and Nashville; 45 or 40 mph
  elsewhere.
- **Pit box choice:** at most races, taken in order of qualifying at the previous race; at the
  Indianapolis 500, in order of qualifying for that race (R7.5).
- **Penalties** are drive-through, stop and go, or stop and hold (R7.2.3.3).
- _Versus F1:_ F1 doesn't refuel. _Versus NASCAR:_ a similar over-the-wall limit, but in-car jacks,
  a hose rather than cans, and mechanics rather than specialists. _Versus WEC:_ WEC refuels first
  and changes tyres afterwards. Check each against that Series' own content.

### Tyres

- Firestone is the only supplier (R15.1.1). No tyre warmers (R15.1.4).
- **Primary** (black): harder, lasts longer. **Alternate** (red): softer, faster, wears sooner. **Wet**
  (grooved, grey): road and street courses only [P20].
- **What must be used in a race** (R15.3.3.2), each for at least two laps:

| Kind of race     | Alternates             | Primaries |
| ---------------- | ---------------------- | --------- |
| Street course    | 2 sets                 | 1 set     |
| Road course      | 1 set, new ("sticker") | 1 set     |
| Nashville (oval) | 2 sets                 | 1 set     |
| Other ovals      | none                   | any       |

- On road and street courses the rule falls away if INDYCAR declares it wet, or three or more cars use
  wets. Breaking it costs at least a lap.
- **Allotment** (R15.2.1, p. 85): five sets of primaries and five of alternates at most road and
  street races; 31 sets of primaries for the Indianapolis 500.
- **Ovals:** a different tyre is made for each oval [P20].

### Cautions and restarts

- **Local yellow** (road and street): no passing in that zone. **Full course yellow:** the pace car
  leads the field (R7.1.3, R7.2.2). On ovals any yellow covers the whole track.
- When a full course yellow is called the **pit lane closes**. It opens again once the field has packed
  up behind the pace car (R7.1.3.3).
- A car that must stop while it is closed may repair damage, change tyres if one is damaged, and take
  fuel for at most two seconds; it then restarts at the rear (R7.1.3.3).
- **Wave-by:** cars between the pace car and the leader are waved round, so they rejoin the queue
  (R7.7.1.1).
- **Late restarts:** cars not on the lead lap are moved to the rear (R7.7.1.2)[P7].
- **Restart:** single file. The leader accelerates in a set zone. On ovals nobody may pass until
  green; on road and street courses nobody may pass until the restart line (R7.7.1).
- **Red flag:** cars stop, and only listed work is allowed (R7.1.4).
- The rulebook has **no overtime rule** like NASCAR's (a search of P1 for one found nothing).
- **Who decides:** since 12 May 2026, a full course yellow turns on safety alone [P11].

### Push to pass and the hybrid system

|                  | Push to pass                                                                                        | Hybrid                                                                                                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What it is       | More turbo boost, so more engine power                                                              | Stored electrical energy, returned through a motor                                                                                                                                                                |
| Extra power      | About 60 hp [P8]                                                                                    | About 60 hp [S6][P26] (P6 disagrees: see §6)                                                                                                                                                                      |
| Where            | Road and street courses only                                                                        | Every track                                                                                                                                                                                                       |
| Limit            | Seconds per race: 200 (20 at a time) or 150 (15 at a time), by track (p. 82)                        | Energy per lap, set by INDYCAR for each track (R14.23.1): 275 kJ at the 2026 Indianapolis 500 [S27]; 600 kJ at Road America in June 2026, 16% less than the 715 kJ of 2025 [S31]. No full list by track was found |
| Can it refill?   | No                                                                                                  | Yes, by regenerating during the lap                                                                                                                                                                               |
| When it's barred | Until the alternate start/finish line at the start; a lapped car under a "command blue" (R14.19.16) | None stated: "active at all times" (R14.23.1.5)                                                                                                                                                                   |

- 200 s in 20 s pushes: Arlington, Barber, Long Beach, Indianapolis road course, Road America,
  Mid-Ohio, Portland. 150 s in 15 s pushes: St. Petersburg, Detroit, Markham, Washington, D.C.,
  Laguna Seca (p. 82).
- **Restarts:** allowed from May 2026; not allowed before that [P8].
- On road and street courses the hybrid adds to push to pass [P16]. (INDYCAR's 2024 launch article says
  outright that they can be used together [P27 (2024)], **(background only: not for content)**.)
- **Regeneration** may be by hand, with a lever or button, or set to happen automatically, such as when
  the driver is off the throttle [S27]. **Deployment** is by a button on the steering wheel [S27][S6].
- **At the Indianapolis 500** the team chooses one deployment setting, from a slow trickle to a hard burst,
  and must keep it for qualifying and the race. 2026 added a minimum, which ended the "cold trickle" some
  used in 2025 [S27].
- The driver can also restart a stalled engine with the hybrid on road and street courses, but
  **not on ovals** (R14.23.2).
- _Versus F1:_ push to pass is neither DRS nor an aero device; no moving aero is allowed (R14.7.4).

### Charters and the Sanctioning Bodies

- A charter gives its holder a guaranteed place at every race **except the Indianapolis 500**, and
  access to the Leaders Circle programme (P1 glossary).
- 25 chartered entries, held by ten teams [S3]. The limit of three per team is from 2024 [P23 (2024)],
  **(background only: not for content)**.
- Non-chartered cars could still enter in 2026: with more than 27 cars at a road or street race they
  qualify among themselves for two places (R8.3.1.1). From 2027 they may enter only the 500 [S3].
- **The Archetypal Team** (a chartered team with three cars) is consistent with this: several teams ran three full-time cars in 2026 [S11][P16][S14].
- The Sanctioning Bodies are in §3.

---

## 3. Sanctioning Bodies and Ecosystem

### Who does what

- **INDYCAR** owns the Series and is its sanctioning body (P1 glossary). It writes the rules: it alone
  "reserves the right to create and/or revise the Rules" (R1.1.2.2), and announced the officials
  would enforce the rulebooks "as written by INDYCAR" [P2 (2025)].
- **INDYCAR Officiating** (INDYCAR Officiating Incorporated, "IOI") is an independent, not-for-profit
  organisation set up in December 2025. It runs race control, the stewards and technical inspection
  [P2 (2025)][P5].
- **The precise split** (R1.1.2.1): INDYCAR delegates the "application, enforcement and
  interpretation" of the **Sporting, Technical, Safety and Aero Kit** rules to INDYCAR Officiating.
  INDYCAR keeps applying and interpreting the **Testing, Engine, Powertrain and Hybrid** rules, with
  INDYCAR Officiating enforcing them. So all enforcement is INDYCAR Officiating's, and some
  interpretation is not.
- **Governance:** a three-person Independent Officiating Board. Team owners with charters vote for two
  members; the FIA appoints one, and that is the FIA's whole part in it [P2 (2025)]. A managing director
  reports to the board, not to INDYCAR [P4].
- **Watch the wording:** "INDYCAR shall…" in a rule may mean either body (R1.1.2.1). Changes in 2026
  were often announced by both together [P11].

### Entities

| Entity                               | Type             | One-line summary                                                                                                                                                      | Source                        |
| ------------------------------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| INDYCAR                              | sanctioning-body | Owns the Series and writes its rules.                                                                                                                                 | [P1][P2 (2025)]               |
| INDYCAR Officiating                  | sanctioning-body | Independent body that enforces them: race control, stewards, technical inspection.                                                                                    | [P1][P2 (2025)][P5]           |
| Chevrolet                            | manufacturer     | One of two engine Manufacturers; engines by Ilmor. Its parent runs simulators and race-day rooms its teams share.                                                     | [P6][S29][S7]                 |
| Honda (Honda Racing Corporation USA) | manufacturer     | The other engine Manufacturer. Its engineers watch each car's data on race weekends (from 2025).                                                                      | [P26][S8 (2025)]              |
| Chassis and aero kit                 | supplier         | One supplier (Dallara) makes the chassis, aero kit, suspension and most other car parts.                                                                              | [P1 R14.2, R14.7–14.11]       |
| Gearbox                              | supplier         | One supplier (Xtrac) makes the gearbox, gears and differential.                                                                                                       | [P1 R14.16]                   |
| Hybrid                               | supplier         | Assembled, supplied and serviced by Ilmor. MGU by Empel; energy store by Honda Racing Corporation USA with Skeleton supercapacitors.                                  | [P1 R16.2, glossary][P26][S9] |
| Data and display electronics         | supplier         | Cosworth: data logger, display, power system, optional steering wheel.                                                                                                | [P1 R14.19.1]                 |
| Engine control unit                  | supplier         | McLaren Applied.                                                                                                                                                      | [P6]                          |
| Tyres                                | supplier         | Firestone.                                                                                                                                                            | [P1 R15.1][P12]               |
| Fuel                                 | supplier         | Shell, 100% renewable race fuel; must be used as supplied.                                                                                                            | [P6][P13][P1 R14.21]          |
| Timing                               | INDYCAR itself   | INDYCAR runs timing and scoring from a transponder on each car and loops in the track. **No outside timing Supplier was found**: don't write one up.                  | [P6][P1 R1.1.3.1]             |
| Brakes                               | supplier         | PFC discs, pads and calipers; Brembo or Alcon master cylinders.                                                                                                       | [P1 R14.13]                   |
| Wheels                               | supplier         | BBS or OZ.                                                                                                                                                            | [P1 R14.14]                   |
| Turbochargers                        | supplier         | BorgWarner.                                                                                                                                                           | [P6]                          |
| Coolers                              | supplier         | Mezzo water radiators; PWR oil cooler.                                                                                                                                | [P1 R14.2.3]                  |
| Aeroscreen                           | supplier         | Designed with Red Bull Advanced Technologies [P20]. The makers of the screen (PPG) and frame (Pankl) have only a 2024 source, **(background only: not for content)**. | [P20][P29 (2024)]             |
| Fuel hose and coupling               | supplier         | Red Head Valves coupling, Salem Republic hose.                                                                                                                        | [P1 R14.22]                   |

Notes:

- **Ilmor has two parts to play**: it builds Chevrolet's engines [S29] and supplies every team's hybrid (R16.2).
  Say so once, so it doesn't look like an advantage or a mistake.
- The glossary calls makers of standard hybrid parts Suppliers. That fits, though Honda (a
  Manufacturer) builds the energy store that all cars use.
- The spec's list (chassis, gearbox, hybrid, electronics, tyres, fuel, timing) is supported apart
  from **timing**. Content should fold timing into INDYCAR.

---

## 4. Locations

| #   | Location              | What happens there                                                                                                                                                                                           | Who works there                                                                                                                                                                                       | On road and street courses                                  | Sources                                     |
| --- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------- |
| 1   | **Cockpit**           | The driver drives with no power steering, traction control or ABS; works the hybrid, weight jacker, anti-roll bars and engine map; talks on an open analogue radio.                                          | Driver                                                                                                                                                                                                | Push to pass is available; the weight jacker isn't fitted   | [P17][P1 R7.4, R14.9, R14.19][P26][S28]     |
| 2   | **Garage**            | Cars are prepared, repaired and adjusted, and leave for inspection. A garage per entry where they exist. The transporter carries the cars, holds the backup car, and gives engineers an office for debriefs. | Driver, team manager, technical director, race engineer, performance engineer, data engineer, damper engineer, chief mechanic, mechanic                                                               | Often no garages: a tent beside the transporter, 30 ft wide | [P1 R17.4, R5.3.4][S10 (2024)]              |
| 3   | **Timing stand**      | On pit lane, behind the pit box. The strategist and engineers watch timing and live data, talk to the driver and call the stops.                                                                             | Strategist, race engineer, performance engineer, data engineer, damper engineer, team principal (where they call strategy); chief mechanic, tire changer, fueler and air jack operator in the pit box | The same; pit calls turn on tyres and closed pits           | [S11][P52][P36][P41 (2025)][S12 (2024)][P6] |
| 4   | **Spotter stand**     | High above the track, in places INDYCAR sets. Spotters tell the driver what is alongside, ahead and behind, and must follow race control's channel.                                                          | Spotter                                                                                                                                                                                               | **Not required** (R5.5 covers ovals only)                   | [P1 R5.5][S13]                              |
| 5   | **Remote operations** | See the verdict below.                                                                                                                                                                                       | Data engineer, performance engineer, simulation engineer (sources say only "engineers")                                                                                                               | The same                                                    | [S1 (2024)][S8 (2025)][S7]                  |
| 6   | **Race shop**         | Cars are built, stripped, rebuilt and converted between track types. Machine shop, gearbox room, fabrication shop, assembly and subassembly, paint, pit stop practice area, gym, engineering offices.        | Team principal, team manager, technical director, race engineer, performance engineer, damper engineer, simulation engineer, chief mechanic, mechanic, fabricator                                     | n/a                                                         | [P32][S14][S1 (2024)]                       |
| 7   | **Ecosystem**         | The Sanctioning Bodies, Manufacturers and Suppliers (§3).                                                                                                                                                    | n/a                                                                                                                                                                                                   | n/a                                                         | §3                                          |

Notes:

- **Who works where** matches the Roles table in §5, which is the one to follow. Sources name a place for
  the strategist, race engineer, damper engineer and pit crew; the rest is this note's reading of the duties.
- **"Timing stand"** is INDYCAR's and the press's word [P52][S11]. INDYCAR also says "pit stand" [P6][P52].
- **"Pit box" in the rulebook** is the marked area: "the area of the Pit Lane specified to an Entrant
  for service of a Car including refueling, tire changes, and repairs. This area includes both sides
  of the Pit Wall" (P1 glossary). At Laguna Seca it was 35 by 18 feet [P33]. So **the marked stall is
  the official meaning**, and it takes in the ground the timing stand is on.
- The informal use of "pit box" for the stand itself has **no qualifying source**. A 2020 Team Penske
  article uses it that way, mostly about NASCAR [P34 (2020)], and an INDYCAR page titled "The Pit
  Box" no longer exists. Spec story 62 wants both meanings: teach the official one, and leave out the
  informal one unless a source turns up.
- **"Gasoline Alley"** is the path between the garage area and pit lane at Indianapolis, not the garages
  themselves [P56]. The rulebook only uses it as a landmark on pit lane (R7.5.1.4). Corrected for #72.
- The driver's radio must not be encrypted, and INDYCAR may broadcast it (R7.4). Data may not be sent
  _to_ the car (R14.19.7.3).

### Verdict on remote operations: **keep it**

- **Rahal Letterman Lanigan Racing (2024), the team example:** "On race day, a team of RLL engineers
  sits at a control room at a Star Trek-esque expanse of monitors with video feeds and real-time
  stats." Trackside staff talk to the engineers at the track, who relay to engineers in the office
  that overlooks the shop's assembly area [S1 (2024)].
- **Chip Ganassi Racing (2025):** driver Scott Dixon says "Twenty people at home, just on the team side,
  will be listening just on that one car" [S8 (2025)].
- **Arrow McLaren (2024):** briefings and the live run sheet are shared with people in Indianapolis and
  the UK [S10 (2024)]. That autumn its director of operations said the team did not usually have staff
  working from Indianapolis during sessions [S15 (2024)]. **Good evidence that this varies.**
- **Manufacturers' rooms:** General Motors' command rooms near Charlotte are filled with "team
  personnel and GM staff" for IndyCar and other races [S7]. Honda's engineers have mostly worked from
  California since about 2021 [S8 (2025)], used here under the date exception as evidence of how the work is
  organised. Chip Ganassi Racing's managing director, Mike Hull, says of
  Honda's remote engineers: "You're electronically shoulder to shoulder with them" [S8 (2025)].

Content notes: say it varies by team, that some of it is done in a Manufacturer's room, and that the
timing stand decides. The Deep Dive link (data and performance engineering) can stay.

---

## 5. Departments (Archetypal Team) and Roles

### Departments (spec list, kept)

| ID (proposed)           | Name                  | Responsibility                                                              | Source                 |
| ----------------------- | --------------------- | --------------------------------------------------------------------------- | ---------------------- |
| `team-management`       | Team Management       | Runs the team, its charters, people and logistics.                          | [S14][P35]             |
| `drivers`               | Drivers               | The drivers.                                                                | [P1]                   |
| `trackside-engineering` | Trackside Engineering | The race engineer and data engineer for each car.                           | [P31 (2025)][P36][P52] |
| `strategy`              | Strategy              | Race strategy and pit calls. One team created a "head of strategy" in 2026. | [S14][S11]             |
| `race-operations`       | Race Operations       | Prepares and runs the cars, makes the pit stops, spots.                     | [P37][P1 R5.4–5.5]     |
| `vehicle-performance`   | Vehicle Performance   | Performance, dampers and simulation, shared across the cars.                | [S14][P38][P31 (2025)] |
| `car-build`             | Car Build             | Fabrication, machining and assembly at the race shop.                       | [P32][S1 (2024)]       |

**Why there is no aerodynamics, power unit or pit crew Department** (spec story 35):

- The aero kit must be used as supplied (R14.7).
- The engine is the Manufacturer's, sealed, and may not be modified (R16.1.1).
- Pit stops are part of the mechanics' job: "The staff don't just prep the cars every morning", and
  both crews practise stops at four o'clock each day [S16]. A 2026 mechanic's advert lists "assisting during pit
  stops when assigned" [P37].

Teams do have specialist pit **coaches** and pit stop managers [S5][P35]. They don't add a Department,
but are worth a sentence.

### Roles

Comparable IDs are existing files under `content/<series>/roles/`. Which Roles are comparable is this
note's judgement from the duties; no source makes the comparison.

| Role (proposed ID)                            | Department            | Locations                                          | Comparable to                                                 | One-line summary                                                                                                                                   | Source                                                                    |
| --------------------------------------------- | --------------------- | -------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Team Principal (`team-principal`)             | team-management       | race-shop, timing-stand                            | —                                                             | Leads the team. Some also call strategy.                                                                                                           | [S14][S16]                                                                |
| Team Manager (`team-manager`)                 | team-management       | garage, race-shop                                  | —                                                             | Runs people, logistics and the rules side. May also be a car's strategist.                                                                         | [S14][P35]                                                                |
| Technical Director (`technical-director`)     | team-management       | race-shop, garage                                  | —                                                             | Leads engineering across the cars. At some teams also engineers one.                                                                               | [S14]                                                                     |
| Driver (`driver`)                             | drivers               | cockpit, garage                                    | (spec proposes none)                                          | Drives; manages fuel, tyres, push to pass and hybrid.                                                                                              | [P17][P20]                                                                |
| Race Engineer (`race-engineer`)               | trackside-engineering | timing-stand, garage, race-shop                    | F1 `race-engineer`, WEC `car-engineer`, NASCAR `crew-chief`   | Responsible for one car's performance: its set-up, run plan and talking to the driver.                                                             | [S11][P52]; duties from [P31 (2025)][P39 (2025)] under the date exception |
| Data Engineer (`data-engineer`)               | trackside-engineering | timing-stand, garage, remote-operations            | (WEC `data-engineer` fits; not in the spec's set)             | Keeps sensors, telemetry, radios and the timing stand's systems working; watches the car's health; supplies fuel figures.                          | [P36] (closed advert: see below)                                          |
| Strategist (`strategist`)                     | strategy              | timing-stand                                       | F1 `strategy-engineer`, NASCAR `strategist`, WEC `strategist` | Runs the race for one car and makes the final call on strategy.                                                                                    | [P52][S11][S14]                                                           |
| Chief Mechanic (`chief-mechanic`)             | race-operations       | garage, timing-stand, race-shop                    | F1 `number-one-mechanic`, NASCAR `car-chief`                  | **Required by rule** for every entry: responsible for the car complying and goes with it through inspection. Also called crew chief.               | [P1 R5.4][S5]                                                             |
| Mechanic (`mechanic`)                         | race-operations       | garage, race-shop                                  | (F1, NASCAR and WEC `mechanic` fit; not in the spec's set)    | Builds, inspects, adjusts and strips the car; most of the pit crew are mechanics.                                                                  | [P37][S16]                                                                |
| Tire Changer (`tire-changer`)                 | race-operations       | timing-stand                                       | —                                                             | One of four, one per wheel. The outside-front changer, often the crew chief, guides the car in and signals it out; front changers adjust the wing. | [P1 R7.10.5][S5]                                                          |
| Fueler (`fueler`)                             | race-operations       | timing-stand                                       | NASCAR `fueler`, WEC `refueller`                              | Plugs in the fuel hose; may do nothing else.                                                                                                       | [P1 R7.10.5.3][S5]                                                        |
| Air Jack Operator (`air-jack-operator`)       | race-operations       | timing-stand                                       | (NASCAR `jackman` is a contrast, not a match)                 | Lifts and drops the car with its own air jacks; takes the old outside-rear wheel back.                                                             | [P1 R7.10.5.2][S5]                                                        |
| Spotter (`spotter`)                           | race-operations       | spotter-stand                                      | NASCAR `spotter`                                              | The driver's eyes on ovals: one required, two at the Indianapolis 500.                                                                             | [P1 R5.5][S13]                                                            |
| Performance Engineer (`performance-engineer`) | vehicle-performance   | timing-stand, garage, remote-operations, race-shop | (F1 `performance-engineer` fits; not in the spec's set)       | Works beside the race engineer: data analysis, driver coaching, set-up and simulation.                                                             | [P38][S10 (2024)]                                                         |
| Damper Engineer (`damper-engineer`)           | vehicle-performance   | garage, race-shop, timing-stand                    | —                                                             | Develops and tunes the dampers, one of the few parts teams may design.                                                                             | [S14][P41 (2025)][P1 R14.2.1]                                             |
| Simulation Engineer (`simulation-engineer`)   | vehicle-performance   | race-shop, remote-operations                       | (NASCAR `simulation-engineer` fits; not in the spec's set)    | Builds and correlates the car model, so race engineers can test changes before and during an event.                                                | work: [P42][P38]; title: S17 (2021), P43 (2023), **accepted by the user** |
| Fabricator (`fabricator`)                     | car-build             | race-shop                                          | —                                                             | Makes and repairs metal and composite parts the team is allowed to make.                                                                           | [P32][S1 (2024)][P35]                                                     |

**Roles that need care**

- **Simulation Engineer.** The title is sourced from a Chip Ganassi Racing engineer's interview [S17
  (2021)] and an Arrow McLaren advert [P43 (2023)]. Both are **older than the date exception allows**, so the title
  has no qualifying source. The work itself is current [P42][P38], and a 2026 Team Penske advert names simulation as one of its
  engineering disciplines [P36]. **Decided by the user on 2026-12-26: keep the
  Role**, accepting that its title is sourced only from 2021 and 2023. The Role's description must rest on the
  2026 sources for the work [P42][P38], not on S17 (2021) or P43 (2023). Both of those pages were opened and
  read, not taken from a search summary.
- **Data Engineer.** The only 2026 source is a Team Penske advert for a "Data & Systems Engineer" [P36].
  The advert is closed: its page still shows the full text but answers "410 Gone", so a Learner may not be
  able to open it. A search for another 2026 source found none that could be opened. A team executive said
  "systems engineer" in 2020 [S18 (2020)]. **Keep the title for now**, and say some teams call the job
  systems engineer. Look for a better source before content cites it.
- **Chief Mechanic or crew chief.** The rulebook says "chief mechanic". INDYCAR's news and the press
  use both for the same person [P35][S5][S14]. Say so, and note that an IndyCar crew chief **doesn't**
  call the race as a NASCAR Crew Chief does.
- **Fabricator.** No current job advert was opened. The 2024 source describes a team mechanic who runs
  the fabrication equipment [S1 (2024)], and P35 lists "fabricator" in a manager's career. Good enough for
  the Role's work.
- **Aeroscreen attendant.** The rulebook has a seventh pit crew job the spec's table leaves out.
  Mention it in the pit stop text; it doesn't need a Role.
- **The Manufacturer's engine engineer** (not a Role). **The spec's picture needs adjusting:** in 2025
  Honda's engineers mostly watched from California, and came to the track in number for the Indianapolis
  500 [S8 (2025)]. A 2026 General Motors advert has a trackside engineer give teams "real-time feedback" [P44].
  So "beside the team at the Indianapolis 500, often remote elsewhere" is supported. "Sits at the back
  of the timing stand" is not: the INDYCAR page that said so is gone.
- **Who is on the timing stand** varies. Penske's 2026 announcements name a strategist and race engineer
  for each car [S11].

---

## 6. Reference Car Assemblies

**Setup:** superspeedway, as raced at the Indianapolis 500. It is the only 2026 event that uses these
parts [P1 pp. 65–70].

**Name of the car:** officially a Dallara IR-12 chassis with the universal IR-18 aero kit [P6][P24]. The
press says DW12. Content should say "the chassis" and keep names to a side note.

### Dimensions for the Reference Car (superspeedway setup)

Inches are as published; millimetres are converted here and rounded. Heights are from the rulebook's
zero, the bottom of the skid (R14.3.3.2).

| Dimension                                  | Published (in)                  | mm          | Source            |
| ------------------------------------------ | ------------------------------- | ----------- | ----------------- |
| Overall length                             | about 201.7                     | 5,123       | [P6]              |
| Overall height                             | about 40                        | 1,016       | [P6]              |
| Wheelbase                                  | 117.5–121.5                     | 2,985–3,086 | R14.6.1           |
| Track width, front (ovals)                 | 75.75–76.75                     | 1,924–1,949 | R14.6.2.2         |
| Track width, rear (ovals)                  | 75.91–76.91                     | 1,928–1,954 | R14.6.2.2         |
| Front wing, outside of endplates           | 69.83–70.09                     | 1,774–1,780 | R14.7.6.8         |
| Front wing, inside of endplates            | 56.125–56.39                    | 1,426–1,432 | R14.7.6.8         |
| Front wing endplate, bottom to top         | 2.59 (min) to 12.25 (max)       | 66–311      | R14.7.6.8         |
| Rear wing, outside of endplates            | 52.2–52.3                       | 1,326–1,328 | R14.7.7.11        |
| Rear wing trailing edge height             | 27.225–27.375                   | 692–695     | R14.7.7.11        |
| Rear wing endplate, lowest point           | 21.43 (min)                     | 544         | R14.7.7.11        |
| Rear wing trailing edge behind diff centre | 23.85–23.95                     | 606–608     | R14.7.7.11        |
| Tyre ramps, outside to outside             | 77.505–77.605                   | 1,969–1,971 | R14.7.8.16, p. 70 |
| Tyre ramps, top                            | 25.845–25.945                   | 656–659     | R14.7.8.16, p. 70 |
| Underwing, outside to outside              | 78.5–79.0                       | 1,994–2,007 | R14.7.8.16, p. 70 |
| Underwing exit width                       | 39.75–40.285                    | 1,010–1,023 | R14.7.8.16, p. 70 |
| Wheel diameter                             | 15                              | 381         | [P6]              |
| Front / rear wheel width                   | 10 / 14                         | 254 / 356   | R14.14.2          |
| Front tyre diameter                        | 25–26                           | 635–660     | [P6]              |
| Rear tyre diameter                         | 26.5–27.5                       | 673–699     | [P6]              |
| Minimum weight                             | 1,740 lb without driver or fuel | 789 kg      | R14.4.1           |

**For contrast, road, street and short oval setup:** front wing 76.4–76.6 in (1,941–1,946 mm) wide, with
endplates up to 16.9 in (429 mm) high; rear wing narrower, 44.65–44.8 in (1,134–1,138 mm), but far
taller, up to 33.91 in (861 mm) (R14.7.6.6, R14.7.7.8). So the speedway rear wing is **wider, lower and
a single element**.

**Conflicts between sources:**

- P6 gives a speedway weight of 1,635 lb; the rulebook says 1,740 lb. **Use the rulebook.**
- P6 says the hybrid gives "up to 150 horsepower". INDYCAR's news [S6] and Honda [P26] say about 60, and
  RACER says a full burst is "40hp or so" [S27]. **Use about 60.**
- P26 is a 2026 page with some old text (E85 fuel, and weights that don't match the rulebook). Use it for the
  hybrid and suspension only.
- P6 seems to swap the front and rear oval track widths. **Use the rulebook.**
- No published figures were found for aeroscreen size, sidepod shape or cockpit position. Take those
  from the side views on P1 pp. 73–74 and photographs, as proportions only.

### What the superspeedway setup looks like (P1 pp. 65–70, p. 77)

- **Front wing:** mainplane and small endplates, **no flaps**. Optional trailing edge extensions and
  3/8-inch wickers.
- **Rear wing:** one mainplane, **no flaps**, on an adjuster allowing about 9 degrees either way.
- **Underwing:** covers over the openings, a trailing edge flap and packers are mandatory; barge boards and strakes are optional.
- **Bodywork:** the speedway tyre ramps in front of the rear wheels, with **mandatory flaps** that rise
  in a spin, plus stability wickers.
- **Brakes:** plain backing plates replace the cooling ducts.

### Assemblies

"Standard" means bought from one Supplier and used as supplied. "Lifing" is blank where no rule or source
gives a limit.

| #   | Assembly (proposed ID)                | Owning dept           | Key Components                                                                                     | Standard, Manufacturer or open                                                                                                | Lifing                                                                                                  | Sources                  |
| --- | ------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------ |
| 1   | Front wing (`front-wing`)             | vehicle-performance   | Mainplane, endplates, wickers, adjuster                                                            | Standard. Teams set angles. The adjuster knob is open.                                                                        |                                                                                                         | R14.7.6, R14.2.1         |
| 2   | Rear wing (`rear-wing`)               | vehicle-performance   | Mainplane, endplates, adjuster, wicker                                                             | Standard. Teams set the angle within limits.                                                                                  |                                                                                                         | R14.7.7                  |
| 3   | Underwing (`underwing`)               | vehicle-performance   | Two-part underwing, side walls, strakes, trailing edge flap, skids                                 | Standard. Skids are made to a set drawing.                                                                                    |                                                                                                         | R14.7.8, R14.7.10–11     |
| 4   | Front suspension (`front-suspension`) | vehicle-performance   | Wishbones, pushrods, rockers, **dampers**, springs, third spring, anti-roll bar, uprights and hubs | Standard, **except the dampers, which are open**. Rockers and anti-roll bars may be made by the team to the approved drawing. |                                                                                                         | R14.9–14.11, R14.2       |
| 5   | Rear suspension (`rear-suspension`)   | vehicle-performance   | As the front, plus toe links and the **weight jacker**                                             | As the front. One weight jacker, on one rear damper, ovals only, at most half an inch of travel.                              |                                                                                                         | R14.9.5, R14.9–14.11     |
| 6   | Survival cell (`survival-cell`)       | car-build             | Carbon-fibre monocoque, anti-intrusion panels, headrest, nose, rear attenuator                     | Standard.                                                                                                                     |                                                                                                         | [P6], R14.7.8.17         |
| 7   | Aeroscreen (`aeroscreen`)             | car-build             | Polycarbonate screen, titanium frame, tear-offs, cooling ducts                                     | Standard.                                                                                                                     | Tear-offs are removed at stops                                                                          | R14.7.9[P20]             |
| 8   | Bodywork (`bodywork`)                 | car-build             | Sidepods, engine cover, tyre ramps, **tyre ramp flaps**, damper cover, stability wickers           | Standard. Teams may smooth the joints of listed parts.                                                                        |                                                                                                         | R14.7.8[P7]              |
| 9   | Steering (`steering`)                 | car-build             | Steering wheel, quick release, rack and pinion, steering arms                                      | Standard rack; teams may design their own steering wheel electronics around the standard display. **No power steering.**      |                                                                                                         | R14.9, R14.19.1.2[P17]   |
| 10  | Engine (`engine`)                     | race-operations       | 2.2-litre V6, twin turbochargers, exhausts, clutch                                                 | **Manufacturer.** Leased, sealed by INDYCAR, no modifications.                                                                | **4 engines and 10,000 miles a season** (below)                                                         | R16.1[P6][P26]           |
| 11  | Gearbox (`gearbox`)                   | race-operations       | Six-speed gearbox, paddle shift, differential or oval spool, driveshafts                           | Standard. **Coatings and treatments are open.**                                                                               | No limit found                                                                                          | R14.16, R14.11           |
| 12  | Hybrid system (`hybrid-system`)       | race-operations       | Motor generator unit, energy store (20 supercapacitors), bellhousing                               | Standard. Sealed by INDYCAR.                                                                                                  | Mileage tracked; changed only with INDYCAR's approval                                                   | R16.2[P26][S27]          |
| 13  | Cooling (`cooling`)                   | race-operations       | Water radiators, oil cooler, radiator ducts and blanking                                           | Standard; only approved blanking. Pipes and plumbing are open.                                                                |                                                                                                         | R14.2, R14.7.8, R14.15   |
| 14  | Fuel system (`fuel-system`)           | race-operations       | 18.5-gallon fuel cell, filler ("buckeye"), collector, fuel flow sensor                             | Standard. Collector and plumbing are open.                                                                                    | Refuelling couplings go back to their maker twice a season for service                                  | R14.8, R14.2.1, R14.22.2 |
| 15  | Brakes (`brakes`)                     | race-operations       | Carbon discs, pads, calipers, master cylinders, bias adjuster, backing plates                      | Standard. A set brake package is mandatory at the Indianapolis 500.                                                           | Minimum disc 0.826 in, pad 0.433 in                                                                     | R14.13[P6][P7]           |
| 16  | Wheels and tyres (`wheels-and-tyres`) | race-operations       | 15-inch wheels, primary, alternate and wet tyres, wheel restraints (EMS)                           | Standard.                                                                                                                     | **Wheels: 6 years**, crack-tested each season. **Wheel restraints: 2 years.** Tyres: allotted per event | R14.14, R14.12, R15      |
| 17  | Electronics (`electronics`)           | trackside-engineering | Data logger, display, ECU, sensors, looms, battery, marshalling light, transponder                 | Standard data system and ECU. Extra sensors are limited at race events, open at most tests.                                   |                                                                                                         | R14.19–14.20[P6]         |

### Component notes worth turning into text

- **Dampers** are the clearest open area (R14.2.1, R14.10): one per corner, each working alone; not
  adjustable by the driver; no separate inerter or mass damper. The rulebook's list says "dampers and
  inerters", so an inerter may be part of the damper but not a separate device. Teams have a head of
  damper engineering [S14] and damper technicians [P41 (2025)].
- **The open list is short and mostly small** (R14.2.1): dampers, coatings, plumbing, bushings,
  spacers, pedals, nuts and bolts. Everything else is as supplied. "The areas left open" in content
  should not suggest more.
- **The wing's flaps can't move on track** (R14.7.4). Changes are made in the garage or at a stop.
- **Engine figures** [P6]: 12,000 rpm limit; boost 1,300 mbar on superspeedways, 1,500 mbar elsewhere
  and in Indianapolis 500 qualifying, 1,650 mbar in push to pass. INDYCAR gives power as "650 to 700
  horsepower" on one page [P6] and "more than 700" on another [P19]: say "about 700".
- **Hybrid voltage:** Honda says the system never goes above 60 volts [P26]. INDYCAR gave 48 V in 2025 [P28
  (2025)], **(background only: not for content)**. Say "low voltage".
- **Aeroscreen against halo:** a clear screen on a titanium frame round the cockpit [P20]; F1's halo is
  an open frame (cite the F1 content's source). The 2024 redesign [P29 (2024)] is
  **(background only: not for content)**.
- **Anti-roll bars:** the driver adjusts them from the cockpit, front and rear, with levers [S28][P26]. Teams
  may make their own adjusters with INDYCAR's approval (R14.2.1), and one team redesigned its lever in 2026
  [P49]. The electronic adjustment coming in 2028 is a change of method, not a new control [P15].
- **Drink bottle:** fitted only from Carb Day at the Indianapolis 500 (R14.1.7.3). A nice detail.

### Engine Lifing in detail (R16.1)

- **Four fresh engines** per full-season entry, for **10,000 miles** in total: team tests, open tests and
  race events, from the season's start to the next.
- INDYCAR assigns engines **at random** from a pool each Manufacturer nominates. An entrant holds one at
  a time, two at most.
- INDYCAR **seals** every engine before it is fitted.
- The **Manufacturer sets the change-out mileage**. An engine that reaches it **may** be changed out at any
  time without penalty. Once changed out for that reason it can't be fitted again (R16.1.5.1).
- **Test miles that don't count:** those on an engine fitted for a Manufacturer test, an INDYCAR test or a
  tyre test (R16.1.5.2). Team test, open test and race event miles do count (R16.1.3.1).
- An **unapproved change** costs nine grid places at an oval or six on a road course. **No such penalty is
  served at the Indianapolis 500**; it carries over to the next race. If the team chose the change it
  also loses 10 points.
- A **fifth engine** is approved only if the first four have done their 10,000 miles.
- A **fresh engine for the Indianapolis 500** is allowed without penalty for entries with a multi-engine
  programme, if one is available. Both engines must still do their full mileage (R16.1.5.3).
- **What a team may touch:** it installs the engine, and uses only approved oils and the supplied looms and
  exhaust. "No modifications are allowed" (R16.1.1.1). Sensors need the Manufacturer's consent
  (R14.19.8.6).
- **Who may open it:** the seals may not be broken without INDYCAR's approval **and an official
  present** (R16.1.8.5). Repairs are the Manufacturer's work. So "only its Manufacturer may open it"
  (spec story 54) is right in practice but leaves out INDYCAR's permission.

**Hybrid Lifing (R16.2):** one unit per car, sealed, assigned at random. The mileage rule is badly edited
in this edition ("5,00010,000-mile allotment", and one line says "Engine" for "Hybrid"), so **don't quote
a mileage**. Failures caused a shortage of spares in mid-2026 [S9]. From Road America in
June INDYCAR lowered the energy allowed per lap, to reduce heat in the energy store and the ageing of its
cells, and said it would then review later races [S31]. This is energy per lap, not power: "about 60 hp"
stands.

---

## 7. Deep Dive outlines

### Strategy (locations: timing stand, spotter stand)

1. **Who decides.** The strategist makes the final call after talking it through with the others on the
   stand: "nine times out of 10, we're all in agreement" [P52]. No team orders between the three cars (R9.3).
2. **Fuel sets the stops.** 18.5 gallons (R14.8.2). The Indianapolis 500 takes at least five stops [S5][P45].
   Total race fuel is also capped: enough for 4 mpg at the 500 (R14.21.5).
3. **Saving fuel.** Save enough to skip a stop. Ways: lapping more slowly and sitting in
   another car's draft [S20]. The driver also has an engine map switch (R14.19.1.2); that it has a lean,
   fuel-saving setting is from [P30 (2024)], and the full sum from [S21 (2022)], both
   **(background only: not for content)**.
4. **Cautions.** The pits close, then open for everyone (R7.1.3.3). **2026 road course example:** at Indianapolis in May, Alex Palou led without having
   stopped when the caution came. The pit lane was open at first, but he stayed out, stopped two laps later
   and restarted 17th [S22].
5. **Worked example: the 2026 Indianapolis 500** [S20][P46]:
   - A caution came at about lap 126, and the field split on lap 130 (corrected for #73). Some cars, including Felix Rosenqvist's, stopped then and planned
     **one more stop**; the leaders stayed out and needed two.
   - Rosenqvist stopped for the last time on lap 166. The leaders stopped again on laps 175 and 176, came out
     more than 20 seconds behind (INDYCAR's race report, corrected for #73), but could run up to 10 mph faster while he saved fuel in the draft.
   - A late caution and red flag closed the gap and ended the need to save. After one more caution the race
     came down to **one lap**.
   - Rosenqvist caught the leader's draft off the last corner and won by **0.0233 seconds**, the closest
     finish in the race's history.
   - Lesson: his plan was good, the cautions changed what it was worth, and the draft settled it.
6. **The draft.** A following car has less drag, so it saves fuel or gains speed [P17].
7. **Road and street courses:** the tyre rule (two alternates and a primary at street races: R15.3.3.2)
   [P7], push to pass (R14.19.13) [P8], and undercuts [P18].
8. **The spotter's part:** traffic, pit exit, incidents ahead, who is stopping [S13].

### Data and performance engineering (locations: timing stand, remote operations)

1. **Where the data comes from.** One standard logger; listed sensors at race events, more at tests
   (R14.19.8). Over 200 sensors on one team's car [P47].
2. **On track.** Live telemetry comes in, but nothing may be sent to the car (R14.19.7.3). The driver makes
   every change.
3. **Three cars, one team.** All the cars' engineers debrief together, before and after each session, from a
   shared live run sheet [S10 (2024)].
4. **Comparing drivers.** The performance engineer uses data, video and timing to coach drivers [P38].
   Laying one lap over another is explained in [S23 (2023)], **(background only: not for content)**.
5. **Time is short.** "We have maybe an hour in between sessions" [S24].
6. **Inspection.** Teams must hand INDYCAR a full data set from their fastest run within an hour of a
   session (R14.3.5.1).
7. **Hybrid deployment** as a 2026 problem: where on the Indianapolis lap to store and where to spend [S6].

### Simulation (location: race shop)

1. **Why.** Three team test days a season (R6.6.1), and tracks as different as Indianapolis and a street
   circuit.
2. **Offline simulation:** the car model runs laps with no driver, to test many changes [P31 (2025)][P38].
3. **Driver in the loop.** Teams have mostly used their **Manufacturer's** simulators [S7][S25][P48 (2025)]. ECR
   will be the first known team to own one, from 2027 [P42][S25].
4. **Correlation:** matching the model to the real car after each event [S25]. _(F1 and NASCAR Term
   `correlation`.)_
5. **New tracks.** For Washington, D.C. one team had six months and no real data at all [S24].
6. **Rigs and tunnels.** Seven-post rigs are allowed if the wheels don't turn; scale-model tunnel tests are
   free; a full-size tunnel test uses up a test day (R6.6.1, R6.10).

### Lifing (locations: garage, race shop)

1. **The leased engine:** §6, "Engine Lifing in detail" (R16.1).
2. **Why a lease matters:** the Manufacturer sets the mileage at which an engine may be changed
   (R16.1.5.1), and plans engine use (R16.1.2.2).
3. **Penalties:** nine or six grid places, but not at the Indianapolis 500 (R16.1.6).
4. **The hybrid:** sealed, tracked, changed only with approval (R16.2). 2026's failures as the example [S9].
5. **Wheels** last six years and are crack-tested; one used only at the Indianapolis 500 counts as half a
   year's use each season (R14.14.7–8). **Wheel restraints** last two years, colour-coded by year (R14.12).
6. **Tyres** are allotted by the set for each event (R15.2.1).
7. Gap: how teams track suspension and gearbox mileage has no public source beyond "maintain precise
   records for … part usage, and service intervals" [P37].

---

## 8. Terms (55 candidates)

"Overlap" names existing Terms in other Series (`content/<series>/terms/`) that the IndyCar definition must
tell apart.

| Term                         | Definition (one line)                                                                                                                                                   | Source                      | Overlap                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------------------------------------------------------- |
| Aero kit                     | The standard set of wings and bodywork every car uses.                                                                                                                  | [P1 glossary]               | —                                                           |
| Aeroscreen                   | The clear screen and titanium frame round the cockpit.                                                                                                                  | [P20]                       | F1's halo (an Assembly)                                     |
| Air jack                     | A lift built into the car, worked by air.                                                                                                                               | [P1 R14.2][S5]              | —                                                           |
| Alternate tyre               | The softer, faster, shorter-lived dry tyre; red.                                                                                                                        | [P20]                       | F1 `compound`                                               |
| Anti-roll bar                | Links left and right suspension to limit roll; the driver can adjust it.                                                                                                | [P49][S28]                  | —                                                           |
| Backup car                   | A spare car kept on the transporter without an engine.                                                                                                                  | [P1 R5.3.4]                 | —                                                           |
| Blend line                   | Decides the order of cars leaving the pits under yellow.                                                                                                                | [P1 glossary]               | NASCAR `blend-line`: different                              |
| Boost                        | Extra air pressure from the turbochargers.                                                                                                                              | [P18][P6]                   | —                                                           |
| Bump Day                     | The nickname for qualifying when more than 33 cars try for the Indianapolis 500. **None in 2026.**                                                                      | [S30][P21][P1 R8.5]         | —                                                           |
| Carb Day                     | The last practice, two days before the 500.                                                                                                                             | [P22]                       | —                                                           |
| Caution                      | Yellow flag; slow, no passing.                                                                                                                                          | [P1 R7.1.3]                 | F1 `safety-car`; NASCAR `caution`                           |
| Charter                      | Guarantees a car's place at every race but the 500.                                                                                                                     | [P1 glossary]               | NASCAR `charter`: guarantees every race                     |
| Chief mechanic               | The person responsible for a car meeting the rules.                                                                                                                     | [P1 R5.4]                   | NASCAR `car-chief`, `crew-chief`                            |
| Closed pits                  | Pit lane shut at the start of a caution.                                                                                                                                | [P1 R7.1.3.3]               | —                                                           |
| Damper                       | Turns suspension movement into heat; teams design their own.                                                                                                            | [P1 R14.10]                 | —                                                           |
| Dirty air                    | Turbulent air behind a car.                                                                                                                                             | [P45]                       | NASCAR `dirty-air`                                          |
| Draft                        | Following closely to cut drag.                                                                                                                                          | [P17][P18]                  | NASCAR `draft`                                              |
| Driver-in-the-loop simulator | A simulator with a real driver at the wheel.                                                                                                                            | [P42]                       | F1, NASCAR and WEC `simulator`                              |
| Engine change-out            | Swapping an engine: approved, or penalised.                                                                                                                             | [P1 R16.1.4–6]              | F1 `grid-penalty`                                           |
| Entrant points               | The championship for each car number.                                                                                                                                   | [P1 R12.1–12.3]             | NASCAR `owner-points`; F1 `constructors-championship`       |
| Fast Friday                  | The last practice day before Indianapolis 500 qualifying.                                                                                                               | [P22]                       | —                                                           |
| Fast Six                     | The last qualifying round, for pole.                                                                                                                                    | [P1 R8.3.3.3][P9]           | F1 `qualifying`; WEC `hyperpole`                            |
| Final 15                     | The round added to the 500's qualifying in 2026.                                                                                                                        | [P9]                        | —                                                           |
| Fuel saving                  | Using less fuel to skip or shorten a stop.                                                                                                                              | [S20]                       | —                                                           |
| Full course yellow           | A caution for the whole road or street course.                                                                                                                          | [P1 R7.2.2.2][P11]          | WEC `full-course-yellow`: different, no pace car            |
| Gasoline Alley               | The path between the garage area and pit lane at Indianapolis.                                                                                                          | [P56]                       | —                                                           |
| Hybrid deployment            | Spending stored energy, by button.                                                                                                                                      | [S27][S6]                   | —                                                           |
| Impound                      | Limits on work after qualifying, at selected events.                                                                                                                    | [P1 R8.4]                   | NASCAR `impound`; F1 `parc-ferme`                           |
| Last Chance Qualifying       | Decides the last places in the 500 when more than 33 enter.                                                                                                             | [P1 R8.5.13]                | —                                                           |
| Leaders Circle               | INDYCAR's benefits programme for qualifying chartered cars.                                                                                                             | [P1 glossary]               | —                                                           |
| Lifing                       | Tracking use against a limit: engines, hybrids, wheels.                                                                                                                 | [P1 R16, R14.14]            | `lifing` in all three                                       |
| Loose / tight                | Oversteer / understeer. INDYCAR's glossary uses the plain words; **no IndyCar source for the slang**.                                                                   | [P18]                       | NASCAR `loose`, `tight`                                     |
| Pace car                     | Leads the field at the start and under caution.                                                                                                                         | [P1 R7.6]                   | F1 `safety-car`                                             |
| Pit box                      | The marked area where a team services its car, on both sides of the wall.                                                                                               | [P1 glossary]               | NASCAR `pit-box`: also the crew chief's cart                |
| Pit commitment line          | Past it before a yellow, a car may still stop.                                                                                                                          | [P1 glossary]               | NASCAR `commitment-line`                                    |
| Pit stop                     | Up to seven people; fuel and tyres together.                                                                                                                            | [P1 R7.10.5][S5]            | `pit-stop` in all three                                     |
| Pit window                   | The laps in which a stop makes sense; set by fuel.                                                                                                                      | [P18 "fuel window"]         | F1 `pit-window`                                             |
| Primary tyre                 | The harder, longer-lasting dry tyre; black.                                                                                                                             | [P20]                       | F1 `compound`                                               |
| Push to pass                 | A limited number of seconds of extra boost.                                                                                                                             | [P1 R14.19.13][P8]          | WEC `power-step`: different                                 |
| Race control                 | Runs the event; staffed by INDYCAR Officiating.                                                                                                                         | [P6][P5]                    | F1 `race-control`                                           |
| Regeneration                 | Storing energy with the motor, by hand or automatically, such as off the throttle.                                                                                      | [S27][P26]                  | —                                                           |
| Restart                      | Single file; the leader goes in a set zone.                                                                                                                             | [P1 R7.7.1]                 | NASCAR `restart`: double file                               |
| Rookie Orientation Program   | A three-phase test new drivers pass before an oval.                                                                                                                     | [P1 glossary, R6.6.3]       | —                                                           |
| Seven-post rig               | A test rig for a still car, used in set-up work. What it does (seven rams copy a lap's bumps and loads) has only a 2016 source, **(background only: not for content)**. | [P38][P1 R6.10][P50 (2016)] | —                                                           |
| Short oval                   | An oval of 1.4 miles or less.                                                                                                                                           | [P1 glossary]               | NASCAR `short-track`: different limit                       |
| Spec car                     | A car built from the same standard parts for all.                                                                                                                       | [P19][P16]                  | NASCAR `single-source-part`; F1 `standard-supply-component` |
| Spotter                      | The driver's eyes on ovals.                                                                                                                                             | [P1 R5.5]                   | NASCAR `spotter`                                            |
| Sticker tyre                 | A new, unused tyre.                                                                                                                                                     | [P1 R15.3.3.2]              | NASCAR `stickers-and-scuffs`                                |
| Superspeedway                | An oval longer than 1.4 miles; in 2026 only Indianapolis.                                                                                                               | [P1 glossary]               | NASCAR `superspeedway`: a different list                    |
| Tear-off                     | A clear film pulled off the aeroscreen at a stop.                                                                                                                       | [P1 R7.10.5.5][S5]          | —                                                           |
| Timing stand                 | Where the strategist and engineers work on pit lane.                                                                                                                    | [P52][S11]                  | F1 pit wall; NASCAR `pit-box`                               |
| Undercut / overcut           | Stopping before or after a rival to gain a place.                                                                                                                       | [P18]                       | F1 `undercut`, `overcut`                                    |
| Warm-up                      | Short practice on race day.                                                                                                                                             | [P7]                        | —                                                           |
| Wave-by                      | Cars ahead of the leader in the queue are sent round.                                                                                                                   | [P1 R7.7.1.1]               | NASCAR `wave-around`; WEC `wave-by`                         |
| Weight jacker                | Lets the driver shift diagonal weight on ovals.                                                                                                                         | [P18][P1 R14.9.5]           | —                                                           |

The overlap notes describe the other Series from their Term names and the NASCAR and WEC research notes.
Check each against that Term's own text and sources before writing.

---

## 9. Spec "must check" list: settled

| Point (spec #64, Further Notes)                                  | Outcome                                                                                                                                                                                                                              | Source                            |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| INDYCAR Officiating's remit; does INDYCAR alone write the rules? | **Settled.** INDYCAR alone creates and revises them. INDYCAR Officiating enforces them all, and also interprets the sporting, technical, safety and aero kit rules; INDYCAR interprets testing, engine, powertrain and hybrid rules. | R1.1.2.1–2 [P2 (2025)]            |
| 2026 tyre rule for street circuits                               | **Settled.** Two sets of alternates and one of primaries, two laps on each. Nashville, an oval, has the same rule.                                                                                                                   | R15.3.3.2, R15.3.6 [P7]           |
| Push to pass after the May 2026 change                           | **Settled.** Allowed from the alternate start/finish line after the start, restarts included, **except** for a lapped car under a "command blue". Time limits unchanged.                                                             | R14.19.13–17 [P8][P10]            |
| Pit crew size and who may do what                                | **Settled.** Six, plus an aeroscreen attendant with limited duties: seven.                                                                                                                                                           | R7.10.5                           |
| Points                                                           | **Settled.**                                                                                                                                                                                                                         | R12.6                             |
| Indianapolis 500 qualifying                                      | **Settled, with a conflict:** the 2026 event ran a Final 15 round the rulebook doesn't mention. Teach the format as run.                                                                                                             | [P9][P22]; R8.5                   |
| Caution and restart rules                                        | **Settled.**                                                                                                                                                                                                                         | R7.1, R7.7 [P11]                  |
| Engine mileage and season limits; what a team may touch          | **Settled.** Four engines, 10,000 miles. Teams install but don't modify or open.                                                                                                                                                     | R16.1                             |
| Hybrid parts, Suppliers and deployment rules                     | **Parts, Suppliers and use: settled. The per-lap limit is settled for the Indianapolis 500 (275 kJ) and Road America (600 kJ) only; other tracks' limits and the hybrid's mileage limit: unsettled.**                                | R14.23, R16.2 [P26][S27][S9][S31] |
| Which parts teams may develop                                    | **Settled.** A listed set; dampers are the main one.                                                                                                                                                                                 | R14.2.1, R14.10                   |
| When spotters are required                                       | **Settled.** Ovals only: one, or two at the Indianapolis 500; not needed for qualifying.                                                                                                                                             | R5.5                              |
| Does the rulebook use "pit box" for the marked stall?            | **Settled: yes**, for both sides of the wall. The informal use for the stand is **unsettled** (no qualifying source).                                                                                                                | P1 glossary                       |
| Is the rulebook the 2026 edition?                                | **Yes**, dated 9.10.2026.                                                                                                                                                                                                            | [P1]                              |

**Glossary:** no correction needed. The Sanctioning Body entry ("INDYCAR, which writes the IndyCar
Series' rules, and INDYCAR Officiating, which enforces them") matches R1.1.2.1 and P2 (2025) at its level of
detail. "Pit box" appears there only for NASCAR, which the rulebook doesn't contradict.

**Where the findings change the spec**

1. The Overview's Indianapolis 500 section must cover the **Final 15**, and say there was **no bumping** in 2026. "Bump Day" (spec story 60) is a Term about other years.
2. The Manufacturer's engine engineer is **often remote**, except at the Indianapolis 500 (§5).
3. **Timing** has no outside Supplier to write up (§3).
4. **"Only its Manufacturer may open it"** needs "with INDYCAR's approval" (§6).
5. The pit crew has a **seventh** job, the aeroscreen attendant (§5).
6. The **weight jacker** is on ovals only, and **push to pass** on road and street courses only. The cockpit,
   set at the Indianapolis 500, has the first and not the second.
7. **"Pit box"** for the timing stand has no qualifying source (§4).

---

## 10. Open questions and gaps

1. **Simulation Engineer: decided, not open.** The user decided on 2026-12-26 to keep the Role with a title
   sourced only from 2021 and 2023 (§5).
2. **Hybrid limits:** energy per lap at tracks other than Indianapolis and Road America, and hybrid mileage (§9).
3. **"Pit box"** as slang for the timing stand (§4).
4. **Data Engineer** rests on one closed advert [P36] (§5).
5. **Seat positions on the timing stand** aren't documented in any current source.
6. **Converting a car between track types:** the best source is from 2019, when Team Penske had seven or
   eight people change the gearbox, uprights and suspension over a weekend [P51 (2019)]. The fact that parts differ
   by track is current (P1 pp. 65–70, p. 77); the labour is not.
7. **Three cars preparing side by side in the garage:** sourced only in general (R17.4: one garage per entry).
8. **Aeroscreen, sidepod and cockpit dimensions** aren't published (§6).
9. **Gearbox and suspension Lifing** has no public limits.
10. **Team Penske's 2020 "situation rooms"** [P34 (2020)] were mostly for NASCAR; don't use them for IndyCar.
11. **Job adverts** (P31, P36–P39, P41, P43, P44) disappear. P36 already answers "410 Gone" while still
    showing its text. Prefer another source where one exists, or save a copy.
12. **Some sites refuse automated readers**: see "How the sources were read" below.
13. **Pre-2026 technical facts left out of content:** P23's three-charter limit, P27, P28, P29's makers and
    redesign, P30's lean map, P50's description, S21 and S23.
14. **F1, NASCAR and WEC sides** of every comparison still need the source the matching content cites.

---

## Source list

**How the sources were read.** Every source below was read from its own page or PDF on 2026-12-26, with a
plain HTTP request and a browser's user agent. No archived copies were used, and nothing below rests on a
search summary. Some sites answer other readers differently. These were requested a second time on the
same day and the quoted text was found in the page itself:

- **S1, S17, P43 and S9** answered 200 with the full text. A reviewer got 403 from the first three and 429
  from S9, so the sites block or limit some automated readers. Open them in a browser.
- **P36** answered **410 Gone** both times, but the page still contained the whole advert.

P40, S19 and S26 have been removed; their numbers aren't reused.

### Primary

- **P1** "NTT INDYCAR SERIES Rulebook", edition 9.10.2026 (106 pages). INDYCAR. https://epaddock.indycar.com/docs/default-source/rules-regulations-and-policies/indycar-rulebook.pdf
- **P2** "INDYCAR Announces Framework of Independent Officiating". INDYCAR, 2025-12-11. https://www.indycar.com/news/2025/12/12-11-indycar-officiating
- **P3** "INDYCAR Officiating Ready for 2026 Season Opener in St. Petersburg". INDYCAR, 2026-02-23. https://www.indycar.com/news/2026/02/02-23-officiating-update
- **P4** "Scot Elkins Joins INDYCAR Officiating as Managing Director of Officiating". INDYCAR, 2026-04-21. https://indycar.com/news/2026/04/04-21-elkins-officiating
- **P5** "Independent Officiating Board Members Extended for 2027". INDYCAR, 2026-09-30. https://www.indycar.com/news/2026/09/09-30-iob-renewal-2027
- **P6** "What to Know About INDYCAR: From Race Control to Championship Points" (car specifications). INDYCAR, undated, accessed 2026-12-26, describes 2026. https://www.indycar.com/Fan-Info/INDYCAR-101/Additional-Updates
- **P7** "INDYCAR Prepares for Another Historic Championship Season on FOX" (2026 rule updates). INDYCAR, 2026-02-23. https://www.indycar.com/news/2026/02/02-23-competition-update-2026
- **P8** "INDYCAR Expands Push to Pass Opportunities". INDYCAR, 2026-05-05. https://www.indycar.com/news/2026/05/05-05-p2p
- **P9** "Qualifying Procedure Expanded for 110th Indianapolis 500". INDYCAR, 2026-05-11. https://www.indycar.com/news/2026/05/05-11-i500-quals-new-format
- **P10** "INDYCAR Officiating Announces Long Beach Push to Pass Findings". INDYCAR, 2026-05-05. https://www.indycar.com/news/2026/05/05-05-long-beach-review
- **P11** "INDYCAR, INDYCAR Officiating Announce Operating, Process Update Following IMS Road Course Race Review". INDYCAR, 2026-05-12. https://www.indycar.com/news/2026/05/05-12-officaiting-update
- **P12** "Firestone To Introduce ENLITEN Technology in Firehawk Race Tires". INDYCAR, 2026-02-24. https://www.indycar.com/news/2026/02/02-24-firestone-2026-update
- **P13** "INDYCAR To Introduce Updated Shell 100% Renewable Race Fuel in 2027". INDYCAR, 2026-08-21. https://www.indycar.com/news/2026/08/08-21-shell-new-fuel
- **P14** "Chevrolet, Honda Make Historic, Multiyear Commitment to INDYCAR". INDYCAR, 2026-02-12. https://www.indycar.com/news/2026/02/02-12-chevy-honda-renewal
- **P15** "The IR-28: A New Era of INDYCAR for 2028" (see also P19). INDYCAR, undated, accessed 2026-12-26 (2026). https://www.indycar.com/Fan-Info/INDYCAR-101/IR-28
- **P16** "Arrow McLaren's 2026 Fan Guide to the NTT INDYCAR SERIES". McLaren, 2026-02-18. Its 8-minute qualifying group is wrong; the rulebook says 10. https://www.mclaren.com/racing/indycar/2026/fan-guide-to-the-ntt-indycar-series/
- **P17** "Why INDYCAR Is Different: From Street Circuits to High-Speed Ovals". INDYCAR, undated, accessed 2026-12-26. https://www.indycar.com/Fan-Info/INDYCAR-101/What-Makes-INDYCAR-Different
- **P18** "A Beginner's Guide to INDYCAR: Key Terms Every Fan Should Know". INDYCAR, undated, accessed 2026-12-26. https://www.indycar.com/Fan-Info/INDYCAR-101/Glossary
- **P19** "Inside INDYCAR Racing: What Makes the NTT INDYCAR SERIES Race Car Unique?" INDYCAR, undated, accessed 2026-12-26 (after July 2026). https://www.indycar.com/Fan-Info/INDYCAR-101/Cars
- **P20** "The Technology Behind INDYCAR: From Hybrid Power to the Aeroscreen". INDYCAR, undated, accessed 2026-12-26. https://www.indycar.com/Fan-Info/INDYCAR-101/Technology
- **P21** "Nine Past Winners, Five Series Champs Starting '500' Preparation". INDYCAR, 2026-05-11. https://www.indycar.com/news/2026/05/05-11-500-entrylist-ic
- **P22** "The 110th Running of the Indianapolis 500: Track Activity Schedule" (v3). INDYCAR, May 2026. https://www.indycar.com/-/media/Files/2026/NICS/07-500/indycar-weekendschedule-v3-26I500.pdf
- **P23** "INDYCAR Charter System Q&A". INDYCAR, 2024-09-24. https://www.indycar.com/news/2024/09/09-24-charter-qa
- **P24** "110th Running of the Indianapolis 500" entry list. INDYCAR, 2026-05-09. https://www.indycar.com/-/media/Files/2026/NICS/07-500/indycar-entrylist-26I500.pdf
- **P25** "Indianapolis 500 Qualifying Explained: Format, Rules and How It Works". INDYCAR, undated, accessed 2026-12-26 (covers the 2026 format). https://www.indycar.com/Fan-Info/INDYCAR-101/indy-500-qualifying
- **P26** "HI22TT Series: Honda's engine for the 2026 IndyCar Series". Honda Racing, 2026. Its "E85" fuel line is out of date; see P6. https://honda.racing/indy-car-series/machines/hi22tt-series-26
- **P27** "Hybrid Technology Set to Launch This Week at Mid-Ohio". INDYCAR, 2024-07-01. https://indycar.com/news/2024/07/07-01-hybrid-intro
- **P28** "INDYCAR Hybrid Collaborators Named 2025 Schwitzer Award Winner". INDYCAR, 2025-05-16. https://www.indycar.com/news/2025/05/05-16-hybrid-schwitzer
- **P29** "Improved, Lighter Aeroscreen To Debut at Long Beach". INDYCAR, 2024-04-16. https://indycar.com/news/2024/04/04-16-new-aeroscreen
- **P30** "Many Functions of Steering Wheels Keep Drivers in Control". INDYCAR, 2024-07-29. https://www.indycar.com/news/2024/07/07-29-steering-wheels
- **P31** "Race Engineer - IndyCar - Mooresville" (Team Penske advert, expired). Motorsportjobs, 2025-11-19. https://www.motorsportjobs.com/en/job/race-engineer-indycar-0
- **P32** "The McLaren Racing Center: An In-Depth Tour". McLaren, 2026-02-12. https://www.mclaren.com/racing/indycar/2026/tour-mclaren-racing-center/
- **P33** "Grand Prix of Monterey: Pit Assignments". INDYCAR, September 2026. https://www.indycar.com/-/media/Files/2026/NICS/18-LAG/indycar-pitassignments-LAG26.pdf
- **P34** "IT Department Helps Team Penske At The Track". Team Penske, 2020-07-20 (background only). https://www.teampenske.com/news/index.cfm/a/706/54267/IT_Department_Helps_Team_Penske_At_The_Track
- **P35** "ECR Boosts Leadership, Engineering Teams Before 2026 Season". INDYCAR, 2026-01-21. https://www.indycar.com/news/2026/01/01-21-ecr-updates
- **P36** "Data and Systems Engineer - IndyCar" (Team Penske advert, closed). RacerJobs, 2026-10-28. https://www.racerjobs.com/jobs/633771436-data-and-systems-engineer-indycar-at-team-penske
- **P37** "INDYCAR Rear End Mechanic / Performance Development" (advert). Chip Ganassi Racing, undated, accessed 2026-12-26, live in December 2026. https://chipganassiracing.com/about/jobs/indycar-rear-end-mechanic
- **P38** "Performance Engineer - IndyCar - Mooresville" (Team Penske advert, expired). Motorsportjobs, published 2026-10-30. https://www.motorsportjobs.com/en/job/performance-engineer-indycar
- **P39** "INDYCAR Race Engineer" (advert). Juncos Hollinger Racing, 2025-10-09. https://www.juncoshollinger.com/job-postings/mechanic-jhr2026-001-cxh75-ze6my
- **P41** "INDYCAR Damper Technician" (advert). Juncos Hollinger Racing, 2025-09-30. https://www.juncoshollinger.com/job-postings/mechanic-jhr2026-001-cxh75-5mtkp
- **P42** "ECR Makes Major Investment in In-House Simulator Technology". INDYCAR, 2026-11-03. https://www.indycar.com/news/2026/11/11-03-ecr-simulator
- **P43** "Simulation Engineer - Indianapolis" (Arrow McLaren advert, expired). Motorsportjobs, 2023-03-27. https://www.motorsportjobs.com/fr/job/simulation-engineer-2
- **P44** "IndyCar Trackside Engineer" (General Motors advert, removed 2026-07-15). Built In. https://builtin.com/job/indycar-trackside-engineer/9657142
- **P45** "Pedal to the Metal: Strategy Shifts in Close New Era for '500'". INDYCAR, 2026-05-23. https://www.indycar.com/news/2026/05/05-23-500-late-strategy
- **P46** "Driver-By-Driver Look at 110th Indianapolis 500". INDYCAR, 2026-05-25. https://www.indycar.com/news/2026/05/05-25-driver-finishes
- **P47** "Chip Ganassi Racing × OpenAI" (read in Swedish). OpenAI, undated, accessed 2026-12-26. https://openai.com/sv-SE/index/chip-ganassi-racing/
- **P48** "Not a Game: New Honda Simulator Helps Drivers Prepare". INDYCAR, 2025-01-24. https://www.indycar.com/news/2025/01/01-24-honda-simulator
- **P49** "Engineering the Margins of Victory" (anti-roll bar lever). McLaren, 2026-07-21. https://www.mclaren.com/racing/indycar/2026/engineering-the-margins-of-victory/
- **P50** "INDYCAR Q&A: Shaker Rig 101". INDYCAR, 2016-01-08 (background only). https://www.indycar.com/News/2016/01/01-08-Shaker-Rig-101-by-Pruett
- **P51** "Transition from road course to oval keeps many busy at Indy". INDYCAR, 2019-05-14 (background only). https://www.indycar.com/news/2019/05/05-14-indy-track-transition-road-course-to-oval

- **P52** "Barry Wanser Weaves Even More Magic With Tight-Knit Palou Team". INDYCAR, 2026-09-11. https://www.indycar.com/news/2026/09/09-11-wanser-feature
- **P53** "Good Ranchers 250 at Phoenix Raceway: Weekend Schedule". INDYCAR, March 2026. https://www.indycar.com/-/media/Files/2026/NICS/02-PHX/indycar-weekendschedule-PHX26.pdf
- **P54** "Bommarito Automotive Group 500: Weekend Schedule" (v2). INDYCAR, June 2026. https://www.indycar.com/-/media/Files/2026/NICS/09-STL/indycar-weekendschedule-v2-STL26.pdf
- **P55** "Borchetta Bourbon Music City Grand Prix: Weekend Schedule" (v4). INDYCAR, 2026-07-19. https://www.indycar.com/-/media/Files/2026/NICS/12-NSH/indycar-weekendschedule-v4-NSH26.pdf

- **P56** "College Experience Program handbook" (2026). Indianapolis Motor Speedway. Added for #72. https://www.indianapolismotorspeedway.com/-/media/IMS/pdf/2026/seasonal/collegehandbook.pdf

### Secondary

- **S1** "IndyCar sponsorship gives fabrication industry exposure on a grand scale" (Rahal Letterman Lanigan Racing). The Fabricator, 2024-07-14. https://www.thefabricator.com/thefabricator/article/shopmanagement/indycar-sponsorship-gives-fabrication-industry-exposure-on-a-grand-scale
- **S2** "Firestone Fast Six Format Updated for Remaining Street Events". FOX Sports, 2026-04-13. https://www.foxsports.com/articles/motor/firestone-fast-six-format-updated-for-remaining-street-events
- **S3** Marshall Pruett, "IndyCar finalizes rule restricting non-charter entries to Indy 500 only after 2026". RACER, 2026-04-28. https://racer.com/2026/04/28/indycar-finalize-rule-limiting-non-charter-entries-to-indy-500-only-after-2026
- **S4** Marshall Pruett, "IndyCar raises licensing standards…". RACER, 2026-09-03. https://racer.com/2026/09/03/indycar-raises-licensing-standards-narrowing-opportunities-for-drivers-to-secure-rides-on-budget-alone
- **S5** David Malsher-Lopez, "Perfecting an IndyCar pit stop the RLL way". RACER, 2026-05-23. https://racer.com/2026/05/23/perfecting-an-indycar-pit-stop-the-rll-way
- **S6** "Paddock Buzz: Hybrid Deployment Strategy Evolving at Indy". FOX Sports, 2026-05-15. https://www.foxsports.com/articles/motor/paddock-buzz-hybrid-deployment-strategy-evolving-at-indy
- **S7** Stephen Kilbey, "Take a rare look inside GM's Charlotte Technical Center". RACER, 2026-12-08. https://racer.com/2026/12/07/take-a-rare-look-inside-gm-s-motorsports-technical-center
- **S8** "An inside look at the control center behind Honda's IndyCar racing effort". Los Angeles Times via Yahoo Sports, 2025-05-25. https://ca.sports.yahoo.com/news/inside-look-control-center-behind-100000217.html
- **S9** Marshall Pruett, "IndyCar hybrid failures spark supply scarcity". RACER, 2026-06-05. https://racer.com/2026/06/05/indycar-hybrid-failures-spark-supply-scarcity
- **S10** "Inside Arrow McLaren's new secret weapon in IndyCar". Motorsport Week, 2024-08-15. https://www.motorsportweek.com/2024/08/15/inside-arrow-mclarens-new-secret-weapon-in-indycar/
- **S11** Marshall Pruett, "Penske completes engineering and strategist line-ups". RACER, 2026-01-29. https://racer.com/2026/01/29/penske-completes-engineering-and-strategist-line-ups
- **S12** "The Indy 500 winner stepping into a lead role in 2024" (Angela Ashmore). The Race, 2024-02-18. https://www.the-race.com/indycar/indycar-lead-engineer-interview-angela-ashmore-marcus-armstrong-ganassi/
- **S13** "Knox County man works as spotter for Indy 500 champ's racing team". Ashland Source, 2026-06-14. https://www.ashlandsource.com/2026/06/14/knox-county-man-works-as-spotter-for-indy-500-champs-racing-team/
- **S14** Marshall Pruett, "The changes you need to know about going into the new IndyCar season". RACER, 2026-02-23. https://racer.com/2026/02/23/the-changes-you-need-to-know-about-going-into-the-new-indycar-season
- **S15** "Arrow McLaren Max Neyron discusses Strategy Control trailer". The Manual, 2024-10-11. https://www.themanual.com/?p=1359042
- **S16** Marshall Pruett, "How JHR and VeeKay turned pit stops from a weakness into a weapon". RACER, 2026-04-21. https://racer.com/2026/04/21/how-jhr-and-veekay-turned-pitstops-from-a-weakness-into-a-weapon
- **S17** Tim Chartier, "IndyCar Math" (interview with Danielle Shepherd, simulation engineer). Mathematical Association of America, 2021-05-27. https://maa.org/math-values/indycar-math/
- **S18** Marshall Pruett, "IndyCar will limit teams' trackside support staff". RACER, 2020-04-29 (background only). https://racer.com/2020/04/29/indycar-will-limit-teams-trackside-support-staff/
- **S20** David Malsher-Lopez, "Rosenqvist storms through last-lap shootout to claim Indianapolis 500 glory". RACER, 2026-05-24. https://racer.com/2026/05/24/rosenqvist-storms-through-last-lap-shootout-to-claim-indy-500-glory
- **S21** Stan Sandoval, "Tech download: IndyCar fuel saving strategies". RACER, 2022-12-08 (background only). https://racer.com/2022/12/08/tech-download-indycar-fuel-saving-strategies/
- **S22** "Paddock Buzz: Alex Palou Salvages Fifth After Pit Call Goes Wrong". FOX Sports, 2026-05-09. https://www.foxsports.com/articles/motor/paddock-buzz-alex-palou-salvages-fifth-after-pit-call-goes-wrong
- **S23** Stan Sandoval, "IndyCar tech download: Decoding the data". RACER, 2023-03-02 (background only). https://racer.com/2023/03/02/indycar-tech-download-decoding-the-data/
- **S24** "Alex Palou and Chip Ganassi Racing Are Only Getting Started With OpenAI". Sports Illustrated, 2026-10-07. https://www.si.com/onsi/f1/alex-palou-and-chip-ganassi-racing-are-only-getting-started-with-openai
- **S25** "ECR becomes first IndyCar team to buy driver-in-the-loop simulator". RACER, 2026-11-03. https://racer.com/2026/11/03/ecr-becomes-first-indycar-team-to-buy-driver-in-the-loop-simulator
- **S27** Marshall Pruett, "Manufacturers and teams look to take the next step in Year 2 of hybrid engines at Indy". RACER, 2026-05-15. https://racer.com/2026/05/15/manufacturers-and-teams-look-to-take-the-next-step-in-year-2-of-hybrid-engines-at-indy
- **S28** "IndyCar racing returns to Phoenix Raceway for 1st time since 2018". Cronkite News, 2026-03-06. https://cronkitenews.azpbs.org/2026/03/06/indycar-phoenix-raceway-return-2018/
- **S29** "Chevy gets its IndyCar reliability issues under control". RACER, 2026-05-31. https://racer.com/2026/05/31/chevy-gets-its-indycar-reliability-issues-under-control
- **S30** "Indianapolis 500 Qualifying Weekend Explained: How Will the Grid Be Set in 2026?" Sports Illustrated, 2026-05-14. https://www.si.com/onsi/f1/indianapolis-500-qualifying-weekend-explained-how-will-the-grid-be-set-in-2026
- **S31** "IndyCar to reduce hybrid power limits for remainder of season". Motorsport Week, 2026-06-18. Added for #73. https://www.motorsportweek.com/2026/06/18/indycar-to-reduce-hybrid-power-limits-for-remainder-of-season/
