import { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { api } from "../services/api";

export default function HomeScreen() {
  const [habits, setHabits] = useState([]);

  const fetchHabits = async () => {
    try {
      const response = await api.get("/habits");
      console.log("HABITS:", response.data);
      setHabits(response.data);
    } catch (error: any) {
      console.log("FETCH ERROR:", error.response?.data);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const createHabit = async () => {
    console.log("CREATE BUTTON PRESSED");

    try {
      const response = await api.post("/habits", {
        name: "Read 10 minutes",
        icon: "book",
        frequency: "daily",
      });

      console.log("HABIT CREATED:", response.data);

      fetchHabits();
    } catch (error: any) {
      console.log("CREATE ERROR:", error.response?.data);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>My Habits</Text>
      {habits.map((habit: any) => (
        <Text key={habit.id}>{habit.name}</Text>
      ))}
      <Button title="Create Habit" onPress={createHabit} />
    </View>
  );
}
