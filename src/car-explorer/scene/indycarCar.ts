// The IndyCar Reference Car, in its superspeedway setup: which Assemblies
// and Components it is built from, and where each moves when the car is
// exploded or an Assembly is opened.
import {
  buildIndycarFrontEndplates,
  buildIndycarFrontMainplane,
  buildIndycarRearEndplates,
  buildIndycarRearMainplane,
  buildIndycarRearWingAdjuster,
  buildIndycarRearWingPillars,
  buildIndycarUnderwingDeck,
  buildIndycarUnderwingFlap,
  buildIndycarUnderwingTunnels,
} from "./indycarAero.ts";
import {
  buildAeroscreenCoolingInlets,
  buildAeroscreenFrame,
  buildAeroscreenScreen,
  buildAeroscreenTearOffs,
} from "./indycarAeroscreen.ts";
import {
  buildIndycarEngineCover,
  buildIndycarHeadrest,
  buildIndycarMirrors,
  buildIndycarMonocoque,
  buildIndycarNose,
  buildIndycarRadiators,
  buildIndycarRearAttenuator,
  buildIndycarRollHoop,
  buildIndycarSidepods,
  buildIndycarTyreRampFlaps,
  buildIndycarTyreRamps,
} from "./indycarBody.ts";
import {
  buildIndycarBackingPlates,
  buildIndycarDriveshafts,
  buildIndycarFrontPushrods,
  buildIndycarFrontUprights,
  buildIndycarFrontWishbones,
  buildIndycarRearPushrods,
  buildIndycarRearUprights,
  buildIndycarRearWishbones,
  buildIndycarSteeringWheel,
  buildIndycarToeLinks,
  buildIndycarTrackRods,
  buildIndycarWheelRestraints,
  fiveTwinSpokes,
  indycarWheels,
} from "./indycarRunning.ts";
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildBrakeDiscs,
  buildCallipers,
  buildRims,
  buildTyres,
  buildWheelNuts,
} from "./running.ts";

/**
 * The IndyCar Reference Car's Assemblies. The car has its full outer shape,
 * but only some Assemblies have content; the others are marked
 * `awaitingContent`. To finish one, write its content file, match its
 * Components here to the content and delete its `awaitingContent` line.
 * `content.test.ts` checks the rest match the content.
 */
