import { View, Text, StyleSheet } from "react-native";

interface ProfileCardProps {
  name: string;
  role: string;
}

function ProfileCard({ name, role }: ProfileCardProps) {
  return (
    <View style={styles.card}>

      <View style={styles.avatar}>
        <Text style={styles.initials}>
          {name.split(" ").map(word => word[0]).join("")}
        </Text>
      </View>

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.role}>{role}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "85%",
    maxWidth: 350,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 30,
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  initials: {
    fontSize: 28,
    fontWeight: "700",
    color: "#4F46E5",
  },

  name: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
    textAlign: "center",
  },

  role: {
    fontSize: 16,
    fontWeight: "400",
    color: "#64748B",
    textAlign: "center",
  },

  badge: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 20,
  },

  badgeText: {
    color: "#4F46E5",
    fontSize: 12,
    fontWeight: "600",
  },
});

export default ProfileCard;