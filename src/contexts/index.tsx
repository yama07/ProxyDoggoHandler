import { AppearancePrefProvider } from "./AppearancePrefProvider";
import { ProfilesPrefProvider } from "./ProfilesPrefProvider";
import { ProxyPrefProvider } from "./ProxyPrefProvider";

type Props = {
  children: React.ReactNode;
};

export const PreferenceProvider: React.FC<Props> = ({ children }) => {
  return (
    <AppearancePrefProvider>
      <ProxyPrefProvider>
        <ProfilesPrefProvider>{children}</ProfilesPrefProvider>
      </ProxyPrefProvider>
    </AppearancePrefProvider>
  );
};
