import { View, Text, StyleSheet, TouchableOpacity, Platform, Alert } from "react-native";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { colors } from "../theme/colors";
import { typography } from "../theme/typography";
import { spacing } from "../theme/spacing";
import { nextEvent } from "../data/events";
import { familyMembers } from "../data/family";

export default function AttendanceScreen() {
  const { token } = useAuth();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const toggleMember = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const count = selectedIds.length;

  const handleSubmit = async () => {
    if (!token) {
      Alert.alert("Error", "You are not authenticated.");
      return;
    }

    if (count === 0) {
      Alert.alert("Error", "Please select at least one member.");
      return;
    }

    const API_URL =
      Platform.OS === "android"
        ? "http://10.0.2.2:5000"
        : "http://127.0.0.1:5000";

    try {
      setSubmitting(true);

      const response = await fetch(`${API_URL}/api/attendance/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          members: selectedIds,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submission failed");
      }

      alert(`Success: ${data.message}`);
      setSelectedIds([]); // Reset selection
    } catch (error: any) {
      console.log("Submit error:", error);
      Alert.alert("Error", error.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Event Info */}
      <View style={styles.card}>
        <Text style={styles.eventTitle}>{nextEvent.name}</Text>
        <Text style={styles.eventDate}>{nextEvent.hijriDate}</Text>
        <Text style={styles.eventDate}>{nextEvent.gregorianDate}</Text>
        <Text style={styles.venue}>📍 {nextEvent.venue}</Text>
      </View>

      {/* Family Selection */}
      <Text style={styles.label}>Select Family Members</Text>

      <View style={styles.card}>
        {familyMembers.map((member) => {
          const isSelected = selectedIds.includes(member.id);

          return (
            <TouchableOpacity
              key={member.id}
              style={styles.memberRow}
              onPress={() => toggleMember(member.id)}
            >
              <Text style={styles.memberName}>{member.name}</Text>

              <View
                style={[
                  styles.checkbox,
                  isSelected && styles.checkboxSelected,
                ]}
              >
                {isSelected && <Text style={styles.check}>✓</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.countText}>
        Total Selected: {count}
      </Text>

      {/* Submit */}
      <TouchableOpacity
        style={[styles.button, submitting && { opacity: 0.6 }]}
        onPress={handleSubmit}
        disabled={submitting}
      >
        <Text style={styles.buttonText}>
          {submitting ? "Submitting..." : "Submit Attendance"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },

  card: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: 16,
    marginBottom: spacing.lg,
    elevation: 3,
  },

  eventTitle: {
    ...typography.subheading,
    color: colors.primary,
    marginBottom: spacing.xs,
  },

  eventDate: {
    ...typography.body,
    color: colors.text,
  },

  venue: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.sm,
  },

  label: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.sm,
  },

  memberRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  memberName: {
    ...typography.body,
    color: colors.text,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxSelected: {
    backgroundColor: colors.primary,
  },

  check: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },

  countText: {
    ...typography.body,
    color: colors.primary,
    textAlign: "center",
    marginBottom: spacing.md,
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: 14,
  },

  buttonText: {
    color: colors.white,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
