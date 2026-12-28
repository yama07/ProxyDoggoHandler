import { createContext, type Dispatch, type SetStateAction } from "react";

import {
  type AppearancePreference,
  appearancePreference,
} from "#shared/preference/appearancePreference.ts";

export const appearancePrefContext = createContext<AppearancePreference>(
  appearancePreference.defaults,
);

export const setAppearancePrefContext = createContext<
  Dispatch<SetStateAction<AppearancePreference>>
>(() => undefined);
