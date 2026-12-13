---
title: Data and performance engineering
subject: data-performance-engineering
locations: [garage, engineering-office, remote-operations]
sections:
  - title: Where the data comes from
    body: |
      Every car carries a data recorder that the FIA and the ACO have
      approved, and the team must have it fitted and tested before the car
      goes through scrutineering. It records the car's sensors, and a live
      scrutineering system linked to it must be running at least five
      minutes before each session.

      The data doesn't belong to the team alone. A computer in the team's
      pit must stay connected to the championship's network all weekend, so
      the team can send the data to the Technical Delegate:

      - in practice, at the first pit stop of each session, at least once an
        hour during it, and at the end;
      - in the race, at every refuelling stop, except an emergency stop or
        one in the last hour;
      - each time within ten minutes of the car entering the pit lane, or
        thirty minutes after the race.

      The officials may also listen to and record every radio conversation
      between the car and its team, which must be in English.

      The two Classes record different things. In LMGT3, the officials have
      unlimited access to the car's control unit settings and logged data,
      and the team may only log the sensors on an approved list. A Hypercar
      Manufacturer builds its own control unit, but the compulsory data
      systems are the same on every car.
    components:
      - electronics/data-logger
      - electronics/ecu
      - electronics/telemetry-unit

  - title: Few channels live, everything after the stop
    body: |
      During a run, the car sends the pits only a few channels of live
      telemetry. One Hypercar team's director of racing vehicles said in
      2025 that this makes WEC very different from Formula 1: the team
      can't do as much while the car is running.

      The rest comes when the car is back in the garage. The engineers plug
      in and download the full record from the car's logger, then run it
      through an automated analysis tool that shows almost at once whether
      something is wrong. With that out of the way, they can concentrate on
      making the car faster.

      So the data work follows the rhythm of the stints. Between stops, the
      engineers in the engineering office watch the timing and the few live
      channels. At each stop the team sends the officials their copy, and
      in practice, where the car comes back to the garage, the engineers
      get the whole picture.

      _Where Formula 1 differs:_ a Formula 1 car sends live telemetry to the
      garage while it runs, and engineers at the factory analyse it too.
    components:
      - electronics/data-logger
      - electronics/telemetry-unit

  - title: Measuring energy and power
    body: |
      Some data decides whether the car is legal. Each car's energy use per
      stint is limited by the Balance of Performance (see the Overview),
      and it is counted from sensors on the driveshafts. For a Hypercar the
      count is a **virtual energy tank**, from pit exit to pit entry; if it
      drops below zero, the car takes a penalty and pays back the deficit at
      its next stop. In LMGT3 the same kind of sensors check the power step
      the Balance of Performance sets.

      Only the FIA's approved fuel flow meters and torque sensors count, and
      their readings are the only ones accepted. The team must keep them
      working, and the rules are strict:

      - Before the event, the team declares every sensor it will use, with
        its part number and FIA sticker.
      - Each sensor must keep its FIA sticker and a valid calibration all
        weekend, and may not be changed without the Technical Delegate's
        approval.
      - A sensor that fails or reads wrongly brings a penalty, and a car
        that goes faster while its sensors aren't working gets a heavier
        one.

      For a Hypercar, the team is also responsible for the torque sensors'
      signal being right, and switching the car's power off and on during
      refuelling makes the refuelling time non-compliant.

      So watching the energy count is a job of its own. The **Hybrid /
      Energy Engineer** follows each car's energy use through every stint.
    components:
      - gearbox/driveshafts
      - fuel-system/fuel-flow-meter
      - lmgt3-engine/engine-block

  - title: Three drivers, one car
    body: |
      A WEC car is shared by two or three drivers, and the engineers set it
      up for all of them at once: there is one setup for the whole crew.

      The drivers learn from each other through the data. In 2024 the Bronze driver
      in an LMGT3 crew that went on to win the title said his professional
      teammate's data, from the hardest and quickest corners, pushed him to
      improve his lap times. The crew's most experienced driver worked on
      the setup with the engineers, so the Bronze driver tried to get up to
      speed quickly and leave his teammates more laps for setup work.

      Weight is part of it too. Each driver has their own **seat insert**,
      which goes in and out at every driver change. The team declares each
      driver's weight, in full kit with that seat insert, and the car
      carries ballast that brings the crew's average weight up to a
      reference weight; in LMGT3 it sits in an approved ballast box in the
      cockpit. For qualifying and Hyperpole, a Hypercar's ballast is worked
      out from the lightest driver who takes part instead.

      Between stints, a driver goes over the data from their last stint with
      the engineers (see the driver room).
    components:
      - cockpit/seat
      - cockpit/steering-wheel

  - title: Data for the Balance of Performance
    body: |
      The Balance of Performance is set by the WEC Committee from data the
      teams and Manufacturers give it (see the Overview). What a team
      declares counts as a commitment, and it is binding. The Committee may
      ask for any data it thinks useful at any time, including through
      sensors on the car, and may share it with others for performance
      analysis. The data must be accurate.

      Teams may not try to influence the Balance of Performance, or comment
      on it in public. From 2026 the figures are no longer published, so a
      team knows its own car's settings but not its rivals'.

  - title: Who does the work, and where
    body: |
      Data work is spread over three places:

      - **The garage**, where the car is plugged in after each run and its
        data downloaded.
      - **The engineering office** behind the garages, where the
        **Performance Engineer**, the **Data Engineer** and the **Hybrid /
        Energy Engineer** go through it and send the officials their copy.
      - **The remote operations room** at the factory. Outside Le Mans, the
        rules cap how many operational staff each team may have at the
        track, so some engineers follow the race from home. One Hypercar
        team described an operations room at its base in 2025, with several
        engineers following the data during a race; at Le Mans, where the
        cap doesn't apply, it left only a very limited team at home.

      The team runs both of its cars under the same Departments, but each
      car's data is its own. The Hypercar's energy count, hybrid system and
      engine maps sit beside the LMGT3 car's power step and approved sensor
      list, and an engineer who works on both cars is counted on the staff
      list of each.
