import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";

export default function App() {
  const [mood, setMood] = useState("");
  const [journal, setJournal] = useState("");
  const [entries, setEntries] = useState([]);

  // Save a new mood + journal entry
  const addEntry = () => {
    if (!mood || !journal) return;
    const newEntry = {
      id: Date.now().toString(),
      mood,
      journal,
      date: new Date().toLocaleString(),
    };
    setEntries([newEntry, ...entries]);
    setMood("");
    setJournal("");
  };

  // Delete an entry
  const deleteEntry = (id) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>🌿 Mental Wellness Tracker</Text>

        {/* Mood Input */}
        <TextInput
          style={styles.input}
          placeholder="How are you feeling today?"
          value={mood}
          onChangeText={setMood}
        />

        {/* Journal Input */}
        <TextInput
          style={[styles.input, styles.journalInput]}
          placeholder="Write your thoughts..."
          value={journal}
          onChangeText={setJournal}
          multiline
        />

        {/* Save Button */}
        <Button title="Save Entry" onPress={addEntry} />

        <Text style={styles.subHeader}>📔 Your Entries</Text>

        {entries.length === 0 ? (
          <Text style={styles.empty}>No entries yet. Start by writing one!</Text>
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.entry}>
                <Text style={styles.entryDate}>{item.date}</Text>
                <Text style={styles.entryMood}>Mood: {item.mood}</Text>
                <Text style={styles.entryJournal}>{item.journal}</Text>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteEntry(item.id)}
                >
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scroll: { padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#2e7d32" },
  subHeader: { fontSize: 18, fontWeight: "600", marginTop: 20, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  journalInput: { height: 100, textAlignVertical: "top" },
  entry: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  entryDate: { fontSize: 12, color: "gray" },
  entryMood: { fontWeight: "bold", marginTop: 5, fontSize: 16 },
  entryJournal: { marginTop: 5, fontSize: 14 },
  deleteButton: {
    marginTop: 10,
    padding: 8,
    backgroundColor: "#e57373",
    borderRadius: 6,
    alignItems: "center",
  },
  deleteText: { color: "#fff", fontWeight: "bold" },
  empty: { textAlign: "center", color: "gray", marginTop: 20 },
});
