---
title: Data and performance engineering
subject: data-performance-engineering
locations: [garage, pit-box, remote-operations, race-shop]
sections:
  - title: Where the data comes from
    body: |
      Every Next Gen car runs the same electronics. The engine control unit
      (ECU) is the car's brain: it controls the engine, manages the car's
      data and communications, and sends live information to the display in
      front of the Driver. It is a single-source part, and a new generation
      of it ran on every car for the first time in May 2026. You can see it
      in the Car Explorer's electronics.

      The big difference from Formula 1 is who gets to see the data. In
      Formula 1, a car's telemetry goes to its own team, and the FIA can see
      it too. In the NASCAR Cup Series, every team can also see a set of
      data from **every other car**, live, during the race. A unit under the
      rear window records each car's speed, engine rpm, throttle, brake and
      steering, and the line it takes around the track. Teams have been able
      to see each other's data like this since 2018.

      So a NASCAR Cup Series team can lay its Driver's throttle and brake
      traces over a rival's and see where the rival is faster. One Crew
      Chief has said that, looking at another car's data, you can tell where
      it is better within seconds, and that with everyone in the same car
      and seeing the same data, the gaps between cars have become tiny.

      Not everyone likes it. Some drivers say it hands a rival years of
      learning on a sheet of paper. In 2025 one driver argued that a team
      should only see its own teammates' data, or, so that single-car teams
      still had something to compare with, the data of the other teams of
      its manufacturer. Within a
      manufacturer, or between teams with a technical alliance, teams share
      far more than the common set, up to all of their technical data.
    components:
      - electronics/ecu
      - electronics/engine-interface-unit
      - cockpit/display
      - steering/steering-wheel

  - title: Loop data
    body: |
      A second stream of data comes from the track itself. Each car carries
      a transponder with its own signal, and wire **scoring loops** are
      buried in the track and in pit road. As a car crosses a loop, the loop
      records the moment it passed. That record of when every car crossed
      every loop is called **loop data**.

      Because NASCAR knows the distance between each pair of loops, it can
      work out each car's average speed between them. This is how pit road
      speed is policed: a car whose average speed over any stretch of pit
      road between two loops is over the limit gets a speeding penalty (the
      Series Overview's pit stops section explains the limit and the
      penalties). Loop data also shows where each car is on track and
      against the cars around it.

  - title: Measuring single-source parts
    body: |
      About 85% of a Next Gen car is built from parts every team buys from
      the same suppliers, each meant to be identical on every car. Small
      differences remain, though, and finding them is now a large part of
      performance engineering. This is **metrology**: measuring parts
      precisely.

      One team described its metrology lab at the race shop in 2025. Robotic
      measuring arms and laser scanners measure parts to ten-thousandths of
      an inch, from a wheel stud to the whole car, and build a 3D model of
      each one. A robot can take parts from a shelf, scan them and sort them
      with nobody standing over it.

      The measurements go straight into the team's database, and from there
      into its simulation. The race engineers can then pick parts from the
      database and put a car together virtually before it is built for real.
      Quality control looks at the spread of measurements for each kind of
      part. A part far from the rest is checked: is it faulty, or just
      different? Sometimes a different part turns out to be useful, and the
      team chooses to fit it for a particular event.

      In Formula 1, a team designs and makes most of its own car, so its
      engineers find performance by changing the design. A NASCAR Cup
      Series team mostly can't, so it finds performance by measuring,
      choosing and matching the parts it is given.
    components:
      - chassis/centre-section
      - wheels-and-tyres/wheels
      - front-suspension/control-arms
      - rear-suspension/control-arms

  - title: Test-car data
    body: |
      Test cars carry far more sensors than the data shared on race day.
      One team described its test car in 2024: at least a thousand channels
      for each wheel, measuring brake pressure, the speed and temperature of each wheel, surface and
      bolt temperatures, tyre pressure and much more.

      Teams can hardly test, so these runs are precious. The data feeds the
      team's models of the car and its tyres, which engineers and drivers
      then use in the simulator to work out set-ups before each race. The
      same team checks its simulator against the real car by driving last
      race's car in the simulator and comparing it with last race's data:
      lap times, lines, and how the Driver used the throttle, brake and
      steering.
    components:
      - brakes/rotors
      - brakes/callipers
      - wheels-and-tyres/tyres
      - wheels-and-tyres/wheels

  - title: Race day on the pit box and in the war room
    body: |
      Before the weekend, the Race Engineer and Crew Chief agree a baseline
      set-up and a run plan. One driver described the baseline as starting
      about a week and a half to two weeks before the race, then changing as
      the simulation work goes on. At the track, practice is short (the
      Series Overview's race weekend section explains it), so the Race
      Engineer has to combine the data, the Driver's feedback, the tyres and
      what the mechanics see into set-up changes quickly. Once the cars are
      impounded after qualifying, only limited changes are allowed.

      During the race, engineers at the track and in the **war room** at the
      race shop watch the data, their own car's and their rivals', and work
      out the options. The war room's job is to give the Crew Chief the
      facts. As one Crew Chief put it in 2026, he doesn't want anybody
      telling him what to do; he wants the numbers: what has happened
      before, what the winner did, what the percentages are. The war room
      page tells the story of one such call. The Crew Chief on the pit box
      still makes the decision.

      This is the same split as Formula 1's pit wall and remote operations
      room. On the pit box, though, one person, the Crew Chief, both talks
      to the Driver and makes the strategy calls.

  - title: The debrief and the next race
    body: |
      After a session or a race comes the **debrief**: engineers go back
      over what happened, check the Driver's feedback against the data, and
      decide what to change. A NASCAR Cup Series team's job posting in December 2026
      describes the Race Engineer leading these engineering reviews after
      each event, writing down what was learned and what is still unknown,
      and turning it into priorities for the next races. It also asks the
      engineer to keep accurate records of the set-up and every change, so
      that the analysis matches the car that actually ran.

      Back at the race shop, performance engineers support the race
      engineers. One team's technology director, a former Crew Chief,
      described in 2026 a performance group of race engineers and software
      engineers, and years spent building a database of the team's
      information so that AI tools can search it and suggest
      optimisations.

      Data hasn't replaced the people. With every team in the same car and
      able to see each other's data, the edge comes from understanding the
      data better, choosing better parts and set-ups, and making better
      calls on race day.
sources:
  - title: "Powering first NASCAR race with next-generation electronics platform"
    publisher: Motion Applied
    url: https://motionapplied.com/news/powering-first-nascar-race-with-next-generation-electronics-platform/
  - title: "Do competing NASCAR teams share information? JGR weighs in (December 2024)"
    publisher: Sportskeeda
    url: https://www.sportskeeda.com/nascar/do-competing-nascar-teams-share-information-jgr-weighs
  - title: "“It just makes it hard”: Kyle Busch’s crew chief deems SMT data as a factor in lack of racing excitement in NASCAR (June 2024)"
    publisher: Sportskeeda
    url: https://www.sportskeeda.com/nascar/news-it-just-makes-hard-kyle-busch-s-crew-chief-deems-smt-data-factor-lack-racing-excitement-nascar
  - title: "Ryan Blaney Lets Out His Frustration Against NASCAR’s Absurd Technology Rule (November 2025)"
    publisher: EssentiallySports (via AOL)
    url: https://www.aol.com/articles/ryan-blaney-lets-frustration-against-004014657.html
  - title: "Denny Hamlin explains how 23XI is beating JGR with their own data"
    publisher: Motorsport.com
    url: https://www.motorsport.com/nascar-cup/news/denny-hamlin-explains-how-23xi-is-beating-jgr-with-their-own-data-/10807820/
  - title: "“Something Is Missing With Toyota”- Insider Reveals Surprising War-Room Detail That Separates HMS From JGR & 23XI"
    publisher: EssentiallySports
    url: https://www.essentiallysports.com/nascar-news-something-is-missing-with-toyota-insider-reveals-surprising-war-room-detail-that-separates-hms-from-jgr-23xi/
  - title: "FIA 2026 F1 Regulations – Section C: Technical (Issue 17)"
    publisher: FIA
    url: https://api.fia.com/system/files/documents/fia_2026_f1_regulations_-_section_c_technical_-_iss_17_-_2026-04-28.pdf
  - title: "The insider’s guide to… The Pit Wall"
    publisher: Formula 1
    url: https://www.formula1.com/en/latest/article/the-insiders-guide-to-the-pit-wall.CFwHwjTcLNO5Gf4B3Dy4o
  - title: "How McLaren uses high-tech to make race-deciding strategy calls"
    publisher: Autosport
    url: https://www.autosport.com/f1/news/how-mclaren-uses-high-tech-to-make-race-deciding-strategy-calls/10387019/
  - title: "Insider’s guide: Who does what in an F1 team?"
    publisher: Motorsport.com
    url: https://www.motorsport.com/f1/news/insiders-guide-f1-team-who-does-what/8025042/
  - title: Watch Out for Speeding Penalties at Bristol
    publisher: Building Speed
    url: https://buildingspeed.org/2026/04/10/watch-out-for-speeding-penalties-at-bristol/
  - title: "Dr. Diandra: What loop data can — and can’t — tell us about passing (2022)"
    publisher: NBC Sports
    url: https://www.nbcsports.com/nascar/news/dr-diandra-loop-data-passing-kyle-larson-chase-elliott-brad-keselowski-denny-hamlin-brad-keselowski
  - title: Hendrick Motorsports unveils Hexagon Metrology Lab
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2025/02/08/hendrick-motorsports-unveils-hexagon-metrology-lab/
  - title: "A peek behind the curtain: Inside the simulation world of 23XI Racing"
    publisher: NASCAR
    url: https://www.nascar.com/news-media/2024/08/09/a-peek-behind-the-curtain-inside-the-simulation-world-23xi-racing/
  - title: "Chase Elliott’s Crew Chief Comes Clean on Agonising Fear Behind Winning Calls"
    publisher: Yahoo Sports
    url: https://sports.yahoo.com/articles/chase-elliott-crew-chief-comes-020140861.html
  - title: "Lead Race Engineer, NASCAR Cup Team"
    publisher: "Richard Childress Racing (via Racer Jobs)"
    url: https://www.racerjobs.com/jobs/656651523-lead-race-engineer-nascar-cup-team-at-rcr-enterprises-llc
  - title: "Phil Surgen talks AI in NASCAR and his new role at Trackhouse"
    publisher: Motorsport.com
    url: https://au.motorsport.com/nascar-cup/news/phil-surgen-talks-ai-in-nascar-and-his-new-trackhouse-role-for-2026/10796300/
verified: false
---

A NASCAR Cup Series team races the same car as everyone else, and sees much
of everyone else's data. This Deep Dive follows the data from the car's shared
electronics and the timing loops in the track, through the measuring of
single-source parts and test-car data at the race shop, to race day on the
pit box and in the war room, and the debrief that starts the next race.
