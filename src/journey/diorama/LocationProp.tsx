import type { ComponentType } from "react";
import {
  F1Cockpit,
  F1Ecosystem,
  F1Factory,
  F1Garage,
  F1PitWall,
  F1RemoteOperations,
} from "./F1Props.tsx";
import {
  IndycarEcosystem,
  IndycarRaceShop,
  IndycarRemoteOperations,
} from "./IndycarHomeProps.tsx";
import { IndycarCockpit, IndycarGarage } from "./IndycarProps.tsx";
import { IndycarSpotterStand, IndycarTimingStand } from "./IndycarStands.tsx";
import {
  hasLocationProp,
  MissingLocationPropError,
  type PropLocationId,
} from "./locationProps.ts";
import {
  NascarCupCockpit,
  NascarCupEcosystem,
  NascarCupGarage,
  NascarCupPitBox,
  NascarCupRaceShop,
  NascarCupRemoteOperations,
  NascarCupSpotterStand,
} from "./NascarCupProps.tsx";
import {
  WecCockpit,
  WecDriverRoom,
  WecEcosystem,
  WecEngineeringOffice,
  WecFactory,
  WecGarage,
  WecPitWall,
  WecRemoteOperations,
} from "./WecProps.tsx";

const props: Readonly<Record<PropLocationId, ComponentType>> = {
  "f1/cockpit": F1Cockpit,
  "f1/garage": F1Garage,
  "f1/pit-wall": F1PitWall,
  "f1/remote-operations": F1RemoteOperations,
  "f1/factory": F1Factory,
  "f1/ecosystem": F1Ecosystem,
  "indycar/cockpit": IndycarCockpit,
  "indycar/garage": IndycarGarage,
  "indycar/timing-stand": IndycarTimingStand,
  "indycar/spotter-stand": IndycarSpotterStand,
  "indycar/remote-operations": IndycarRemoteOperations,
  "indycar/race-shop": IndycarRaceShop,
  "indycar/ecosystem": IndycarEcosystem,
  "nascar-cup/cockpit": NascarCupCockpit,
  "nascar-cup/garage": NascarCupGarage,
  "nascar-cup/pit-box": NascarCupPitBox,
  "nascar-cup/spotter-stand": NascarCupSpotterStand,
  "nascar-cup/remote-operations": NascarCupRemoteOperations,
  "nascar-cup/race-shop": NascarCupRaceShop,
  "nascar-cup/ecosystem": NascarCupEcosystem,
  "wec/cockpit": WecCockpit,
  "wec/garage": WecGarage,
  "wec/pit-wall": WecPitWall,
  "wec/engineering-office": WecEngineeringOffice,
  "wec/driver-room": WecDriverRoom,
  "wec/remote-operations": WecRemoteOperations,
  "wec/factory": WecFactory,
  "wec/ecosystem": WecEcosystem,
};

/**
 * The diorama prop for a Location, by its catalogue ID. The content check
 * makes sure every Location has one, so a miss is a bug.
 */
export function LocationProp({ locationId }: { locationId: string }) {
  if (!hasLocationProp(locationId)) {
    throw new MissingLocationPropError(locationId);
  }
  const Prop = props[locationId];
  return <Prop />;
}
