import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

type Props = {
  message: string;
};

export default function ReminderBanner({ message }: Props) {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.accent,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  text: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
});
