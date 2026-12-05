// PROTOTYPE: placeholder stage text, not cited content.
export type StageKey =
  "cockpit" | "garage" | "pit-wall" | "remote-ops" | "factory" | "ecosystem";

export type Stage = {
  key: StageKey;
  title: string;
  blurb: string;
  roles: string[];
};

export const stages: [Stage, ...Stage[]] = [
  {
    key: "cockpit",
    title: "Cockpit",
    blurb: "Where the Driver works, talking to one engineer on the radio.",
    roles: ["Driver", "Race Engineer"],
  },
  {
    key: "garage",
    title: "Garage",
    blurb: "Mechanics prepare the car and change its set-up between sessions.",
    roles: ["No. 1 Mechanic", "Mechanic", "Tyre Technician"],
  },
  {
    key: "pit-wall",
    title: "Pit Wall",
    blurb: "Engineers watch timing and data and call the strategy.",
    roles: ["Strategist", "Team Manager", "Sporting Director"],
  },
  {
    key: "remote-ops",
    title: "Remote Operations",
    blurb:
      "Engineers back at base analyse data live, alongside the trackside crew.",
    roles: ["Performance Engineer", "Data Engineer"],
  },
  {
    key: "factory",
    title: "Factory",
    blurb: "Design, manufacture, simulation and the wind tunnel.",
    roles: ["Aerodynamicist", "Simulator Driver", "Designer"],
  },
  {
    key: "ecosystem",
    title: "Ecosystem",
    blurb:
      "The Sanctioning Body, Manufacturers and Suppliers around every team.",
    roles: ["Sanctioning Body", "Manufacturer", "Supplier"],
  },
];
