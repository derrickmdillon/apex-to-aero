---
title: Lifing
subject: lifing
locations: [garage, race-shop]
sections:
  - title: What lifing means in IndyCar
    body: |
      **Lifing** is deciding how much use a part can safely take, tracking
      how much it has had, and replacing it before it runs out. The idea is
      the same in every series. What changes is who sets the limits.

      An IndyCar is a **spec car**, built from the same standard parts for
      every team, and its engine is leased. So many of the limits come from
      someone else: INDYCAR, the engine Manufacturer, or the Supplier that
      made the part. They don't all count the same thing:

      - **Miles**, for the engine and the hybrid unit.
      - **Years**, for the wheels, the wheel restraints and the seat belts.
      - **Thickness**, for the brake discs and pads.
      - **Services**, for the refuelling coupling.
      - **Sets**, for the tyres.

      For a developer, that is five kinds of counter. Each part needs a
      serial number or a date, a record of its use and a limit to check it
      against. The Car Explorer gives most of the limits, under Lifing on
      each part. The seat belts aren't on the Reference Car, so theirs are
      here. This Deep Dive is about what a team has to do to keep within
      them.

  - title: The leased engine, mile by mile
    body: |
      The engine's Lifing in the Car Explorer gives the season's allowance:
      how many engines a full-season car has, and how many miles they must
      cover. Keeping count of those miles takes care.

      INDYCAR doesn't rely on the car to say how far it has gone. It
      multiplies the official lap count by the official length of the track.
      The parade and pace laps before a race count too, and so do the first
      lap out of the pits in each session and the laps that build up speed
      before an oval qualifying run. The total is rounded to the nearest
      mile.

      A test may have no official timing. Then the engine Manufacturer must
      report the miles within 48 hours, and they may be worked out from the
      engine control unit instead.

      The Manufacturer also plans which engines are used when. Before each
      race it gives INDYCAR a plan and a pool of engines, by noon on the day
      before the cars first run. For the Indianapolis 500 the pool may be
      settled later, up to 24 hours after qualifying ends. "Engine
      Manufacturers" in the Ecosystem explains how each car gets one from
      the pool.

      _Where Formula 1 differs:_ a Formula 1 driver has a set number of each
      part of the power unit for the season (see the F1 lifing Deep Dive).
      An IndyCar's limit is counted in whole engines, and in miles.
    components:
      - engine/block
      - electronics/ecu
      - electronics/transponder

  - title: When to change an engine
    body: |
      Swapping one engine for another is an **engine change-out**. An engine
      that reaches the mileage its Manufacturer has set may be changed out.
      It doesn't have to be. The team can choose its moment, but the change
      is final: INDYCAR's seals come off, and the engine can't go back in a
      car.

      Changing one early is another matter. It needs approval, and without
      it the car drops places on the grid (the engine's Lifing says how
      many). If the change was the team's own choice, it costs more: the
      miles left on the old engine are lost, and so are some **entrant
      points** and Driver points.

      A damaged engine isn't always finished. INDYCAR can approve a
      **repair** without a penalty, and the car runs on another engine in
      the meantime. The first one stays assigned to the car, and must come
      back to finish its life before any more are. The Manufacturer has
      three weeks to get it ready, or less if the season ends sooner.

      The Indianapolis 500 has rules of its own, which the engine's Lifing
      sets out. A team that fits a fresh engine for the race then has two
      engines to use up. It may choose which to run next, but that one must
      stay in the car until it reaches its mileage, unless it needs a
      repair.
    components:
      - engine/block
      - engine/turbochargers

  - title: The hybrid unit, and a shortage in 2026
    body: |
      The hybrid unit is lifed much like the engine. It is sealed, its miles
      are reported, and INDYCAR must approve every change in writing. The
      motor generator's Lifing gives the rules, and the penalty for a change
      that the team chooses to make. After a crash it goes back to its
      Supplier, to be inspected.

      In 2026 several units failed in the first part of the season, and by
      June few spares were left. The maker of the energy store recommended
      making the units' work easier, and INDYCAR agreed. At Road America
      that month it lowered the energy each car could use in a lap to 16 per
      cent less than the year before, and said it would then decide what to
      do at later races.

      INDYCAR said the aim was to reduce the heat in the energy store and
      the ageing of its cells, so that the units would be more robust and
      the supply steadier.
    components:
      - hybrid-system/motor-generator
      - hybrid-system/energy-store
      - hybrid-system/bellhousing

  - title: Wheels, seat belts and couplings
    body: |
      Some parts have a use-by date, however far the car has run. In the
      garage, that makes them a matter of labels and records:

      - **Wheels** each have a serial number that must be sent to INDYCAR,
        and stay readable with the wheel on the car. Their life is counted
        from the day they go into service. A wheel kept only for the
        Indianapolis 500 uses up its life more slowly than the calendar.
      - **Wheel restraints** go out of date by the year they were made, and
        their colour shows which year that was.
      - **Seat belts** are stamped with a date by their maker. They last
        five years or two, depending on which of two safety standards they
        are made to. A crash can end their life early: after a heavy enough
        impact INDYCAR takes them and doesn't give them back.
      - **The refuelling coupling** isn't thrown away. It goes back to its
        maker for service, and so does the half on the hose.

      Wheels are also checked for hidden damage, at an inspection station
      INDYCAR has approved. The Lifing of the wheels, the restraints and the
      filler gives the other limits and dates.
    components:
      - wheels-and-tyres/wheels
      - wheels-and-tyres/wheel-restraints
      - fuel-system/filler

  - title: Brakes and tyres
    body: |
      **Brake discs and pads** are lifed by measuring them. INDYCAR sets a
      thickness for each, and a part worn thinner than that may not be used.

      The Indianapolis 500 adds a different check. Before qualifying and
      again before the race, INDYCAR measures each disc and its pads
      together. The stack must be neither too thick nor too thin.

      **Tyres** are counted in sets, and a set can carry conditions with it.
      At road and street races a team must hand back one set of alternates
      after the first practice. INDYCAR has it stamped and returned, and it
      may then be used only in the final practice or warm-up. A team's own
      tests have a separate allowance, of four sets a day.

      A set that hasn't been run at all is a set of **sticker tyres**. On a
      road course the rules make each car race on one such set of
      alternates.

      When to use the sets that are left is a question for the Strategist.
      The strategy Deep Dive takes it up.
    components:
      - brakes/discs
      - brakes/pads
      - wheels-and-tyres/tyres

  - title: The team's own records
    body: |
      Beyond the published limits, the team keeps its own. At one real team
      a **Mechanic** must keep precise records of set-up changes, which
      parts have been used, and when each is due for service. After every
      race and test the car is taken apart, inspected, serviced and cleaned,
      and a full stock of finished spares has to be ready before the next
      one.

      No public source this app has found gives a limit for the gearbox or
      the suspension, or says how a team sets one for itself. So the Car
      Explorer shows no Lifing for those parts. That doesn't mean that
      nobody is counting.
    components:
      - gearbox/gears
      - rear-suspension/wishbones
sources:
  - title: "NTT INDYCAR SERIES Rulebook (edition of 10 September 2026)"
    publisher: INDYCAR
    url: https://epaddock.indycar.com/docs/default-source/rules-regulations-and-policies/indycar-rulebook.pdf
  - title: "IndyCar to reduce hybrid power limits for remainder of season"
    publisher: Motorsport Week
    url: https://www.motorsportweek.com/2026/06/18/indycar-to-reduce-hybrid-power-limits-for-remainder-of-season/
  - title: "INDYCAR Rear End Mechanic / Performance Development"
    publisher: Chip Ganassi Racing
    url: https://chipganassiracing.com/about/jobs/indycar-rear-end-mechanic
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
verified: false
---

An IndyCar team leases its engine and buys most of its car, so many of the
limits on its parts are set by someone else. This Deep Dive starts in the
garage and the race shop. It follows an engine's miles from the lap count to
the grid penalty, a shortage of hybrid units in 2026, and the parts that are
counted in years, millimetres and sets.
