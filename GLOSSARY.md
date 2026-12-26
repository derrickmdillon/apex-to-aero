# Apex to Aero

A 3D learning app that teaches motorsport terminology, how each racing series works, how race teams are organised, and what goes into each type of race car.

## Racing structure

**Series**:
An organised racing competition with its own rules, calendar and title, such as Formula 1, IndyCar, the NASCAR Cup Series, WEC or IMSA. Always use the series' full name; "NASCAR" alone means the sanctioning body, and so does "INDYCAR" in capitals; the series is the IndyCar Series, or IndyCar for short.
_Avoid_: Championship, category

**Class**:
A category of car that races within a series under its own technical rules, such as Hypercar and LMGT3 in WEC, or GTP, GTD Pro and GTD in IMSA. Single-class series (F1, IndyCar, NASCAR Cup) have exactly one.
_Avoid_: Category, division

**Regulation Era**:
The period of technical and sporting rules that the content describes for a series. Every series is described as of a stated era (2026 for now).
_Avoid_: Season (when meaning the rule set)

**Series Overview**:
The short introduction at the start of each journey that explains how a series runs: the race weekend format, points and pit stop rules.
_Avoid_: Rules course, rulebook

## Ecosystem

**Ecosystem**:
Every organisation outside a team that shapes how it competes: the sanctioning body, manufacturers and suppliers.
_Avoid_: Industry, paddock

**Sanctioning Body**:
An organisation that writes or enforces a series' rules, such as the FIA for Formula 1 or NASCAR for the NASCAR Cup Series. A series may have more than one: they may write its rules jointly, such as the FIA and the ACO for WEC, or split the work, such as INDYCAR, which writes the IndyCar Series' rules, and INDYCAR Officiating, which enforces them.
_Avoid_: Governing body, organiser, regulator

**Manufacturer**:
A car or engine maker that supplies or backs teams, such as a power unit maker in Formula 1 or Ford, Chevrolet and Toyota in NASCAR. In endurance racing a manufacturer may run its own factory team in the prototype class while selling GT3 cars to customer teams.
_Avoid_: OEM, brand

**Supplier**:
A company that provides parts, data, software or services to teams or a series, such as tyres, timing or telemetry. Makers of a car's chassis or standard hybrid parts, such as the LMDh chassis builders, are suppliers, not manufacturers.
_Avoid_: Vendor, partner

## Team structure

**Archetypal Team**:
A typical team for a series, used to explain how teams are structured. Each series has one. In a multi-class series it enters a car in more than one class, such as a Hypercar and an LMGT3 car in WEC. Real teams appear only as side examples.
_Avoid_: Real team, example team

**Role**:
A person's job within a team of one series, such as Driver, Race Engineer or Strategist. A role may link to comparable roles in other series (an F1 Race Engineer is comparable to a NASCAR Crew Chief), but is never shared between series. Someone who works beside a team but for another organisation, such as a manufacturer's engine engineer in IndyCar, does not hold a role; they are taught through that organisation in the ecosystem.
_Avoid_: Position, job title

**Department**:
A group of roles that share one engineering or operational responsibility, such as Aerodynamics, Vehicle Dynamics or Race Operations.
_Avoid_: Team (when meaning a sub-group), group, function

**Location**:
A place where a team's work happens, such as the cockpit, garage, pit wall, timing stand, spotter stand, remote operations room, factory or race shop. Each series has its own locations, because the places differ (an F1 team works from a pit wall, a NASCAR Cup Series team from a pit box and a spotter stand).
_Avoid_: Area, scene, room

## The car

**Reference Car**:
A stylised, unbranded car that represents one or more classes of a series (in IMSA, GTD Pro and GTD share one), used to teach its parts. It is never a replica of a real team's car.
_Avoid_: Model, replica

**Assembly**:
A major, top-level part of a reference car, such as the floor, power unit or front suspension. Each assembly is owned by exactly one department.
_Avoid_: System, module, part

**Car Explorer**:
The exploded 3D view of a reference car, where a learner opens each assembly and its components.
_Avoid_: Car viewer, BOM viewer

**Component**:
A part within an assembly, such as a wishbone within the front suspension.
_Avoid_: Part, piece, sub-assembly

**Lifing**:
Tracking how much use a component may see (distance, sessions or cycles) before it must be inspected, serviced or replaced, and how much it has used so far. Some series also cap how many of a component a team may use per season.
_Avoid_: Part life, mileage, wear

## Learning content

**Learner**:
The person using the app to learn.
_Avoid_: User, student, fan

**Journey**:
The guided path a learner follows through one series: the series overview, then outward through that series' locations, from the car to the track, then the team's home base, then the ecosystem, meeting roles and departments along the way. Each series has its own journey. The locations differ, but every journey moves outward in the same order.
_Avoid_: Course, tour, tutorial

**Deep Dive**:
An optional, in-depth branch off a journey at the location (or locations) where its topic happens, covering one topic in detail, such as strategy at the pit wall or simulation at the factory. The learner returns to the same place in the journey afterwards.
_Avoid_: Module, side quest, chapter, advanced lesson, bonus content

**Term**:
A single item of motorsport jargon with a learner-facing definition.
_Avoid_: Glossary entry, word

**Dictionary**:
The searchable collection of every term in the app.
_Avoid_: Glossary (reserved for this file)

**Verified**:
Content whose cited source has been checked and confirmed by a person. Content that isn't verified is shown as unconfirmed.
_Avoid_: Approved, reviewed
