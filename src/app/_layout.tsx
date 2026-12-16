import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Theme } from "../constants/theme";
import { AuthProvider } from "../context/AuthContext";
import { ForumProvider } from "../context/ForumContext";
import { JournalProvider } from "../context/JournalContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <JournalProvider>
        <ForumProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Theme.colors.background },
            }}
          >
            <Stack.Screen name="(tabs)" />
          </Stack>
        </ForumProvider>
      </JournalProvider>
    </AuthProvider>
  );
}
