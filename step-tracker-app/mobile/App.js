import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Home Screen Component
const HomeScreen = ({ navigation }) => {
  const [steps, setSteps] = React.useState(0);
  const [goal, setGoal] = React.useState(10000);
  const [history, setHistory] = React.useState([
    { date: '2024-01-15', steps: 8500 },
    { date: '2024-01-14', steps: 12000 },
    { date: '2024-01-13', steps: 6500 },
    { date: '2024-01-12', steps: 9800 },
    { date: '2024-01-11', steps: 11200 },
  ]);

  const progress = Math.min((steps / goal) * 100, 100);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Step Tracker</Text>
      </View>

      <View style={styles.stepCard}>
        <Text style={styles.stepsLabel}>Today's Steps</Text>
        <Text style={styles.stepsCount}>{steps.toLocaleString()}</Text>
        <Text style={styles.goalLabel}>Goal: {goal.toLocaleString()} steps</Text>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{Math.round(progress)}% of daily goal</Text>
      </View>

      <TouchableOpacity 
        style={styles.refreshButton}
        onPress={() => {
          // Simulate step update - in real app, use pedometer
          const newSteps = Math.floor(Math.random() * 15000);
          setSteps(newSteps);
        }}
      >
        <Text style={styles.refreshButtonText}>Update Steps</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.historyButton}
        onPress={() => navigation.navigate('History')}
      >
        <Text style={styles.historyButtonText}>View History</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.settingsButton}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={styles.settingsButtonText}>Settings</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// History Screen Component
const HistoryScreen = () => {
  const historyData = [
    { date: '2024-01-15', steps: 8500, goal: 10000 },
    { date: '2024-01-14', steps: 12000, goal: 10000 },
    { date: '2024-01-13', steps: 6500, goal: 10000 },
    { date: '2024-01-12', steps: 9800, goal: 10000 },
    { date: '2024-01-11', steps: 11200, goal: 10000 },
    { date: '2024-01-10', steps: 7800, goal: 10000 },
    { date: '2024-01-09', steps: 10500, goal: 10000 },
  ];

  const renderItem = ({ item }) => {
    const achieved = item.steps >= item.goal;
    return (
      <View style={[styles.historyItem, achieved && styles.achieved]}>
        <Text style={styles.historyDate}>{item.date}</Text>
        <Text style={styles.historySteps}>{item.steps.toLocaleString()} steps</Text>
        <Text style={[styles.historyStatus, achieved && styles.achievedText]}>
          {achieved ? '✓ Goal Achieved' : '○ Goal Not Met'}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Step History</Text>
      </View>
      <FlatList
        data={historyData}
        renderItem={renderItem}
        keyExtractor={(item) => item.date}
        contentContainerStyle={styles.historyList}
      />
    </SafeAreaView>
  );
};

// Settings Screen Component
const SettingsScreen = ({ navigation }) => {
  const [dailyGoal, setDailyGoal] = React.useState(10000);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.settingCard}>
        <Text style={styles.settingLabel}>Daily Step Goal</Text>
        <View style={styles.goalSelector}>
          {[5000, 7500, 10000, 12500, 15000].map((goalValue) => (
            <TouchableOpacity
              key={goalValue}
              style={[
                styles.goalOption,
                dailyGoal === goalValue && styles.goalOptionSelected,
              ]}
              onPress={() => setDailyGoal(goalValue)}
            >
              <Text
                style={[
                  styles.goalOptionText,
                  dailyGoal === goalValue && styles.goalOptionTextSelected,
                ]}
              >
                {goalValue.toLocaleString()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Save & Go Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Step Tracker' }}
        />
        <Stack.Screen 
          name="History" 
          component={HistoryScreen} 
          options={{ title: 'History' }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{ title: 'Settings' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  stepCard: {
    margin: 20,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  stepsLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  stepsCount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  goalLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
  },
  progressContainer: {
    width: '100%',
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
  },
  refreshButton: {
    marginHorizontal: 20,
    padding: 15,
    backgroundColor: '#2196F3',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  refreshButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  historyButton: {
    marginHorizontal: 20,
    padding: 15,
    backgroundColor: '#FF9800',
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  historyButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  settingsButton: {
    marginHorizontal: 20,
    padding: 15,
    backgroundColor: '#9C27B0',
    borderRadius: 8,
    alignItems: 'center',
  },
  settingsButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  historyList: {
    padding: 20,
  },
  historyItem: {
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ccc',
  },
  achieved: {
    borderLeftColor: '#4CAF50',
    backgroundColor: '#f1f8e9',
  },
  historyDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  historySteps: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  historyStatus: {
    fontSize: 12,
    color: '#999',
  },
  achievedText: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  settingCard: {
    margin: 20,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  goalSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  goalOption: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    margin: 5,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  goalOptionSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#e8f5e9',
  },
  goalOptionText: {
    fontSize: 14,
    color: '#666',
  },
  goalOptionTextSelected: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  backButton: {
    margin: 20,
    padding: 15,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
