import { createContext, type Dispatch, type SetStateAction } from "react";

import {
  type ProfilesPreference,
  profilesPreference,
} from "#shared/preference/profilePreference.ts";

export const profilesPrefContext = createContext<ProfilesPreference>(profilesPreference.defaults);

export const setProfilesPrefContext = createContext<Dispatch<SetStateAction<ProfilesPreference>>>(
  () => undefined,
);
