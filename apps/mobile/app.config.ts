import type { ExpoConfig } from "expo/config";
import { appIdentity } from "./src/config/app-identity.ts";
import { iosUrlScheme, parseBuildEnv } from "./src/config/build-config.ts";

// Every environment specific value comes from the build environment, never from source. A missing or
// malformed value stops the build here with an error that names the variable.
const runtime = parseBuildEnv(process.env);
const identity = appIdentity(runtime.profile);

const config: ExpoConfig = {
  name: identity.name,
  owner: "gammalabss-team",
  slug: "gym-management",
  version: "0.0.0",
  orientation: "portrait",
  userInterfaceStyle: "automatic",
  ios: { bundleIdentifier: identity.appId },
  android: { package: identity.appId },
  // Without client ids (development) there is no scheme to register, and the plugin would demand Firebase files.
  plugins:
    runtime.googleClientIds === null
      ? []
      : [
          [
            "@react-native-google-signin/google-signin",
            { iosUrlScheme: iosUrlScheme(runtime.googleClientIds.ios) },
          ],
        ],
  extra: {
    // Public id that links builds to the Expo project, not a secret.
    eas: { projectId: "1836e0b6-37ce-4c59-81b8-7a5a736b10fa" },
    profile: runtime.profile,
    apiUrl: runtime.apiUrl,
    googleIosClientId: runtime.googleClientIds?.ios,
    googleWebClientId: runtime.googleClientIds?.web,
  },
};

export default config;
