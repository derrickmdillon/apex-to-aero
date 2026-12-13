---
title: Strategy
subject: strategy
locations: [pit-wall, engineering-office]
sections:
  - title: What sets the length of a stint
    body: |
      A race of six or twenty-four hours is a chain of stints, and the first
      thing a strategist plans is how long each one can be. In WEC the
      answer is mostly energy, not fuel.

      Each car may use only so much energy in a stint, a figure the
      Balance of Performance sets (see the Overview). For a Hypercar the
      energy is counted from the sensors on its driveshafts, in a **virtual
      energy tank** that starts full at pit exit and runs down until the car
      enters the pit lane again. If the tank drops below zero, the car takes
      a penalty, and the deficit is taken back at its next stop.

      The stop refills the tank. Once the refuelling hose is connected, and
      after an extra docking time set in the Balance of Performance, the
      tank refills at a fixed rate: a full stint's energy in 40 seconds (see
      the Overview's pit stops). So the time on the hose is set by how much
      energy the car will need for its next stint. A car that only needs to
      reach the finish can take less and leave sooner. LMGT3 cars have an
      energy limit per stint too, also counted from the driveshafts.

      Stints are about an hour long. When it tested its 2026 Hypercar tyres,
      the tyre supplier ran long runs of 15 laps on the same tyres as slices
      of an hour-long race stint, and before the 2026 season the early word
      was that LMGT3 stints would also be around an hour.

      A stint plan isn't fixed. At Lone Star Le Mans in 2026 several
      Hypercars ran an offset strategy, stopping out of step with the
      leaders. The eventual winner made its first stop after only 50
      minutes and came out in the lead.

      _Where Formula 1 differs:_ a Formula 1 car may not take on fuel once
      the race has started, so it starts with all the fuel it needs and its
      stops are for tyres only.
    components:
      - gearbox/driveshafts
      - fuel-system/refuelling-coupling
      - lmgt3-engine/engine-block

  - title: Fuel only, or tyres too
    body: |
      Every stop starts with refuelling, and nobody may use a tool while the
      fuel goes in (see the Overview's pit stops). Only then can the crew
      change the tyres, with no more than two wheel guns. So fresh tyres
      always cost extra time in the pits, on top of the refuelling, and each
      stop is a choice: fuel only and leave, or fuel and tyres.

      In 2026 the tyre supplier for LMGT3 put a tyre change at about twelve
      seconds. Its head of sportscar racing expected some teams to skip tyre
      changes to save that time, as long as the tyres kept their pace.

      Fuel only can win a race. At the 6 Hours of Fuji in 2026, the winning
      Hypercar took fuel only at its final stop to gain track position, then
      held off a faster car on fresher tyres to the finish. One of its
      drivers said that on average pace it had been only the fifth-fastest
      car in the race.
    components:
      - fuel-system/refuelling-coupling
      - wheels-and-tyres/wheel-nuts
      - lmgt3-wheels-and-tyres/wheel-nuts

  - title: Tyres and double stints
    body: |
      Each car gets a set number of dry tyres for each event, counted one
      tyre at a time. The tyres' Lifing in the Car Explorer gives the
      figures. For a Hypercar it is not enough for new tyres at every stop. Running a
      set for two stints, a **double stint**, is part of the plan.

      The tyres are built for it. The Hypercar tyre supplier developed its
      2026 range for longer life, less wear and faster warm-up, and said it
      could run three or four stints, with two stints on a set the target
      for a 6-hour race.

      LMGT3 changed for 2026. Its allowance of dry tyres went up, enough for a
      new set at every stop. Some teams
      worried this would take the strategy out of the Class, but the
      LMGT3 tyre supplier said its tyre was still designed to last a double
      stint of about two hours, and expected strategies to split: some teams
      changing tyres often, as if in a sprint race, and others saving time by
      double or even triple stinting, especially at tracks that are easy on
      tyres.

      Two more rules shape the call:

      - **No warming**: tyre blankets and heated wheels are banned, so a new
        set goes on cold and is slow until it warms up. Faster warm-up was
        one of the targets for the 2026 Hypercar tyre.
      - **Wet tyres are unlimited** once the track has been declared wet, so
        rain frees up the allocation of dry tyres.

      _Where Formula 1 differs:_ a Formula 1 driver must use two different
      dry compounds in a dry race, and warms the tyres in blankets before
      they go on. A WEC car has no compound rule and may not warm its tyres.
    components:
      - wheels-and-tyres/tyres
      - lmgt3-wheels-and-tyres/tyres

  - title: Driver stints
    body: |
      The third stint plan is the drivers'. A driver's time is counted stint
      by stint, from pit exit to pit entry, and every driver named for the car
      must drive. The rules on drive time are in the Overview's driver
      line-ups, and each one shapes the plan:

      - A driver must drive for at least 45 minutes in all, or 60 at Le Mans,
        to score points. A team that wants all three drivers to score gives
        each of them that much time.
      - In LMGT3 each Bronze driver, and at least one Silver, has a minimum
        drive time, and missing it brings a penalty, up to disqualification.
        So the LMGT3 crew plans when its Bronze drivers drive, and fits the
        faster drivers' stints around them.
      - At Le Mans no driver may drive for more than 4 hours in any 6 hours,
        and LMGT3 Bronze and Silver drivers also have a maximum over the
        whole race. The Hypercar crew has no Class minimum drive
        times beyond the 45 minutes (60 at Le Mans) each driver needs to
        score, only that limit.

      The Stewards may change the minimum and maximum drive times during an
      event if the circumstances call for it.

      Hypercar crews have more freedom. With no Bronze driver and no Class
      minimum drive times, once each driver has the time they need to score,
      the rest of the stints can go to whichever driver is fastest or
      freshest.

  - title: Full Course Yellow and Slow Zones
    body: |
      When something on track needs clearing, Race Control can slow the race
      down in several ways. The first two keep the gaps between the cars.

      A **Full Course Yellow** (FCY) is for short jobs, about a lap long. A
      message on the monitors warns "PREPARE FOR FCY", and then every car
      slows to 80 km/h, in single file, keeping its distance to the cars in
      front and behind. Nobody may overtake. Because the gaps stay the same,
      an FCY gives no one a free gain on track.

      The pits, though, are closed. The pit entry closes as soon as the FCY
      is announced, and a car may only come in for one of two reasons:

      - **An emergency stop**: 8 seconds of refuelling, plus the car's
        docking time, and new tyres if one is damaged. Eight seconds is a
        fifth of the 40 seconds a full stint's energy takes, so the car must
        come back in as soon as the pit entry opens. Each car gets one
        emergency stop per FCY.
      - **A longer stop**, but only if the car loses at least a lap.

      Breaking these rules costs a three-minute stop and go penalty. So an FCY
      is bad news for a car near the end of its stint: it is stuck on track
      at low speed, or comes in for a short emergency stop and has to stop
      again soon after.

      A **Slow Zone** is used only at the 24 Hours of Le Mans, where the lap
      is long. Instead of slowing the whole track, Race Control slows only
      the part that needs it. The circuit is divided into zones between
      marshal posts. The post before a slow zone shows "NEXT SLOW", and the
      driver brakes gradually to reach 80 km/h by the start of the zone; in
      the zone itself the limit is 80 km/h and no one may overtake. A message
      in the cockpit's display warns the driver too. Elsewhere on the lap the
      cars race on, so a car that is in a slow zone loses time to the cars
      that aren't. Race Control may follow a slow zone with an FCY or a
      Safety Car, or use one before it.

  - title: The Safety Car
    body: |
      For longer jobs, Race Control sends out the **Safety Car**. WEC races
      have one, and the 24 Hours of Le Mans three, each starting from its own
      point around the lap. The cars line up behind it no more than
      five car lengths apart, so the gaps between them close up.

      The pits are closed at first. For the first three laps behind the
      Safety Car, or two if an FCY of a lap or more came first, the pit entry
      stays closed except for the same emergency stop as under an FCY. After
      that a car may stop for fuel, tyres or repairs without any limit, and
      because the field is going slowly and bunched up, a stop costs far
      fewer places than one under green.

      With three Safety Cars at Le Mans, the field is split into three
      queues, each behind its own Safety Car, and only the cars in the same
      queue close up on each other.

      Before the Safety Car, Race Control may use a **Virtual Safety Car**
      (VSC) for about two laps. The cars slow to 80 km/h and keep their
      gaps, as under an FCY, but the pit lane stays open. A VSC is always
      followed by the Safety Car, and its pit entry then closes for three
      laps, so the VSC is the last chance to stop before the pit entry
      closes.

      Two moves sort out the queue behind the Safety Car:

      - **Wave-by**: cars between the Safety Car and the race leader are
        waved past to join the back of the queue.
      - **Pass-Around**: the queue mixes the two Classes, so Race Control may
        send round any car that has the leader of its own Class behind it.
        The team must work out whether its car qualifies, and a wrong call
        costs a stop and go of two laps' time.

      Neutralisations can turn a WEC race around. Lone Star Le Mans in 2026 had two
      Safety Car periods and three FCYs. A Hypercar driver who won at Fuji
      that year said that with so many Safety Cars and FCYs, a car can go
      from completely out of it to a winning position.

      _Where Formula 1 differs:_ under a Formula 1 Safety Car a stop is for
      tyres only, as there is no refuelling. A WEC car can come in for
      energy, tyres and a driver change at the same time.

  - title: Who decides
    body: |
      Each car's **Car Engineer** works with its drivers and makes the calls
      on strategy, fuel and tyres. One Hypercar race engineer described the
      job in 2026 as making split-second decisions about strategy, fuel and
      tyres, with the challenge of a race of six, eight or 24 hours on top.

      The **Strategist** builds the stint plans and keeps them up to date
      through the race, from the pit wall and from the engineering office
      behind the garages. The pit wall has room for only three people per
      car, so most of the team's engineers follow the race from the
      engineering office.

      Information comes from three places:

      - **Race Control's radio**, which someone must listen to for every car
        throughout the race, and the messages on the monitors, such as
        "PREPARE FOR FCY", which give the first warning of a neutralisation.
      - **The engineers** in the engineering office, who follow the energy
        count, the tyres and the timing for each car.
      - **The driver**, on the radio, who says how the car and its tyres feel.

      The Hypercar and the LMGT3 car each have their own plan. They race in
      different Classes for different results, so a Safety Car that suits
      one crew may not suit the other.
sources:
  - title: "2026 FIA World Endurance Championship Sporting Regulations (v1.2)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_clean_v1.2wmsc.pdf
  - title: "2026 - 24 Hours of Le Mans - Supplementary Regulations"
    publisher: ACO
    url: https://www.endurance-info.com/sites/default/files/2026-01/R%C3%A8glement%20sportif%20Le%20Mans%202026.pdf
  - title: "WEC_2026_D01_Hypercar_Technical_Information_Amended"
    publisher: FIA (WEC Committee)
    url: https://www.fia.com/sites/default/files/wec_2026_d01_hypercar_technical_information_amended_25032026.pdf
  - title: "2026 LMGT3 Technical Regulations"
    publisher: FIA / ACO
    url: https://www.fia.com/system/files/documents/2026_lmgt3_technical_regulations_2025.10.16_published_2025.10.17_clean_version.pdf
  - title: "Insight: How Michelin Developed its Newest Hypercar/GTP Tire Range"
    publisher: Sportscar365
    url: https://sportscar365.substack.com/p/insight-how-michelin-developed-its
  - title: "Tire changes send LMGT3 into a world of unknowns"
    publisher: RACER
    url: https://racer.com/2026/04/14/tire-changes-send-lmgt3-into-a-world-of-unknowns
  - title: "From spiraling to success: strategy call puts Toyota in reach of WEC glory"
    publisher: RACER
    url: https://racer.com/2026/09/28/from-spiralling-to-success-strategy-call-puts-toyota-in-reach-of-wec-glory
  - title: "Toyota's pain is Ferrari's gain in Texan thriller"
    publisher: FIA WEC
    url: https://www.fiawec.com/en/news/toyota-s-pain-is-ferrari-s-gain-in-texan-thriller/13771
  - title: "The Woman Behind the Data: A Race Engineer's Journey to the WEC"
    publisher: Ford
    url: https://www.fromtheroad.ford.com/us/en/articles/2026/leena-gade-ford-racing-wec
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6), Articles B5.1, B5.13 and B6"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
verified: false
---

An endurance race is planned in stints: how far each car can go on its
energy, how long each set of tyres lasts, and which driver is in the car.
Then a Full Course Yellow, a Slow Zone or the Safety Car tears up the plan.
This Deep Dive follows how the Strategist and each car's Car Engineer make
those calls under the 2026 rules, for both the Hypercar and the LMGT3 car.
