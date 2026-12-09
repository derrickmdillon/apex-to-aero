---
title: Simulation
subject: simulation
locations: [race-shop, remote-operations]
sections:
  - title: Why NASCAR Cup Series teams simulate
    body: |
      A NASCAR Cup Series team gets very little time with its car on track
      before a race. Practice at most events is a single short session, and
      after qualifying the car is impounded, so set-up changes are limited
      from then on. The Series Overview's race weekend section has the
      details.

      Testing away from race weekends is rare too. A team's simulation
      engineer put it simply in 2024: "we cannot test, so basically what we
      do is everything based off a simulation." So the work of finding a
      set-up for each track happens back at the race shop, in simulation,
      before the car is loaded into the hauler.

      Where the NASCAR Cup Series differs from Formula 1: an F1 team also
      practises little, but it gets pre-season testing (nine days of running
      in 2026). In both series the simulator does much of the work the track
      can't.

  - title: Track, tyre and vehicle models
    body: |
      A simulation needs three models: the track, the tyres and the car.

      - **The track.** Every track on the schedule has been scanned into
        the simulation, down to the millimetre. For a new track, NASCAR
        has the course scanned months before the race and gives the scan to
        each Manufacturer, whose engineers refine it from photos and from
        drivers who have walked the track.
      - **The tyres.** NASCAR and the tyre supplier measure the grip of the
        track surface and share it with the Manufacturers. At tests, sensors
        on each wheel measure the forces through every tyre, and that data
        improves the tyre models.
      - **The car.** The vehicle model covers the shocks and the aero
        package for each type of track, from short tracks to
        superspeedways. There are millions of possible combinations of
        settings to search.

      Where the NASCAR Cup Series differs from Formula 1: most of the Next
      Gen car is made of single-source parts, the same for every team, so a
      NASCAR Cup Series team doesn't model new parts of its own design. Its
      vehicle model is built from the supplied parts it measures at the race
      shop, which the race shop stop of the Journey explains.
    components:
      - front-suspension/coil-overs
      - rear-suspension/coil-overs
      - wheels-and-tyres/tyres
      - wheels-and-tyres/wheels
      - underwing/splitter
      - rear-spoiler/blade

  - title: Correlation
    body: |
      A simulation only helps if the virtual car behaves like the real one.
      Checking that it does is called **correlation**.

      One team's simulator driver has described how it starts, early in the
      team's preparation for a race: he drives last race's car, with last race's data,
      and checks that the lap times, the lines and his throttle, brake and
      steering match what the team's drivers did on track. Only then does the
      team try set-up options. By the time that is done, the car in the
      simulator should be close to the one the team takes to the track.

      Manufacturers check their tools too. After a race at a new track, one
      Manufacturer has two drivers drive its simulator straight away, while
      the track is fresh in their minds, to make its model more accurate for
      the next visit.

      Where the NASCAR Cup Series differs from Formula 1: an F1 team's
      simulator crew also correlates during the race weekend, matching its
      car to the race drivers' fastest lap in Friday practice and sending
      set-up ideas to the circuit.
    components:
      - front-suspension/coil-overs
      - rear-suspension/coil-overs

  - title: Simulators
    body: |
      A **simulator** is a full-size cockpit in front of large screens, where
      a driver drives the computer model of the car around a scanned track.

      Teams have their own at the race shop, where a simulator driver does
      the early running and the team's drivers then drive the car themselves,
      give feedback on how it handles and on set-up changes, and get practice
      laps in. The simulation engineers work with the crew chiefs and
      engineers each week.

      Each Manufacturer also provides driver-in-the-loop simulators for its
      teams. Before a new track, its engineers drive the model first, then
      its development drivers, and only then are the teams' drivers brought
      in. The model keeps being updated right up to the race weekend.

      Where the NASCAR Cup Series differs from Formula 1: an F1 team runs
      its own simulator at the factory. In the NASCAR Cup Series
      the Manufacturer's simulators are shared by the teams it backs, as well
      as the teams' own.
    components:
      - cockpit/display
      - steering/steering-wheel

  - title: Testing and wind tunnel rules
    body: |
      In 2026 NASCAR Cup Series cars ran on track away from race weekends in a few kinds
      of test:

      - **Organisational tests.** In January 2026 NASCAR held a one-day test
        at North Wilkesboro with 15 teams, one from each chartered
        organisation. NASCAR's officials chose the set-ups, trying settings
        for the 750-horsepower short track package.
      - **Tyre tests.** In a **tyre test**, the tyre supplier tries new tyres
        at a track, usually with one team from each Manufacturer. In May
        2026, for example, three teams tested at Iowa for two days to help
        choose the tyres for the race there. For a repaved or new track,
        where there is no data from past races, tyre tests let each
        Manufacturer collect data for its teams.
      - **New Manufacturers.** From 2026 a Manufacturer new to the series may
        run at most three tests, each of at most two days, and not at a
        track that is new, repaved or racing within 60 days.

      NASCAR's 2026 rules for the **wind tunnel**, where cars or models are
      tested in moving air, are not public. Under the 2027 rule book, wind
      tunnel time is given to each Manufacturer, not each
      team, at 125 hours a year, and only in tunnels NASCAR has approved.

      Where the NASCAR Cup Series differs from Formula 1: F1 limits each
      team's own wind tunnel and CFD time, on a sliding scale by
      championship position.
    components:
      - wheels-and-tyres/tyres
      - body/panels
      - underwing/splitter
      - rear-spoiler/blade
