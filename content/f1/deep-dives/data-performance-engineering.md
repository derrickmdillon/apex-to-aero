---
title: Data and performance engineering
subject: data-performance-engineering
locations: [pit-wall, remote-operations]
sections:
  - title: What the car measures
    body: |
      A modern Formula 1 car carries hundreds of sensors. One team has
      described more than 250 on its car at a race weekend, most of them small
      and light enough that you would never notice them. They measure physical
      quantities such as pressures, temperatures, accelerations and how far
      parts move, and they report what the car's systems are doing, from the
      gearbox to the energy recovery system.

      The same team sorts its sensors into three groups:

      - **Control** sensors, which the car's electronics need to run the
        power unit, gearbox, brakes and other systems.
      - **Instrumentation**, which engineers fit to understand the car, such
        as temperature and ride height sensors.
      - **Monitoring** sensors, which watch for problems, such as a pressure
        that is dropping or a part running too hot.

      Each sensor's readings are stamped with the precise time they were
      taken, so engineers can line up what every part of the car was doing at
      the same moment, along with what the driver was doing with the pedals,
      the steering wheel and its buttons.

  - title: Telemetry and logged data
    body: |
      Data leaves the car in two ways.

      **Telemetry** is sent by radio while the car is running. It arrives in
      the garage almost at once and is passed on to the team's remote
      operations room at the factory. One team has said this takes about 10
      milliseconds at European races and about 300 milliseconds from races on
      the other side of the world. Engineers at the track and at the factory
      watch it live.

      Not everything fits through the radio link, so the car also records far
      more than it sends. When the car is back in the garage, an **umbilical**
      cable is plugged in and the recorded data is downloaded. The same team
      has described the downloaded data as two to three times larger than the
      live stream, and the whole weekend as more than a terabyte of data per
      car once video is included. Its engineers aim to have the download
      finished before the car goes out again.

      Data only flows one way. The regulations allow telemetry from the car
      to the team, but **team-to-car telemetry** is banned, so engineers
      can't change settings on the car remotely. To change something during
      a session, the race engineer has to ask the driver over the radio, and
      the driver makes the change from the steering wheel.

  - title: The rules on the car's electronics
    body: |
      Every car is run by the same electronics. The FIA Technical Regulations
      say the power unit, fuel system, transmission, brakes, tyre pressure
      monitoring and moveable aerodynamic parts must all be controlled by the
      **FIA Standard ECU**, using only software the FIA has approved.

      The rules go further:

      - Control sensors and units are homologated by the FIA, sealed and
        tracked through their life, and may not be modified.
      - Any extra sensors or logging a team adds for its own analysis must be
        kept electrically separate from the control electronics.
      - Every car carries the same car-to-team telemetry system, made by a
        single supplier the FIA appoints.
      - The FIA can see the logged data and the live telemetry at any time
        during a session, and only an FIA engineer may clear the logger's
        memory during an event.
      - Before a race or sprint, the logger must be set up to record at least
        two hours and fifteen minutes of data.

      Because every team runs the same control electronics, the difference
      between teams lies in what they measure beyond it, and how well they
      understand what the data tells them.

  - title: Turning data into lap time
    body: |
      Most of the work is comparison. Engineers lay one lap's data over
      another to see where time was gained or lost: one driver against their
      team-mate, one set-up against the last, or the car on track against the
      lap the team's simulations predicted.

      Checking the real car against those predictions is called
      **correlation**. If the car behaves the way the simulator, the wind
      tunnel and the team's computer models said it would, the team can trust
      those tools to try changes away from the track. If it doesn't, finding
      out why is a job in its own right. One team has pointed out that its
      simulations can never be fully accurate, and are only as good as the
      data that goes into them.

      Data doesn't replace the driver. In each **debrief**, the driver
      describes how the car felt corner by corner and the engineers check
      that against the data. Drivers study the traces too, both their own and
      their team-mate's, to find where they can brake later or carry more
      speed. Every change is a trade-off; more downforce, for example, helps
      in the corners but costs speed on the straights.

  - title: A performance engineer's weekend
    body: |
      Each car has a **Performance Engineer** who works beside its Race
      Engineer. Where the Race Engineer is the driver's voice on the radio,
      the Performance Engineer spends the weekend deep in the car's data and
      simulations, looking for lap time and advising the Race Engineer on
      set-up.

      - **Before the event:** the set-up is prepared at the factory, largely
        in the simulator, and the race engineering group agrees a **run plan**
        for each practice session.
      - **Practice:** during each run they watch the telemetry to check the
        car is working as expected, then go through the data with the driver
        and choose changes for the next run. Teams typically change several
        set-up settings between sessions, and the engineers at the track and
        at the factory debrief together at the end of each day.
      - **Qualifying:** once a car leaves the pit lane in qualifying, it is in
        **parc fermé** and its set-up can no longer be changed, so the last
        set-up decisions come before it.
      - **The race:** with the set-up fixed, attention turns to managing the
        car, such as keeping brakes and tyres within their limits, while
        engineers in the garage and the remote operations room watch the
        car's systems for reliability problems.
      - **After the race:** a final debrief looks back over the weekend's
        data, and the work on the next event begins.

      Other engineers in the same group look after particular systems, such
      as the electronic controls or the power unit, and at the factory,
      performance engineers carry on with simulation and longer-term
      development between races.
sources:
  - title: "FIA 2026 F1 Regulations – Section C: Technical (Issue 17), Article C8"
    publisher: FIA
    url: https://api.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_c_technical_-_iss_17_-_2026-04-28.pdf
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6), Article B3.5"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
  - title: "Feature: Data and Electronics in F1, Explained!"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/feature-data-and-electronics-in-f1-explained
  - title: "INSIGHT: The Trackside Engineers"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/insight-the-trackside-engineers
  - title: "How Do You Set Up a Formula One Car?"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/how-do-you-set-up-a-formula-one-car
  - title: "How to become a Performance Engineer in F1 – Qualifications, skills & more"
    publisher: Motorsport.com
    url: https://www.motorsport.com/f1/news/performance-engineer-f1-qualifications-skills/6626178/
  - title: "Why the reality of F1 engineering debriefs isn't what Drive to Survive makes out"
    publisher: Autosport
    url: https://www.autosport.com/f1/news/why-the-reality-of-f1-engineering-debriefs-isnt-what-drive-to-survive-makes-out/10523801/
  - title: "F1 EXPLAINS: How data helps F1 drivers go faster"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/f1-explains-how-data-helps-f1-drivers-go-faster-with-mclarens-tom-stallard.6pga7NEeZ6tHBvh02jJyuN
  - title: "What does an F1 performance engineer do?"
    publisher: Williams Racing
    url: https://careers.williamsf1.com/blog/2025-8/what-does-an-f1-performance-engineer-do
verified: false
---

Every lap, a Formula 1 car records thousands of numbers about itself. This
Deep Dive follows that data from the sensors on the car to the engineers at
the pit wall and the remote operations room, and shows how performance
engineers turn it into lap time over a race weekend.
