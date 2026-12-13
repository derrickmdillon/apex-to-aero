---
title: Lifing
subject: lifing
locations: [garage, factory]
sections:
  - title: What lifing means in WEC
    body: |
      **Lifing** is deciding how much use a part can safely take, tracking
      how much it has had, and replacing it before it runs out. The idea is
      the same in every series. What shapes it in WEC is the length of the
      races: a car must last six hours, or 24 at Le Mans, and some of its
      most important parts must last the whole race.

      So the WEC rules limit lifing mostly within a race, not over a
      season:

      - **Some parts may not be replaced** during a race at all.
      - **The LMDh hybrid kit** is sealed, and only its suppliers may
        service it.
      - **Sensors** that measure fuel and energy must be approved,
        calibrated and declared.
      - **Tyres** are allocated for each event and tracked one by one.
      - **Homologation** limits how much the car may change over the
        years.

      The garage is where these limits meet the car on a race weekend, and
      the factory is where parts are built, rebuilt and prepared. The
      public 2026 rules this app uses set no number of engines or gearboxes
      for a season, and the public sources don't describe how a WEC team
      logs the use of its own parts, so this Deep Dive covers the limits
      the rules set.

      _Where it differs from Formula 1:_ an F1 driver has a set number of
      each power unit element for the season, with grid penalties for
      using more (see the F1 lifing Deep Dive).

  - title: Parts that must finish the race
    body: |
      In a race, a car can come off the pit lane into its garage for any
      kind of repair, though it may only be refuelled in front of the
      garage. But three parts may not be replaced, in whole or in part,
      during the race:

      - the **engine**: its cylinder head, its block and their components;
      - the **gearbox**: its main housing and its differential housing;
      - the **chassis**: the survival cell.

      A car whose engine, gearbox or survival cell is badly damaged can't
      swap it for a new one. So every one of these parts the team fits for
      a race must be ready to run its full length.

      Where the crews differ: the rule is the same for both Classes. The
      LMGT3 car's road-derived engine may not be replaced during a race
      either.
    components:
      - engine/block
      - gearbox/case
      - survival-cell/monocoque
      - lmgt3-engine/engine-block

  - title: The sealed hybrid kit
    body: |
      Every LMDh car uses the same hybrid system: a motor generator, a
      battery and its control electronics, bought from the hybrid
      suppliers. The team may not open or service any of it. The kit is
      sealed, and only the suppliers may service it. If it is run outside
      its limits, it cuts its own power.

      So an LMDh team doesn't life its hybrid parts itself. It looks after
      them as the supplier sets out, and when a part needs work, it goes
      back to the supplier.

      An LMH car is different: its whole design, including any hybrid
      system, is the Manufacturer's own (see the factory stop of the
      Journey).
    components:
      - hybrid-system/battery
      - hybrid-system/motor-generator

  - title: Sensors with stickers
    body: |
      The energy each Hypercar may use in a stint is measured by sensors,
      and so is the fuel that flows into its engine. The rules treat those
      sensors as carefully as the parts they measure:

      - Only the fuel flow meters and torque sensors the FIA has
        homologated may be fitted, and only their readings count.
      - Before or on the scrutineering day, the team declares every sensor
        it intends to use at the event, with its part number and the
        reference of its FIA sticker.
      - Each sensor must carry its FIA sticker and a valid calibration at
        all times, and the Technical Delegate may check it, forbid it, or
        send it to an approved calibration company.
      - No sensor may be changed during the event without the Technical
        Delegate's approval.

      A sensor that is faulty brings a penalty, and a car that gains
      performance while its sensors aren't working properly is treated
      more harshly by the Stewards.
    components:
      - fuel-system/fuel-flow-meter
      - gearbox/driveshafts

  - title: Tyres counted one by one
    body: |
      Tyres are lifed by the event. Each car gets a set number of dry
      tyres for practice, for Hyperpole and for the race, counted one tyre
      at a time, and the number rises with the race's length; the tyres'
      Lifing in the Car Explorer gives the figures. Wet tyres are not
      limited once the track has been declared wet.

      To keep the count honest, every tyre carries an RFID tag and a
      barcode. Each must be identifiable at any time, even on the car, by
      the FIA's RFID detection system, and removing its markings is
      banned. Only tyres the tyre supplier has declared for the event may
      be used.

      Testing uses tyres too. Each Hypercar Manufacturer and team has a
      yearly number of dry tyres it may use for testing, which is one way
      the rules limit how much it tests (see the simulation Deep Dive).

      Where the crews differ: each Class has its own tyre supplier, and an
      LMGT3 car gets more dry tyres for each event than a Hypercar.
    components:
      - wheels-and-tyres/tyres
      - lmgt3-wheels-and-tyres/tyres

  - title: Homologation over the years
    body: |
      The longest limit is on the design itself. Once a Hypercar is
      homologated, it may change only a little. Under the LMH rules a
      Manufacturer may make at most five evolution changes, called EVO
      Jokers, to its homologated car between 2021 and the end of 2027,
      for performance or for styling.

      Where the crews differ: the LMGT3 car is homologated by its
      Manufacturer to the FIA's GT3 rules. The team that races it prepares,
      maintains and rebuilds it, but its design belongs to the
      Manufacturer.
    components:
      - engine/block
      - lmgt3-body-and-chassis/body-shell
sources:
  - title: "2026 FIA World Endurance Championship Sporting Regulations (v1.2)"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/2026_fia_world_endurance_championship_sporting_regulations_clean_v1.2wmsc.pdf
  - title: "LMDh Technical Regulations (revision of 16 October 2025)"
    publisher: ACO / IMSA
    url: https://www.fia.com/system/files/documents/lmdh-technical-regulations-2025.10.16-blackline.pdf
  - title: "2026 Le Mans Hypercar Technical Regulations"
    publisher: FIA / ACO
    url: https://www.fia.com/system/files/documents/2026_lmh_technical_regs_2025.10.16_published_2025.10.17_clean_version_0.pdf
  - title: "2026 LMGT3 Technical Regulations"
    publisher: FIA / ACO
    url: https://www.fia.com/system/files/documents/2026_lmgt3_technical_regulations_2025.10.16_published_2025.10.17_clean_version.pdf
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6), Article B8.2"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
verified: false
---

Endurance races are long, so in WEC the rules life parts mostly within a
race. This Deep Dive starts in the garage and the factory and follows those
limits: the parts that must finish the race, the sealed hybrid kit, the
sensors that measure fuel and energy, tyres counted one by one, and how
homologation limits change over the years.