sources:
  - title: "A peek behind the curtain: Inside the simulation world of 23XI Racing"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2024/08/09/a-peek-behind-the-curtain-inside-the-simulation-world-23xi-racing/
  - title: "How GM is perfecting their sim tools for the unknowns of San Diego, Chicagoland"
    publisher: Motorsport.com
    url: https://www.motorsport.com/nascar-cup/news/how-general-motors-is-using-their-sim-tools-for-more-than-driver-training/10830485/
  - title: "Hendrick Motorsports unveils Hexagon Metrology Lab"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2025/02/08/hendrick-motorsports-unveils-hexagon-metrology-lab/
  - title: "More horsepower, new faces as North Wilkesboro test brings offseason rumble"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/01/13/cup-series-2026-north-wilkesboro-speedway-preseason-organizational-test/
  - title: "Three Cup Series teams set for Goodyear tire test at Iowa Speedway"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/05/11/cup-series-2026-iowa-speedway-goodyear-tire-test-preview/
  - title: "NASCAR issues technical updates, specifying rules for 750-horsepower tracks, A-post flaps"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2025/11/14/nascar-2026-rule-book-technical-updates/
  - title: "2027 NASCAR Rules: 13.3 Wind Tunnel Testing"
    publisher: Jayski (NASCAR Digital Media)
    url: https://www.jayski.com/2027-wind-tunnel-testing/
  - title: NASCAR to implement 50-minute Cup practices beginning at New Hampshire
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2026/07/22/nascar-to-implement-50-minute-cup-practices-beginning-at-new-hampshire/
  - title: "EXPLAINED: Why pre-season running is different in 2026"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/explained-why-pre-season-running-is-different-in-2026.7reu6xnBY0kF87Vucgt25s
  - title: "Feature: Explaining the Role of an F1 Sim Driver"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/feature-explaining-the-role-of-an-f1-sim-driver
  - title: "How F1’s new sliding scale aero testing rules work – and what impact they will have on racing"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/how-f1s-new-sliding-scale-aero-testing-rules-work-and-what-impact-they-will.pn0sG8N4A0cjbNRbdYx8a
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
verified: false
---

A NASCAR Cup Series team gets little time on track, and most of its car is
the same as everyone else's. So much of its preparation for each race
happens at the race shop, in simulation. This Deep Dive explains the track,
tyre and vehicle models, how teams check them against the real car, the
simulators teams and Manufacturers run, and the rules on testing.
