import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView,
} from "react-native";

const aiProfiles = [
  {
    id: 1,
    name: "Sophia",
    age: 24,
    location: "Lagos",
    bio: "I love music, good conversations and meeting interesting people.",
  },
  {
    id: 2,
    name: "Amara",
    age: 23,
    location: "Abuja",
    bio: "Food lover, movie fan and always ready for a great conversation.",
  },
  {
    id: 3,
    name: "Naomi",
    age: 25,
    location: "Port Harcourt",
    bio: "I enjoy traveling, photography and getting to know new people.",
  },
];

export default function App() {
  const [screen, setScreen] = useState("welcome");

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [location, setLocation] = useState("");

  const [loginId, setLoginId] = useState("");
  const [pin, setPin] = useState("");

  const [enteredId, setEnteredId] = useState("");
  const [enteredPin, setEnteredPin] = useState("");

  const [selectedProfile, setSelectedProfile] = useState(null);

  function generateLoginId() {
    return (
      name.substring(0, 3).toUpperCase() +
      Math.floor(10000 + Math.random() * 90000)
    );
  }

  function generatePin() {
    return String(Math.floor(1000 + Math.random() * 9000));
  }

  function createAccount() {
    if (!name || !age || !location) {
      Alert.alert("Missing information", "Please complete all fields.");
      return;
    }

    if (Number(age) < 18) {
      Alert.alert("Age restriction", "You must be 18 or older.");
      return;
    }

    const newId = generateLoginId();
    const newPin = generatePin();

    setLoginId(newId);
    setPin(newPin);
    setScreen("credentials");
  }

  function login() {
    if (enteredId === loginId && enteredPin === pin) {
      setScreen("discover");
    } else {
      Alert.alert("Login failed", "Incorrect Login ID or PIN.");
    }
  }

  function openChat(profile) {
    setSelectedProfile(profile);
    setScreen("chat");
  }

  if (screen === "welcome") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.logo}>HeartLink ❤️</Text>

          <Text style={styles.title}>Meet someone special</Text>

          <Text style={styles.subtitle}>
            Discover people, make connections and start conversations.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setScreen("signup")}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setScreen("login")}
          >
            <Text style={styles.secondaryText}>I already have an account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === "signup") {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.form}>
          <Text style={styles.title}>Create your account</Text>

          <Text style={styles.label}>Your name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Your age</Text>
          <TextInput
            style={styles.input}
            placeholder="18+"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />

          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Lagos"
            value={location}
            onChangeText={setLocation}
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={createAccount}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen("welcome")}>
            <Text style={styles.link}>Back</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "credentials") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.title}>Your account is ready 🎉</Text>

          <Text style={styles.warning}>
            Save these details. You will need them to log in again.
          </Text>

          <View style={styles.credentialBox}>
            <Text style={styles.credentialLabel}>LOGIN ID</Text>
            <Text style={styles.credential}>{loginId}</Text>

            <Text style={styles.credentialLabel}>PIN</Text>
            <Text style={styles.credential}>{pin}</Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setScreen("login")}
          >
            <Text style={styles.buttonText}>Continue to Login</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === "login") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.form}>
          <Text style={styles.title}>Welcome back</Text>

          <Text style={styles.label}>Login ID</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Login ID"
            value={enteredId}
            onChangeText={setEnteredId}
            autoCapitalize="characters"
          />

          <Text style={styles.label}>PIN</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter PIN"
            keyboardType="numeric"
            secureTextEntry
            value={enteredPin}
            onChangeText={setEnteredPin}
          />

          <TouchableOpacity style={styles.primaryButton} onPress={login}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen("signup")}>
            <Text style={styles.link}>Create a new account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (screen === "discover") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logoSmall}>HeartLink ❤️</Text>
            <Text style={styles.headerSubtitle}>Discover people</Text>
          </View>

          <TouchableOpacity onPress={() => setScreen("welcome")}>
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.cards}>
          <Text style={styles.sectionTitle}>AI Companions</Text>

          <Text style={styles.aiNotice}>
            These profiles are virtual AI companions.
          </Text>

          {aiProfiles.map((profile) => (
            <View key={profile.id} style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {profile.name.charAt(0)}
                </Text>
              </View>

              <Text style={styles.name}>
                {profile.name}, {profile.age}
              </Text>

              <Text style={styles.location}>📍 {profile.location}</Text>

              <Text style={styles.bio}>{profile.bio}</Text>

              <View style={styles.cardButtons}>
                <TouchableOpacity style={styles.passButton}>
                  <Text style={styles.passText}>✕</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.likeButton}
                  onPress={() => openChat(profile)}
                >
                  <Text style={styles.likeText}>❤️ Chat</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (screen === "chat") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setScreen("discover")}>
            <Text style={styles.back}>‹</Text>
          </TouchableOpacity>

          <View>
            <Text style={styles.chatName}>{selectedProfile?.name}</Text>
            <Text style={styles.aiLabel}>AI Companion</Text>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.messages}>
          <View style={styles.message}>
            <Text style={styles.messageText}>
              Hey! 👋 Nice to meet you. I'm {selectedProfile?.name}.
            </Text>
          </View>

          <View style={styles.myMessage}>
            <Text style={styles.myMessageText}>
              Hey! Nice to meet you too 😊
            </Text>
          </View>

          <View style={styles.message}>
            <Text style={styles.messageText}>
              I'd love to get to know you better. Tell me something about
              yourself!
            </Text>
          </View>
        </ScrollView>

        <View style={styles.chatInput}>
          <TextInput
            style={styles.messageInput}
            placeholder="Type a message..."
          />

          <TouchableOpacity style={styles.sendButton}>
            <Text style={styles.sendText}>➤</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  form: {
    padding: 25,
  },

  logo: {
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 25,
  },

  logoSmall: {
    fontSize: 24,
    fontWeight: "800",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 30,
  },

  primaryButton: {
    backgroundColor: "#e91e63",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    marginTop: 18,
    padding: 12,
  },

  secondaryText: {
    color: "#e91e63",
    fontWeight: "600",
  },

  label: {
    fontWeight: "700",
    marginTop: 15,
    marginBottom: 7,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#fafafa",
  },

  link: {
    color: "#e91e63",
    textAlign: "center",
    marginTop: 20,
    fontWeight: "700",
  },

  warning: {
    textAlign: "center",
    color: "#666",
    marginVertical: 20,
  },

  credentialBox: {
    width: "100%",
    backgroundColor: "#f7f7f7",
    borderRadius: 15,
    padding: 20,
  },

  credentialLabel: {
    fontSize: 12,
    color: "#777",
    marginTop: 8,
  },

  credential: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  headerSubtitle: {
    color: "#777",
    marginTop: 3,
  },

  logout: {
    color: "#e91e63",
    fontWeight: "700",
  },

  cards: {
    padding: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
  },

  aiNotice: {
    color: "#777",
    marginTop: 5,
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 3,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#f8bbd0",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },

  avatarText: {
    fontSize: 36,
    fontWeight: "800",
    color: "#e91e63",
  },

  name: {
    fontSize: 23,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 12,
  },

  location: {
    textAlign: "center",
    color: "#777",
    marginTop: 5,
  },

  bio: {
    textAlign: "center",
    color: "#555",
    marginTop: 12,
    lineHeight: 20,
  },

  cardButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 18,
  },

  passButton: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },

  passText: {
    fontSize: 24,
  },

  likeButton: {
    paddingHorizontal: 25,
    height: 55,
    borderRadius: 30,
    backgroundColor: "#e91e63",
    justifyContent: "center",
    alignItems: "center",
  },

  likeText: {
    color: "#fff",
    fontWeight: "800",
  },

  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  back: {
    fontSize: 40,
    marginRight: 15,
  },

  chatName: {
    fontSize: 20,
    fontWeight: "800",
  },

  aiLabel: {
    color: "#e91e63",
    fontSize: 12,
  },

  messages: {
    padding: 20,
  },

  message: {
    alignSelf: "flex-start",
    backgroundColor: "#eee",
    padding: 14,
    borderRadius: 16,
    maxWidth: "80%",
    marginBottom: 12,
  },

  messageText: {
    fontSize: 15,
    lineHeight: 21,
  },

  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#e91e63",
    padding: 14,
    borderRadius: 16,
    maxWidth: "80%",
    marginBottom: 12,
  },

  myMessageText: {
    color: "#fff",
    fontSize: 15,
  },

  chatInput: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },

  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingHorizontal: 18,
    height: 50,
  },

  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#e91e63",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },

  sendText: {
    color: "#fff",
    fontSize: 20,
  },
});
