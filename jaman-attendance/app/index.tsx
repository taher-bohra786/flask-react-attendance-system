import { View, Text, StyleSheet, Platform } from "react-native";
import { useState, useEffect } from "react";

import { useRouter, useSegments } from "expo-router";

import EventCard from "../components/EventCard";
import PrimaryButton from "../components/PrimaryButton";
import ReminderBanner from "../components/ReminderBanner";

import { colors } from "../theme/colors";
import { typography } from "../theme/typography";
import { spacing } from "../theme/spacing";
import { useAuth } from "../context/AuthContext";

export default function HomeScreen() {
  const router = useRouter();
  const segments = useSegments();
  const { isLoggedIn } = useAuth();

  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const reminderMessage = "Attendance registration is open";

  useEffect(() => {
    const isOnLoginPage = segments[0] === "login";

    if (!isLoggedIn && !isOnLoginPage) {
      router.replace("/login");
      return;
    }

    if (isLoggedIn && isOnLoginPage) {
      router.replace("/");
      return;
    }

    if (isLoggedIn) {
      const API_URL =
        Platform.OS === "android"
          ? "http://10.0.2.2:5000"
          : "http://127.0.0.1:5000";

      setLoading(true);

      fetch(`${API_URL}/api/events/next`)
        .then((res) => {
          if (!res.ok) throw new Error("Network error");
          return res.json();
        })
        .then((data) => {
          setEvent(data);
          setLoading(false);
        })
        .catch((err) => {
          console.log("Fetch error:", err);
          setLoading(false);
        });
    }
  }, [isLoggedIn, segments]);


  // Prevent flashing before redirect
  if (!isLoggedIn) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ReminderBanner message={reminderMessage} />

      <Text style={styles.header}>Next Event</Text>

      {loading ? (
        <Text>Loading event...</Text>
      ) : event ? (
        <EventCard event={event} />
      ) : (
        <Text>Failed to load event</Text>
      )}

      <PrimaryButton
        title="Register Attendance"
        onPress={() => router.push("/attendance")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: "center",
  },
  header: {
    ...typography.heading,
    color: colors.primary,
    marginBottom: spacing.md,
  },
});
