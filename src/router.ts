import { createHashRouter } from "react-router";

import Profiles from "./pages/preferences/profiles";
import PreferenceLayout from "./pages/preferences/_PreferenceLayout";
import Appearance from "./pages/preferences/appearance";
import ProxyServer from "./pages/preferences/proxy-server";
import About from "./pages/about";
import { aboutLoader } from "./loaders/about-loader";

const router = createHashRouter([
  {
    path: "/about",
    Component: About,
    loader: aboutLoader,
    HydrateFallback: () => null,
  },
  {
    path: "/preferences",
    Component: PreferenceLayout,
    children: [
      { path: "profiles", Component: Profiles },
      { path: "appearance", Component: Appearance },
      { path: "proxy-server", Component: ProxyServer },
    ],
  },
]);

export default router;
