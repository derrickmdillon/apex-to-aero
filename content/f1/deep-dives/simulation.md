---
title: Simulation
subject: simulation
locations: [factory]
sections:
  - title: Why teams simulate
    body: |
      A Formula 1 team gets very little time to run its current car on track
      away from race weekends. The FIA's Sporting Regulations limit testing to
      control costs. In 2026 there were nine days of running before the season
      (a private shakedown and two official tests), and once the season
      starts each weekend offers only a few hours of practice.

      Older cars help a little. Under the **Testing of Previous Cars** rules,
      a team can run a car at least two years old on a limited number of days
      each year, but that car is not the one it is racing.

      So most of the work of preparing and developing the current car happens
      at the factory, in simulation. New parts can be tried virtually before
      they are made, to judge whether they are worth making at all, and
      set-ups can be tried before the car ever reaches the circuit.

  - title: The vehicle model
    body: |
      Every kind of simulation starts with a **vehicle model**: a mathematical
      description of the car, brought together from across the factory.

      - **Aerodynamics.** The model doesn't contain the car's shape. It holds
        an **aero map**, a table of how much downforce and drag the car makes
        at each ride height and attitude, built up from the wind tunnel and
        CFD.
      - **Suspension and steering**, describing how each wheel moves as the
        car rolls, pitches and turns.
      - **The power unit**, including how its energy is deployed.
      - **The tyres**, which are the hardest part. Every force on the car
        passes through four small contact patches, and how the tyre grips the
        track surface can't be modelled exactly.

      The car itself is treated as a body that can move in six ways: forward
      and back, side to side, up and down, and roll, pitch and yaw. The
      suspension, wheels and steering add more. Equations describe each of
      these movements, and a computer solves them many times a second to work
      out what the car does next.

      The model also needs a circuit to run on. Teams use a track model made
      by laser-scanning each circuit, which captures every bump and kerb.

  - title: Laps on a computer
    body: |
      The simplest use of the vehicle model needs no driver at all. In a
      **lap simulation**, a computer drives the model round the circuit,
      following a racing line and taking the car to the limit of grip, and
      works out the lap time.

      These laps run faster than real time and many at once, so engineers can
      compare a huge number of options: different wing levels, ride heights or
      gear ratios. One team has described running hundreds of thousands of
      virtual laps before each event, producing a few terabytes of data. The
      results are laid over the real car's data, or the simulator's, and
      guide the set-up the team takes to Friday practice.

      The same idea, run over a whole race with every car on the grid, is how
      strategists compare race strategies. That is a subject of its own.

  - title: The driver-in-the-loop simulator
    body: |
      A computer can find the fastest line, but it can't tell the engineers
      how the car feels. For that, teams put a real driver into the loop. The
      **simulator** at the factory replaces the computer driver with a person,
      in a rig built like a real cockpit, with a real chassis, pedals and
      steering wheel. Drivers often wear their full race kit.

      - The scanned circuit is shown on large screens around the cockpit,
        because drivers judge their braking and turn-in points by what they
        see.
      - Engine and road noise are played back, and the engineers talk to the
        driver over the radio, as they would at the track.
      - The rig moves to give the driver the feel of bumps, kerbs and the rear
        of the car stepping out. It can't reproduce the real g-forces of an
        F1 car, so it uses tricks such as tugging the seatbelts under braking
        to suggest the car slowing down.

      Most of the running is done by **simulator drivers**, often the team's
      reserve drivers, but the race drivers use it too, especially to learn a
      new circuit.

  - title: A simulator race weekend
    body: |
      The simulator works before, during and after every race.

      - **Before the event:** the race drivers drive first and give their
        first impressions of the set-up, then the simulator drivers carry on.
        One team has described a two-day programme of around 450 laps for a
        circuit it already knows, with extra days for a new one. The aim is a
        **baseline set-up** the drivers can fine-tune in practice.
      - **Friday:** the simulator team watches practice. After the second
        session, they take the race drivers' fastest lap and adjust the
        simulator until the simulator driver can match it on the same lines.
        With the simulator matched to that day's track, they try set-up
        changes and send what they find to the engineers at the circuit. Work
        runs on the circuit's time zone, so for a race on the other side of
        the world the crew may work through the night.
      - **After the race:** more running checks the model against what the
        car did over the weekend and looks for performance the team missed.

      Before each **qualifying** session the set-up decisions must be made,
      because the car goes into **parc fermé** once it leaves the pit lane.
      That makes Friday night's simulator work some of the most valuable of
      the weekend.

  - title: Correlation
    body: |
      All of this only helps if the virtual car behaves like the real one.
      Checking that it does is called **correlation**, and it never stops.

      Engineers compare the simulator's data with what the real car recorded
      at the same circuit, and where they differ, they work out which part of
      the vehicle model is wrong: perhaps the aero map at low ride heights, or
      how the tyres respond as they heat up. Each race weekend and each new
      part gives them more real data to check the model against, and that
      data feeds back into the model.

      Teams are candid about the limits. One has said its simulations are
      never fully accurate, and are only as good as the data that goes into
      them; they guide decisions rather than make them. That is why the
      drivers' feedback in each **debrief** still matters. A driver who has
      spent years in one team's simulator has described it as now matching
      the real car closely, which was not always true.

      When correlation is good, a team can develop the car at the factory and
      trust that the gains will show up on track. When it isn't, a new part
      that was faster in the wind tunnel and the simulator can turn out slower
      on the real car.
sources:
  - title: "How Does F1 Simulation Work?"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/how-does-f1-simulation-work
  - title: "Feature: Explaining the Role of an F1 Sim Driver"
    publisher: Mercedes-AMG F1 Team
    url: https://www.mercedesamgf1.com/news/feature-explaining-the-role-of-an-f1-sim-driver
  - title: "Explaining the science behind F1 simulation"
    publisher: Autosport
    url: https://www.autosport.com/f1/news/explaining-the-science-behind-f1-simulation-5114012/5114012/
  - title: "Tech F1i: A visit to Renault at Enstone – the simulator"
    publisher: F1i
    url: https://f1i.com/magazine/magazine-technical/328571-tech-f1i-a-visit-to-renault-at-enstone-the-simulator.html/3
  - title: "EXPLAINED: Why pre-season running is different in 2026"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/explained-why-pre-season-running-is-different-in-2026.7reu6xnBY0kF87Vucgt25s
  - title: "All you need to know about TPC in F1"
    publisher: Autosport
    url: https://www.autosport.com/f1/news/all-you-need-to-know-about-tpc-in-f1/10762338/
  - title: "FORMULA WHY: How do F1 simulators work and why do teams need them?"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/formula-why-how-do-f1-simulators-work-and-why-do-teams-need-them.3UjYyfeFMumTpkge6BZrwA.3UjYyfeFMumTpkge6BZrwA
  - title: "FIA 2026 F1 Regulations – Section B: Sporting (Issue 6), Article B3.5"
    publisher: FIA
    url: https://www.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_b_sporting_-_iss_06_-_2026-04-28.pdf
verified: false
---

Teams get very little time to test their cars on track, so much of the work of
preparing for a race happens at the factory, in simulation. This Deep Dive
explains the vehicle model at the heart of it, the driver-in-the-loop
simulator, and how teams check that the virtual car matches the real one.