sources:
  - title: "2026 FIA World Endurance Championship Sporting Regulations (v1.2)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_clean_v1.2wmsc.pdf
  - title: "2026 LMGT3 Technical Regulations"
    publisher: FIA / ACO
    url: https://www.fia.com/system/files/documents/2026_lmgt3_technical_regulations_2025.10.16_published_2025.10.17_clean_version.pdf
  - title: "WEC_2026_D01_Hypercar_Technical_Information_Amended"
    publisher: FIA (WEC Committee)
    url: https://www.fia.com/sites/default/files/wec_2026_d01_hypercar_technical_information_amended_25032026.pdf
  - title: "WEC_2026_D06_All_Compensation_ballast_amended"
    publisher: FIA (WEC Committee)
    url: https://www.fia.com/sites/default/files/wec_2026_d06_all_compensation_ballast_amended_02072026.pdf
  - title: "Upfront: The Hypercar pioneers"
    publisher: Race Engine Technology
    url: https://www.raceenginetechnology.com/Suppliers/upfront-the-hypercar-pioneers
  - title: "Manthey WEC LMGT3 champions interview"
    publisher: Porsche Motorsport
    url: https://racing.porsche.com/articles/manthey-wec-lmgt3-champions-interview
  - title: "WEC will stop publishing BoP data in 2026"
    publisher: Motorsport.com
    url: https://motorsport.com/lemans/news/wec-will-stop-publishing-bop-data-2026/10813085/
  - title: "Feature: Data and Electronics in F1, Explained!"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/feature-data-and-electronics-in-f1-explained
verified: false
---

A WEC car runs for six or twenty-four hours with three drivers sharing it,
and sends home only a little of what it records. This Deep Dive follows how
engineers in the garage, the engineering office and the factory collect
that data, keep the car inside its energy and power limits, and help three
drivers share one setup under the 2026 rules.
