import { createHashRouter } from "react-router";

import Profiles from "./pages/preferences/profiles";
import PreferenceLayout from "./pages/preferences/_PreferenceLayout";
import Appearance from "./pages/preferences/appearance";
import ProxyServer from "./pages/preferences/proxy-server";
import AboutPage from "./pages/about/Page";
import { aboutLoader } from "./pages/about/loader";

const router = createHashRouter([
  {
    path: "/about",
    Component: AboutPage,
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
