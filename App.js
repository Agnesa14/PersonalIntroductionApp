import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, Linking, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons, FontAwesome } from "@expo/vector-icons";

export default function App() {
  return (
    <LinearGradient
      colors={["#667eea", "#764ba2"]} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Profile Image */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80", // female avatar
          }}
          style={styles.profileImage}
        />

        {/* Name & Major */}
        <Text style={styles.name}>Agnesa Maxhuni</Text>
        <Text style={styles.major}>
          Computer Science & Engineering, Year 3
        </Text>

        {/* About Me */}
        <View style={styles.aboutContainer}>
          <Text style={styles.aboutTitle}>About Me</Text>
          <Text style={styles.aboutText}>
            Hello! I'm Agnesa, a passionate third-year Computer Science student.
            I love combining creativity with technology to build meaningful digital experiences.
            My main focus areas are web development, UI/UX design, and database management.
          </Text>
        </View>

        {/* Skills */}
        <View style={styles.skillsContainer}>
          <Text style={styles.skillsTitle}>Skills</Text>
          <View style={styles.skillsList}>
            <Text style={styles.skill}>Web Development</Text>
            <Text style={styles.skill}>UI/UX Design</Text>
            <Text style={styles.skill}>Database Management</Text>
            <Text style={styles.skill}>React Native</Text>
            <Text style={styles.skill}>JavaScript</Text>
          </View>
        </View>

                {/* Hobbies / Interests */}
        <View style={styles.interestsContainer}>
          <Text style={styles.skillsTitle}>Interests</Text>
          <View style={styles.skillsList}>
            <Text style={styles.skill}>Programming & Algorithms</Text>
            <Text style={styles.skill}>Robotics & Automation</Text>
            <Text style={styles.skill}>Artificial Intelligence & Machine Learning</Text>
            <Text style={styles.skill}>Software & App Development</Text>
            <Text style={styles.skill}>Computer Hardware & Engineering</Text>
          </View>
        </View>


        {/* Contact / Links */}
        <View style={styles.contactContainer}>
          <Text style={styles.skillsTitle}>Connect with Me</Text>
          <View style={styles.links}>
            <TouchableOpacity onPress={() => Linking.openURL("https://github.com/yourusername")}>
              <FontAwesome name="github" size={28} color="#fff" style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL("https://www.linkedin.com/in/yourusername")}>
              <FontAwesome name="linkedin-square" size={28} color="#fff" style={styles.icon} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL("mailto:agnesa@example.com")}>
              <MaterialCommunityIcons name="email-outline" size={28} color="#fff" style={styles.icon} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },
  major: {
    fontSize: 16,
    color: "#e0e0e0",
    marginTop: 4,
    marginBottom: 20,
    textAlign: "center",
  },
  aboutContainer: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 15,
    color: "#f0f0f0",
    lineHeight: 22,
  },
  skillsContainer: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
  },
  skillsTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
  },
  skillsList: {
    flexDirection: "row",
    justifyContent: "flex-start",
    flexWrap: "wrap",
  },
  skill: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    color: "#fff",
    fontWeight: "600",
    margin: 4,
    fontSize: 14,
  },
  interestsContainer: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 25,
  },
  contactContainer: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 50,
    alignItems: "center",
  },
  links: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "60%",
    marginTop: 10,
  },
  icon: {
    marginHorizontal: 10,
  },
});
