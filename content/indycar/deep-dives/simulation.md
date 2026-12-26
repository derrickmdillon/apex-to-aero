---
title: Simulation
subject: simulation
locations: [race-shop]
sections:
  - title: Why IndyCar teams simulate
    body: |
      IndyCar races on ovals, road courses and city streets, and a team gets
      only a few days a year to test for all of them. The race shop stop of
      the Journey gives the number of test days a full-season team has, and
      says that all its cars share them. The rules limit them further:

      - **When.** For the 2026 season, one of the days had to be used by 25
        February.
      - **Where.** Street courses aren't on the list of tracks where a team
        may test.
      - **What counts.** A day in a full-size wind tunnel, or running in a
        straight line, uses up a test day just as a day on track does.

      INDYCAR also ran two open tests in 2026, at Phoenix and at
      Indianapolis, and there are separate allowances for trying out tyres
      and for new Drivers. A new Driver must also complete the **Rookie
      Orientation Program** before racing on an oval.

      Between those days, a team prepares with computer models at the race
      shop.

  - title: Learning from known tracks
    body: |
      One real team's adverts name two kinds of simulation. Its Race
      Engineers and Performance Engineers use **offline simulation** tools
      to prepare for events, and also take part in simulator sessions with a
      Driver, which the next section explains.

      Known tracks help with unknown ones. Before the first race in
      Washington, D.C., in August 2026, one team compared the new track's
      straights and corners with those of circuits it already knew, and
      built its simulations from that. Its Driver gave an example of the
      questions they asked: if this is the ride height we use in Detroit,
      what should it be in Washington, given how bumpy it is, how long the
      straight is and the kind of corners?

      He took pole position there by more than half a second. Simulation
      couldn't settle the race, though: two poor pit stops and a spin left
      him 20th.
    components:
      - front-suspension/dampers
      - front-suspension/springs
      - rear-suspension/springs
      - rear-wing/adjuster

  - title: A driver in the loop
    body: |
      In a **driver-in-the-loop simulator**, a real Driver sits in a cockpit
      and drives the model. The Driver's reactions become part of the
      simulation.

      The engine Manufacturers run simulators for their teams. One of them
      described its own in 2025: a modified IndyCar cockpit that can turn
      full circle, in front of a screen nearly 30 feet across, with
      engineers following the lap times. It runs about four days a week, all
      year. It has several uses:

      - **Set-ups.** Changes are quick, so a team can try many more than it
        could in a day on track.
      - **Drivers.** They can learn a new circuit, or remind themselves of
        the details of one they last saw a year ago.
      - **The partnership.** A Driver and an engineer get to know how the
        other works, without the cost of a track test.

      One real team wants a simulator to itself. In November 2026 it
      announced that it is buying one, for delivery early in 2027. It plans
      to use it for set-up work, practising race situations and preparing
      for the new car that arrives in 2028.
    components:
      - steering/steering-wheel

  - title: A track nobody has driven
    body: |
      On a track that is only new to IndyCar, a team can look at videos and
      data from other kinds of car that have raced there. On a brand-new
      street circuit there is nothing to look at. One former IndyCar driver
      calls the simulator the best tool a Driver has for such a track, and
      really the only one.

      He explained in 2026 how the model is made:

      1. The roads are scanned with a laser.
      2. The corners are drawn from the design files used to lay out the
         track, which show every line, kerb and wall.
      3. The scan gives a rough idea of the grip in each corner, and shows
         the bumps.

      The result is good for learning which way the track turns and where to
      put the car. Braking points, gears and speeds should be close, but not
      perfect. Grip and bumps can be very different on the day.

      Markham, near Toronto, was an extreme case in 2026. The whole circuit
      was resurfaced after the scan was made, so the same former driver
      warned before the event that the grip and bumps in the simulator would
      be completely wrong. In the first practice the Drivers did find less
      grip than they wanted, which was unusual for a new surface. One
      corner, a hairpin, wasn't the shape they had expected either.

  - title: Correlation
    body: |
      A model is only useful if the real car behaves in the same way.
      Checking one against the other is called **correlation**. The team
      buying its own simulator names it as one of the uses, together with
      building future models of the car. One of its Drivers said that the
      closer a simulator gets to what he experiences in the car, the more
      valuable it is.

      Trusting a model too far can cost time. The former driver tells of a
      day he and a team-mate spent in the simulator before testing at a new
      track. They arrived confident, but the real grip was so different that
      they had to relearn every braking point. The morning was lost to
      undoing habits they had picked up in the simulator.
    components:
      - electronics/data-logger
      - wheels-and-tyres/tyres

  - title: Rigs and wind tunnels
    body: |
      A team can also test the car, or a model of it, without driving it.
      The rules treat each kind of test differently:

      - **Rigs** are allowed, as long as the tyres don't turn. One kind the
        rulebook names is the seven-post rig.
      - **Scale models in a wind tunnel** are allowed.
      - **The real car in a wind tunnel** uses up one of the team's test
        days, for at most 12 hours.

      The car's sealed hybrid unit can't come along. The rules don't let a
      team fit one to a car for a seven-post rig, a full-size wind tunnel or
      a straight-line test. The lifing Deep Dive explains how closely those
      units are looked after.
    components:
      - rear-suspension/dampers
      - front-wing/mainplane
      - hybrid-system/motor-generator
sources:
  - title: "NTT INDYCAR SERIES Rulebook (edition of 10 September 2026)"
    publisher: INDYCAR
    url: https://epaddock.indycar.com/docs/default-source/rules-regulations-and-policies/indycar-rulebook.pdf
  - title: "Performance Engineer - IndyCar - Mooresville"
    publisher: Team Penske (via Motorsportjobs)
    url: https://www.motorsportjobs.com/en/job/performance-engineer-indycar
  - title: "Race Engineer - IndyCar - Mooresville (Team Penske job advert, expired)"
    publisher: Motorsportjobs
    url: https://www.motorsportjobs.com/en/job/race-engineer-indycar-0
  - title: "Alex Palou and Chip Ganassi Racing Are Only Getting Started With OpenAI"
    publisher: Sports Illustrated
    url: https://www.si.com/onsi/f1/alex-palou-and-chip-ganassi-racing-are-only-getting-started-with-openai
  - title: "Not a Game: New Honda Simulator Helps Drivers Prepare"
    publisher: INDYCAR
    url: https://www.indycar.com/news/2025/01/01-24-honda-simulator
  - title: "ECR Makes Major Investment in In-House Simulator Technology"
    publisher: INDYCAR
    url: https://www.indycar.com/news/2026/11/11-03-ecr-simulator
  - title: "Simulating INDYCAR's Unknown: Inside Drivers' Prep For New Street Courses"
    publisher: FOX Sports
    url: https://www.foxsports.com/stories/motor/indycar-analysis-james-hinchcliffe-markham-washington-dc-simulator
  - title: "INDYCAR Drivers Finally Get On Track For Practice At Markham After Delays"
    publisher: FOX Sports
    url: https://www.foxsports.com/stories/motor/indycar-markham-track-postponed-to-saturday-unfinished-course
verified: false
---

IndyCar teams race on very different tracks and have only a few days a year to
test. Much of the preparation happens at the race shop instead, in simulation.
This Deep Dive explains the testing limits, what known tracks can teach, how
a driver-in-the-loop simulator is used, how a model is made of a track nobody
has driven, and how engineers check whether
to believe the answer.
