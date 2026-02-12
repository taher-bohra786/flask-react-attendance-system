import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { typography } from "../theme/typography";
import { spacing } from "../theme/spacing";


type Props = {
  event: {
    name: string;
    hijriDate: string;
    gregorianDate: string;
    venue: string;
  };
};

export default function EventCard({ event }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{event.name}</Text>

      <Text style={styles.date}>{event.hijriDate}</Text>
      <Text style={styles.date}>{event.gregorianDate}</Text>

      <View style={styles.divider} />

      <Text style={styles.venue}>📍 {event.venue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
  ...typography.subheading,
  color: colors.primary,
  marginBottom: spacing.xs,
},
date: {
  ...typography.body,
  color: colors.text,
},
venue: {
  ...typography.body,
  color: colors.muted,
},
divider: {
  height: 1,
  backgroundColor: "#E5E7EB",
  marginVertical: spacing.md,
},
card: {
  backgroundColor: colors.white,
  padding: spacing.lg,
  borderRadius: 18,
  elevation: 4,
},

});
