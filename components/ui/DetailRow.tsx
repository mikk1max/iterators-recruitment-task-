import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface DetailRowProps {
  label: string;
  value: string;
  icon: string;
}

export default function DetailRow({ label, value, icon }: DetailRowProps) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailIcon}>{icon}</Text>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  detailIcon: {
    fontSize: 22,
    marginRight: 10,
    flex: 0.1,
  },
  detailLabel: {
    fontSize: 16,
    color: "#333",
    flex: 0.6,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    flex: 0.3,
    textAlign: "right",
  },
});
