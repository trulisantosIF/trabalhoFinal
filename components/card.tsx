import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export interface TopicItem {
  id: string;
  title: string;
  bullets: string[];
}

interface TopicCardProps {
  title: string;
  bullets: string[];
  isExpanded: boolean;
  onPress: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function TopicCard({
  title,
  bullets,
  isExpanded,
  onPress,
  onEdit,
  onDelete,
}: TopicCardProps) {
  return (
    <View style={styles.cardGlowWrapper}>
      <TouchableOpacity
        style={[
          styles.card,
          isExpanded ? styles.cardExpanded : styles.cardCollapsed,
        ]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Ionicons
            name={isExpanded ? "chevron-down" : "chevron-forward"}
            size={26}
            color="#6E6E6E"
          />
        </View>

        {isExpanded && (
          <View style={styles.bulletList}>
            {bullets.map((bullet, index) => (
              <View key={index} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{bullet}</Text>
              </View>
            ))}

            {(onEdit || onDelete) && (
              <View style={styles.actionsRow}>
                {onEdit && (
                  <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
                    <Ionicons name="create-outline" size={16} color="#134E09" />
                    <Text style={styles.editBtnText}>Editar</Text>
                  </TouchableOpacity>
                )}

                {onDelete && (
                  <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
                    <Ionicons name="trash-outline" size={16} color="#B00020" />
                    <Text style={styles.deleteBtnText}>Excluir</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardGlowWrapper: {
    borderRadius: 28,
    backgroundColor: "#F4F5F4",
    shadowColor: "#4CE838",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.65,
    shadowRadius: 12,
    elevation: 8,
    boxShadow: "0px 0px 14px rgba(76, 232, 56, 0.55)",
  },
  card: {
    backgroundColor: "#F4F5F4",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#23491E",
    paddingHorizontal: 22,
  },
  cardExpanded: {
    paddingTop: 22,
    paddingBottom: 24,
  },
  cardCollapsed: {
    paddingVertical: 20,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
    paddingRight: 8,
  },
  bulletList: {
    marginTop: 14,
    gap: 6,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bulletDot: {
    color: "#1A1A1A",
    fontSize: 14,
    lineHeight: 20,
    width: 14,
  },
  bulletText: {
    color: "#1A1A1A",
    fontSize: 13.5,
    lineHeight: 20,
    flex: 1,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#DCDCDC",
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#E2F4D7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  editBtnText: {
    color: "#134E09",
    fontWeight: "600",
    fontSize: 13,
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FDE8E8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  deleteBtnText: {
    color: "#B00020",
    fontWeight: "600",
    fontSize: 13,
  },
});