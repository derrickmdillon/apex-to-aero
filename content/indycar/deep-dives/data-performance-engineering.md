---
title: Data and performance engineering
subject: data-performance-engineering
locations: [timing-stand, remote-operations]
sections:
  - title: What the car may measure
    body: |
      An IndyCar is full of sensors. A technology partner of one real team
      puts the number at more than 200 on each of its cars, producing nearly
      a billion data points an hour in a race.

      A team can't fit whatever it likes, though. What is allowed depends on
      why the car is running:

      - **At a race event** there is a fixed list. It includes tyre
        pressures, brake pedal position, ride height measured by laser, the
        forces in the steering shaft and suspension, and the positions of
        the anti-roll bars and the weight jacker. Measuring air pressure
        under the car is banned.
      - **At open tests and tyre tests** other sensors are allowed, as long
        as they fit inside the bodywork.
      - **At the team's own tests** extra sensors on the chassis are open.

      In both kinds of test INDYCAR must be able to see the data too. So a
      test lets a team measure things that it can't on a race weekend.
    components:
      - electronics/sensors
      - electronics/data-logger
      - rear-suspension/weight-jacker

  - title: One system, and data that flows one way
    body: |
      Every car records its data with the same system, and INDYCAR has a say
      in how it is set up. Teams must log a list of channels that INDYCAR
      defines, under the names it gives them, and use the calculations it
      supplies. A **channel** is one stream of values, such as a wheel's
      speed.

      For a software developer, that is a shared schema. INDYCAR also
      collects data from every car. The data logger and the engine control
      unit in the Car Explorer say what must be handed over, and by whom.

      While the car runs, **telemetry** sends data to the team as it
      happens. Nothing may come back: the rules ban sending data of any kind
      wirelessly to the car or the Driver. An engineer who sees something in
      the data has to ask the Driver, by radio, to change it.
    components:
      - electronics/data-logger
      - electronics/ecu
      - steering/steering-wheel

  - title: An hour to find what matters
    body: |
      The hard part isn't collecting the data. It is finding the useful part
      of it in time. "We have maybe an hour in between sessions", one Driver
      said in 2026, "and it's crucial to just see the important bits that
      can make us faster."

      Much of that work is software. Adverts from one real team in 2026 show
      who writes it:

      - The **Performance Engineer** develops and maintains software and
        maths for finding performance.
      - The **Data Engineer** builds analysis tools, reports and automated
        workflows. Checking the quality of the data itself is part of the
        job, and so is helping to calibrate the sensors.

      Another team has worked with an artificial intelligence company since
      2025 to bring its data together, from past records and sensor readings
      to the pit crew's performance. Its Driver was frank in 2026 about the
      open question: when to trust the model, and when to trust the
      experience of the engineers and mechanics.

  - title: Three cars, one run sheet
    body: |
      Each car has its own engineers, so what one crew learns has to reach
      the others. The garage describes how one real three-car team does it,
      with shared debriefs and a **run sheet** that people can follow live.

      Behind that is a choice of software. In 2024 the team said that all
      its software tools were in the cloud, and that it held its briefings
      as online calls, so that people elsewhere could join in. Even so, it
      had built an office where its engineers sit within reach of each
      other. The engineer who led the design said there is still no
      substitute for turning round and asking a colleague what they think.

      Sharing stops short of the race result. The strategy Deep Dive
      explains the rule against team orders.

  - title: Turning data into lap time
    body: |
      The Race Engineer answers for the car's performance, and the
      Performance Engineer works alongside to find more. At one real team
      that means:

      - **The set-up.** Helping to choose the mechanical and aerodynamic
        settings and the gearing.
      - **The Driver.** Going through data, video and lap times during the
        event, to show the Driver where there is time to gain.
      - **The rivals.** Studying the other teams' performance.
      - **Before and after.** Analysing the data in the run-up to an event,
        as it happens and once it is over.

      The aim isn't always a faster lap. One Strategist describes a Driver
      and Race Engineer working on the car together so that it can save
      fuel, keep up its lap time and look after its tyres, all in the same
      race.
    components:
      - front-wing/adjuster
      - front-suspension/dampers
      - rear-suspension/dampers

  - title: "Worked example: where to spend the hybrid's energy"
    body: |
      Qualifying for the 2026 Indianapolis 500 set the engineers a problem
      that data and simulation could help to answer. On a lap spent almost
      entirely at full throttle, where should the car store energy (which is
      called **regeneration**), and where should it spend it
      (**deployment**)?

      The Series Overview's push to pass and hybrid section gives the rules,
      and the two opposite answers that teams tried. What made it an
      engineering problem was this:

      - **Last year's answer had gone.** Drivers said INDYCAR had raised the
        lowest setting for giving energy back, which ruled out the slow
        trickle used the year before.
      - **The gains were tiny.** One Driver spoke of complicated ways to
        find two hundredths of a mile an hour.
      - **They still mattered.** Another thought that getting it wrong on an
        otherwise perfect car could be the difference between third place
        and 15th.

      Teams had almost a year of extra data and simulation to work from, and
      they tried different plans in practice that week before settling on
      one.
    components:
      - hybrid-system/motor-generator
      - hybrid-system/energy-store

  - title: Watching from a distance
    body: |
      The timing stand isn't the only place where people follow the car's
      live data. The remote operations stop of the Journey explains how much
      this varies from team to team, and the timing stand explains where a
      Manufacturer's engineers work.

      It is a recent habit. A newspaper reported in 2025 that following
      telemetry from afar became common in IndyCar only in 2023.

      It only works if the data arrives. Before the 2025 Indianapolis 500, a
      chief engineer at one Manufacturer said his group was testing a more
      robust way of streaming telemetry, because it is much harder to be
      sure of getting the data from 15 cars at once.
    components:
      - electronics/data-logger
      - electronics/ecu

