---
title: Lifing
subject: lifing
locations: [garage, race-shop]
sections:
  - title: What lifing means in the NASCAR Cup Series
    body: |
      **Lifing** is deciding how much use a part can safely take, tracking
      how much it has had, and replacing it before it runs out. The idea is
      the same in every series. What changes in the NASCAR Cup Series is who
      sets the limits.

      A Formula 1 team designs and makes most of its own car, so most of its
      lifing is its own: the F1 Lifing Deep Dive follows a team counting the
      use of thousands of parts it made itself. A NASCAR Cup Series team
      designs very little of its car. Most of it is made of single-source
      parts, its engines come from an engine builder, and its tyres come from
      the series' one tyre supplier. So much of a Cup team's lifing is set by
      NASCAR's rules rather than by the team:

      - **Engines** must be sealed for a set number of races.
      - **Single-source parts** may not be modified.
      - **Tyres** are handed out as a fixed number of sets for each weekend.
      - **Pit guns** must come from the one approved maker.
      - **Damage** in a race may be repaired only within strict limits.

      The garage is where these limits meet the car on a race weekend, and
      the race shop is where the cars are built from the parts. The public
      sources this app uses don't describe how a Cup team logs the use of its
      own parts, so this Deep Dive covers the limits NASCAR sets.

  - title: Sealed engines
    body: |
      A Cup team doesn't build or rebuild its engines. Each comes from an
      engine builder that supplies the teams of one manufacturer, and the
      Engine Tuner looks after it at the track (the garage Location explains
      who does what).

      What NASCAR limits is how often a team runs a **sealed engine**: one
      NASCAR has sealed so it can't be opened and changed between uses. Every
      full-time team must run sealed engines in a set number of points
      races, and seal credits can carry over to the next season. The
      engine block's Lifing in the Car Explorer gives the 2026 numbers and
      the changes for 2027. Teams and engine builders have to plan which
      engine runs at which race to meet the requirement.

      Breaking the rules is punished with points and fines, not grid places.
      NASCAR groups its penalties into three levels, from L1, the lightest,
      to L3, the most serious. Each level can cost the team points, suspend
      team members and bring a fine, and a car found breaking the rules at
      the track during or after a race is disqualified from it. In NASCAR's
      2026 examples, failing to meet the engine seal or engine inspection
      requirements is an L2 penalty (75 to 120 points and a fine of $100,000
      to $250,000). Engine violations such as the wrong size or
      compression ratio, or changed internal parts, are L3, the heaviest level.

      _Where it differs from Formula 1:_ an F1 driver may use only a few of
      each power unit element in a season, and each one over the limit costs
      grid places at the next race. In the NASCAR Cup Series the rule counts
      the races run on sealed engines instead, and failing a seal costs
      points and money.
    components:
      - engine/block

  - title: Single-source parts
    body: |
      A **single-source part** is one every team buys from the same supplier,
      meant to be identical on every car. Because the parts are meant to be
      the same, NASCAR treats changing them seriously. In its 2026 penalty
      examples:

      - a part the team sources itself that doesn't meet the rules can be an
        L1 penalty;
      - modifying a single-source part can be an L2 penalty;
      - counterfeiting a single-source part can be an L3 penalty, the
        heaviest level, as can modifying the tyres or the fuel.

      So a Cup team can't rework a tired or imperfect supplied part to make
      it better. What it can do is measure each part it receives and choose
      which ones to fit, which is what the race shop does (see the race shop
      Location).

      **2027 rules only.** NASCAR's published 2027 rules go further. They
      allow quantity limits on single-source parts, forbid buying extra
      parts to test and sort them for performance, and say that some sealed
      parts may be serviced or taken apart only by their supplier. The 2026
      text of these rules is not public, so the app doesn't say whether they
      already applied in 2026.

      _Where it differs from Formula 1:_ an F1 team designs and makes most of
      its parts, so it decides how far each can run and can repair its
      own parts. For most of a Cup car, the part's design and
      what may be done to it belong to the supplier and NASCAR.
    components:
      - body/panels

  - title: Tyres for the weekend
    body: |
      Tyres are lifed by the weekend, not by distance. Each team gets a fixed
      number of sets for the event, with a set for qualifying that carries
      over to the race; the Series Overview's Tyres section and the tyres'
      Lifing in the Car Explorer explain the allocation. When to use the
      fresh sets is part of race strategy.

      The number of sets changes from track to track. In 2026, teams had 10
      sets for the spring race at Kansas, with a familiar tyre, but more at rougher, more abrasive Darlington (the
      Overview's example). Modifying a tyre can be an L3 penalty, the
      heaviest level.

      _Where it differs from Formula 1:_ an F1 driver's allocation is set by
      the weekend format and split between the compounds the FIA names (see
      the tyres on the F1 Reference Car). In the NASCAR Cup Series there is
      one tyre combination for each event, with different tyres on the left
      and right sides, and the number of sets is chosen for the track.
    components:
      - wheels-and-tyres/tyres

  - title: Pit guns
    body: |
      Lifing reaches beyond the car to the equipment the pit crew uses.
      Each wheel is held on by a single lug nut, which the tyre changers spin
      off and on with a **pit gun**. In 2026, only pit guns from NASCAR's
      approved pit gun maker may be used, unless NASCAR approves otherwise,
      so no team can bring a faster gun of its own.

      If a gun stops working during a stop, the crew must carry it back over
      the wall to the equipment side before a replacement gun may be used to
      finish the stop. The Series Overview's Pit stops section covers the
      other pit gun rules, and the penalties if a wheel isn't fastened
      properly and comes off.

      _Where it differs from Formula 1:_ the F1 Lifing Deep Dive stays on
      the car itself. In the NASCAR Cup Series the rules also control the
      tool that fastens the wheels, so every crew works with the same pit
      guns from the same maker.
    components:
      - wheels-and-tyres/lug-nut

  - title: Damage and the Damaged Vehicle Policy
    body: |
      The Next Gen car's composite body panels are meant to take the bumping
      of Cup racing with less damage (see the body panels in the Car
      Explorer). When a car is damaged in an accident during a race, NASCAR
      decides whether it comes under the **Damaged Vehicle Policy**, which
      limits how it may be repaired. The Series Overview's Pit stops section
      gives the time limit on pit road and the minimum speed the car must
      then reach.

      The policy also limits what may go on the car. Under its 2026 text:

      - Repairs happen only in the team's own pit box or in the garage
        repair area, and major mechanical repairs only behind the pit wall
        or in the garage, unless NASCAR approves otherwise.
      - Only original body parts, and only original underwing parts, may be
        taken off or put back in their original place, held with fasteners
        or tape. A crew can't fit new body panels to a damaged car.
      - All the body parts NASCAR lists as safety parts must still be in
        place, and the crew chief and driver decide whether the repaired car
        is safe to go back out.
      - NASCAR may let a repaired car race on with damaged or missing panels.

      _Where it differs from Formula 1:_ the F1 Lifing Deep Dive describes a
      damaged part being recorded, set aside and replaced from the spares. A
      NASCAR Cup Series car damaged in a race gets no new body panels: its
      crew has to make do with the parts already on it.
    components:
      - body/panels
      - underwing/undertray
sources:
  - title: "NASCAR to roll out horsepower increase, sporting rules updates for 2027"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/11/20/nascar-to-roll-out-horsepower-increase-sporting-rules-updates-for-2027/
  - title: "NASCAR Penalty Violation Examples (Rule 10.5.2, updated 23 January 2026)"
    publisher: Jayski (NASCAR Digital Media)
    url: https://www.jayski.com/nascar-cup-series/penalty-violation-examples/
  - title: "2027 NASCAR Rules: 14.1 Overall Assembled Vehicle Rules"
    publisher: Jayski (NASCAR Digital Media)
    url: https://www.jayski.com/2027-overall-assembled-vehicle-rules/
  - title: "Hendrick Motorsports unveils Hexagon Metrology Lab"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2025/02/08/hendrick-motorsports-unveils-hexagon-metrology-lab/
  - title: "Goodyear tire notes: Anticipation rises for new package, increased horsepower at Darlington"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/03/17/cup-series-2026-goodyear-tires-rules-darlington-preview/
  - title: "Familiar Goodyear tire setup returns for Cup, O’Reilly doubleheader at Kansas"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/04/14/cup-series-2026-kansas-speedway-spring-goodyear-tire-preview/
  - title: "NASCAR Rules Rev. Jan. 2026: National Series Pit Road Penalties"
    publisher: NASCAR (via Jayski)
    url: https://www.jayski.com/wp-content/uploads/sites/31/2026/1/16/pit-road-penalties.pdf
  - title: "NASCAR Damaged Vehicle Policy – Rule 8.8.9"
    publisher: Jayski (NASCAR Digital Media)
    url: https://www.jayski.com/nascar-corporate-and-rules-news/damaged-vehicle-policy/
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
  - title: "Spare no details: The Parts and Lifing Co-ordinator keeping our cars on track"
    publisher: Aston Martin Aramco Formula One Team
    url: https://www.astonmartinf1.com/en-GB/news/feature/spare-no-details-the-parts-and-lifing-co-ordinator-keeping-our-cars-on-track
verified: false
---

Lifing in the NASCAR Cup Series is mostly set by the rules rather than by the
team. This Deep Dive starts in the garage and the race shop and follows those
limits: sealed engines, single-source parts, tyres rationed by the weekend,
the approved pit guns, and what a crew may do to a car damaged in a race.
