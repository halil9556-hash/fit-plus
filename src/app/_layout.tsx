import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Theme } from "../constants/theme";
import { AuthProvider } from "../context/AuthContext";
import { JournalProvider } from "../context/JournalContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <JournalProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Theme.colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
        </Stack>
      </JournalProvider>
    </AuthProvider>
  );
}
