---
title: Simulation
subject: simulation
locations: [factory, remote-operations]
sections:
  - title: Why WEC teams simulate
    body: |
      A Hypercar spends very little time on track away from race weekends.
      The 2026 Sporting Regulations count private testing in days, and
      each kind of test day has its own small allowance for the year:

      - **Manufacturer test days:** two car-days for each Manufacturer,
        where one car on track for one day uses one day.
      - **Manufacturer collective test days:** two days for each
        Manufacturer in each championship it enters, open to every team
        that runs its car.
      - **Team test days:** two car-days for each car a team enters.

      Testing is also limited by tyres: each Manufacturer and team has a
      yearly number of dry tyres it may use for testing. And no one may
      test at a circuit in the weeks before a WEC race there, 30 days for
      most races. Races and the official collective tests, such as the
      pre-season Prologue, don't count against the allowance.

      The car can't change much between tests either. Once it is
      homologated its design is largely frozen, as the factory stop of the
      Journey explains. So much of the preparation for each race happens
      at the factory, in simulation, before the car is packed for the
      track.

      Where the crews differ: these test-day allowances are for the
      Hypercar. LMGT3 teams must declare each private test to the WEC
      Committee in advance, and the same ban on testing at a circuit before
      a race applies to them.
    components:
      - wheels-and-tyres/tyres

  - title: Simulators
    body: |
      A **simulator** is a full-size cockpit in front of large screens,
      where a driver drives a computer model of the car around a computer
      model of the track. Because the car can't run on the real track
      often, the simulator is where drivers and engineers try things first.

      In July 2026 a Manufacturer preparing its Hypercar for its first WEC
      season in 2027 put a simulator into its factory. Its maker said it
      would be used for developing the car, preparing the drivers and
      evaluating engineering ideas. The team's technical lead said it would
      help the team get the most out of its on-track testing, and one of
      its drivers said it let drivers and engineers prepare and make
      progress before they reach the circuit.

      A WEC car has three drivers, and each of them needs time in it. In
      the weeks before Le Mans in 2026, one Hypercar team called the
      simulator the key tool for finishing its preparation, and gave each
      driver dedicated sessions of their own.
    components:
      - cockpit/steering-wheel
      - cockpit/seat
      - cockpit/display

  - title: Correlation
    body: |
      A simulator only helps if the virtual car behaves like the real one.
      Checking that it does is called **correlation**. The Manufacturer
      that installed its simulator in 2026 said good correlation would give
      it confidence in what the simulator shows, which matters most when
      there are so few days to check against the real car.

      Drivers are frank about the limits. One Hypercar driver said of the
      other cars in the simulator: "We use ghost cars, so of course it's
      never exactly the same."

      Where the crews differ: an LMGT3 driver doesn't always have a team
      simulator behind them. One LMGT3 Bronze driver, unable to test at
      Le Mans before the 2026 race, practised on his own simulator instead,
      but drove only a little on it: it felt different from the onboard
      videos of real laps, and he didn't want to learn bad habits.

  - title: Rehearsing the race and the night
    body: |
      A simulator is also where drivers rehearse what they can't easily
      practise on track. Before Le Mans in 2026, one Hypercar team's
      drivers worked through all of the race's procedures with their
      Car Engineer in the simulator. One of them said it was fantastic for
      practising the Slow Zones, where cars must slow down in one part of
      the track while the rest keeps racing. It also let them practise
      driving through traffic, which is hard to recreate in testing.

      The organiser of Le Mans runs a simulator of its own. A visit to the
      ACO's simulator is mandatory for every driver new to the race. One
      driver said the most useful part was learning the rules special to
      Le Mans, such as how the Slow Zones work and where their lights and
      boards are, which a consumer simulator can't teach.

      Some races run into the night, and the rules make sure every driver
      has seen the track in the dark: before a race held partly at night,
      each driver must have done at least five laps in night practice. The
      public sources this app uses don't describe how teams use simulators
      to prepare for the night. What one Hypercar team did in 2026 was give
      night stints to two of its drivers during a track test in May 2026, the month
      before Le Mans.
    components:
      - lights/headlights
      - cockpit/display

  - title: Engines on the dyno
    body: |
      Simulation isn't only for drivers. An engine can be run on a
      **dyno**, a test bench in the factory where it runs without the car,
      while a computer simulation plays the part of the track.

      In 2026 a Manufacturer preparing for its Hypercar debut in 2027
      simulated full laps of the Le Mans circuit on its engine dyno in real
      time: from full throttle down the Mulsanne Straight to hard braking for
      the corner at its end.
      The aim was to improve the engine's reliability and performance
      before it ever reaches the track, both of which a 24-hour race tests.

      This matters in endurance racing because the engine has to last. The
      lifing Deep Dive explains why: an engine's block and cylinder head
      may not be replaced during a race.
    components:
      - engine/block
sources:
  - title: "2026 FIA World Endurance Championship Sporting Regulations (v1.2)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_clean_v1.2wmsc.pdf
  - title: "Race-proven DMG-1 Simulator Installed for McLaren Hypercar"
    publisher: Dynisma
    url: https://www.dynisma.com/news/dynisma-completes-dmg-1-installation-for-mclaren-hypercar-team
  - title: "How Peugeot Prepares For The Biggest Race Of The Year"
    publisher: DailySportscar
    url: https://www.dailysportscar.com/2026/06/08/how-peugeot-prepares-for-the-biggest-race-of-the-year.html
  - title: "“Le Mans Is So Special”: Bronze Drivers Ready To Compete For Class Glory"
    publisher: DailySportscar
    url: https://www.dailysportscar.com/2026/06/08/le-mans-is-so-special-bronze-drivers-ready-to-compete-for-class-glory.html
  - title: "Le Mans 2026: Friday Scrutineering AM Notebook"
    publisher: DailySportscar
    url: https://www.dailysportscar.com/2026/06/05/le-mans-2026-friday-scrutineering-am-notebook.html
  - title: "Ford Racing Recreates a Lap of the 24 Hours of Le Mans Circuit"
    publisher: 24h-lemans.com (ACO)
    url: https://www.24h-lemans.com/en/news/ford-racing-recreates-a-lap-of-the-24-hours-of-le-mans-circuit-60925
verified: false
---

A Hypercar gets only a few days of testing each year, and its design is
largely frozen once it is homologated. So much of a WEC team's preparation
happens at the factory, in simulation. This Deep Dive explains the testing
limits, the simulators teams use, how they check them against the real car,
how drivers rehearse the race and the night, and engines run round Le Mans
on a dyno.