export const indycarAssemblyModels: readonly AssemblyModel[] = [
  {
    id: "indycar/aeroscreen",
    explode: [0.1, 1.05, 0],
    components: [
      { id: "screen", build: buildAeroscreenScreen, open: [0.15, 0.3, 0] },
      { id: "frame", build: buildAeroscreenFrame, open: [0, 0, 0] },
      { id: "tear-offs", build: buildAeroscreenTearOffs, open: [0.5, 0.42, 0] },
      {
        id: "cooling-inlets",
        build: buildAeroscreenCoolingInlets,
        open: [0.35, -0.12, 0],
      },
    ],
  },
  {
    id: "indycar/rear-wing",
    explode: [-0.75, 0.6, 0],
    components: [
      { id: "mainplane", build: buildIndycarRearMainplane, open: [0, 0.2, 0] },
      {
        id: "endplates",
        build: buildIndycarRearEndplates,
        open: [0, 0.05, 0],
        spread: 0.25,
      },
      { id: "pillars", build: buildIndycarRearWingPillars, open: [0, -0.1, 0] },
      {
        id: "adjuster",
        build: buildIndycarRearWingAdjuster,
        open: [-0.35, 0, 0],
      },
    ],
  },
  {
    id: "indycar/wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.7,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(indycarWheels, m),
        open: [0, 0, 0],
        spread: 0.4,
      },
      {
        id: "wheels",
        build: (m) => [
          ...buildRims(indycarWheels, fiveTwinSpokes, m),
          ...buildWheelNuts(indycarWheels, m),
        ],
        open: [0, 0, 0],
        spread: 0.05,
      },
      {
        id: "wheel-restraints",
        build: buildIndycarWheelRestraints,
        open: [0, 0.12, 0],
      },
    ],
  },
  {
    id: "indycar/front-wing",
    awaitingContent: true,
    explode: [0.45, 0.2, 0],
    components: [
      { id: "mainplane", build: buildIndycarFrontMainplane, open: [0, 0, 0] },
      { id: "endplates", build: buildIndycarFrontEndplates, open: [0, 0.2, 0] },
    ],
  },
  {
    id: "indycar/underwing",
    awaitingContent: true,
    explode: [0, 0, 0],
    components: [
      { id: "deck", build: buildIndycarUnderwingDeck, open: [0, 0, 0] },
      {
        id: "tunnels",
        build: buildIndycarUnderwingTunnels,
        open: [-0.4, 0, 0],
      },
      {
        id: "trailing-edge-flap",
        build: buildIndycarUnderwingFlap,
        open: [-0.6, 0.1, 0],
      },
    ],
  },
  {
    id: "indycar/survival-cell",
    awaitingContent: true,
    explode: [0, 0.4, 0],
    components: [
      { id: "monocoque", build: buildIndycarMonocoque, open: [0, 0, 0] },
      { id: "nose", build: buildIndycarNose, open: [0.4, 0, 0] },
      { id: "roll-hoop", build: buildIndycarRollHoop, open: [0, 0.3, 0] },
      { id: "headrest", build: buildIndycarHeadrest, open: [0, 0.4, 0] },
      {
        id: "rear-attenuator",
        build: buildIndycarRearAttenuator,
        open: [-0.4, 0, 0],
      },
    ],
  },
  {
    id: "indycar/bodywork",
    awaitingContent: true,
    explode: [-0.25, 0.75, 0],
    spread: 0.35,
    components: [
      { id: "engine-cover", build: buildIndycarEngineCover, open: [0, 0.2, 0] },
      {
        id: "sidepods",
        build: buildIndycarSidepods,
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "tyre-ramps",
        build: buildIndycarTyreRamps,
        open: [-0.2, 0.1, 0],
        spread: 0.5,
      },
      {
        id: "tyre-ramp-flaps",
        build: buildIndycarTyreRampFlaps,
        open: [-0.2, 0.35, 0],
        spread: 0.5,
      },
      {
        id: "mirrors",
        build: buildIndycarMirrors,
        open: [0.2, 0.2, 0],
        spread: 0.3,
      },
    ],
  },
  {
    id: "indycar/cooling",
    awaitingContent: true,
    explode: [0.1, 0.35, 0],
    spread: 0.35,
    components: [
      { id: "radiators", build: buildIndycarRadiators, open: [0, 0, 0] },
    ],
  },
  {
    id: "indycar/front-suspension",
    awaitingContent: true,
    explode: [0.3, 0.35, 0],
    spread: 0.3,
    components: [
      { id: "wishbones", build: buildIndycarFrontWishbones, open: [0, 0, 0] },
      { id: "pushrods", build: buildIndycarFrontPushrods, open: [0, 0.2, 0] },
      {
        id: "uprights-and-hubs",
        build: buildIndycarFrontUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "indycar/rear-suspension",
    awaitingContent: true,
    explode: [-0.3, 0.35, 0],
    spread: 0.3,
    components: [
      { id: "wishbones", build: buildIndycarRearWishbones, open: [0, 0, 0] },
      { id: "pushrods", build: buildIndycarRearPushrods, open: [0, 0.2, 0] },
      { id: "toe-links", build: buildIndycarToeLinks, open: [-0.2, 0, 0] },
      {
        id: "uprights-and-hubs",
        build: buildIndycarRearUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "indycar/gearbox",
    awaitingContent: true,
    explode: [-0.5, 0.2, 0],
    spread: 0.15,
    components: [
      { id: "driveshafts", build: buildIndycarDriveshafts, open: [0, 0, 0] },
    ],
  },
  {
    id: "indycar/steering",
    awaitingContent: true,
    explode: [0.4, 0.85, 0],
    components: [
      {
        id: "steering-wheel",
        build: buildIndycarSteeringWheel,
        open: [0, 0.2, 0],
      },
      { id: "steering-arms", build: buildIndycarTrackRods, open: [0.2, 0, 0] },
    ],
  },
  {
    id: "indycar/brakes",
    awaitingContent: true,
    explode: [0, 0, 0],
    spread: 0.35,
    components: [
      {
        id: "discs",
        build: (m) => buildBrakeDiscs(indycarWheels, m),
        open: [0, 0, 0],
      },
      {
        id: "calipers",
        build: (m) => buildCallipers(indycarWheels, m),
        open: [0, 0.1, 0],
      },
      {
        id: "backing-plates",
        build: buildIndycarBackingPlates,
        open: [0, 0, 0],
      },
    ],
  },
];
