import { createContext, type Dispatch, type SetStateAction } from "react";

import { type ProxyPreference, proxyPreference } from "#shared/preference/proxyPreference.ts";

export const proxyPrefContext = createContext<ProxyPreference>(proxyPreference.defaults);

export const setProxyPrefContext = createContext<Dispatch<SetStateAction<ProxyPreference>>>(
  () => undefined,
);