sources:
  - title: "NTT INDYCAR SERIES Rulebook (edition of 10 September 2026)"
    publisher: INDYCAR
    url: https://epaddock.indycar.com/docs/default-source/rules-regulations-and-policies/indycar-rulebook.pdf
  - title: "Chip Ganassi Racing × OpenAI (in Swedish)"
    publisher: OpenAI
    url: https://openai.com/sv-SE/index/chip-ganassi-racing/
  - title: "Alex Palou and Chip Ganassi Racing Are Only Getting Started With OpenAI"
    publisher: Sports Illustrated
    url: https://www.si.com/onsi/f1/alex-palou-and-chip-ganassi-racing-are-only-getting-started-with-openai
  - title: "Performance Engineer - IndyCar - Mooresville"
    publisher: Team Penske (via Motorsportjobs)
    url: https://www.motorsportjobs.com/en/job/performance-engineer-indycar
  - title: "Data and Systems Engineer - IndyCar (Team Penske job advert, closed)"
    publisher: RacerJobs
    url: https://www.racerjobs.com/jobs/633771436-data-and-systems-engineer-indycar-at-team-penske
  - title: "Inside Arrow McLaren's new secret weapon in IndyCar"
    publisher: Motorsport Week
    url: https://www.motorsportweek.com/2024/08/15/inside-arrow-mclarens-new-secret-weapon-in-indycar/
  - title: "Barry Wanser Weaves Even More Magic With Tight-Knit Palou Team"
    publisher: INDYCAR
    url: https://www.indycar.com/news/2026/09/09-11-wanser-feature
  - title: "Paddock Buzz: Hybrid Deployment Strategy Evolving at Indy"
    publisher: FOX Sports
    url: https://www.foxsports.com/articles/motor/paddock-buzz-hybrid-deployment-strategy-evolving-at-indy
  - title: "An inside look at the control center behind Honda's IndyCar racing effort"
    publisher: Los Angeles Times (via Yahoo Sports)
    url: https://ca.sports.yahoo.com/news/inside-look-control-center-behind-100000217.html
verified: false
---

An IndyCar team may measure only what the rules allow, and has about an hour
between sessions to make sense of it. This Deep Dive follows the data from the
sensors on the car to the timing stand and the engineers watching from far
away. It shows how three crews share what they learn, and works through one
real problem from the 2026 Indianapolis 500.
