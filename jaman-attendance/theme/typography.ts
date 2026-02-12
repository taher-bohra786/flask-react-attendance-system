import { TextStyle } from "react-native";

export const typography: {
  heading: TextStyle;
  subheading: TextStyle;
  body: TextStyle;
  small: TextStyle;
} = {
  heading: {
    fontSize: 22,
    fontWeight: "600",
    lineHeight: 28,
  },
  subheading: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    fontWeight: "400",
    lineHeight: 16,
  },
} as const;
