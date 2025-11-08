export default {
  expo: {
    name: "TripStack",
    slug: "tripstack",
    scheme: "tripstack",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    ios: { supportsTablet: true, bundleIdentifier: "com.tripstack.app" },
    android: { package: "com.tripstack.app" },
    extra: {
      apiUrl: process.env.EXPO_PUBLIC_API_URL
    }
  }
};
