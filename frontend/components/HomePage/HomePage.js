import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AddReminderOption from '../AddReminderOption/AddReminderOption';
import VoiceRecord from '../VoiceRecord/VoiceRecord';
import ManualReminder from '../ManualReminder/ManualReminder';

const remindersData = [
  { id: '1', title: 'Team Meeting', time: 'Today at 2:30 PM' },
  { id: '2', title: 'Call Mom', time: 'Tomorrow at 6:00 PM' },
];

const HomePage = ({ onLogout }) => {
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [showVoiceRecord, setShowVoiceRecord] = useState(false);
  const [showReviewReminder, setShowReviewReminder] = useState(false);

  const handleAddReminder = () => {
    setShowAddReminder(true);
  };

  const handleBackFromOptions = () => {
    setShowAddReminder(false);
  };

  const handleCloseFromOptions = () => {
    setShowAddReminder(false);
  };

  const handleVoiceRecord = () => {
    setShowAddReminder(false);
    setShowVoiceRecord(true);
  };

  const handleBackFromVoiceRecord = () => {
    setShowVoiceRecord(false);
    setShowAddReminder(true);
  };

  const handleCloseFromVoiceRecord = () => {
    setShowVoiceRecord(false);
    setShowAddReminder(false);
  };

  const handleVoiceRecordDone = (reminderText) => {
    Alert.alert('Reminder Saved', `Your reminder: "${reminderText}" has been saved!`);
    setShowVoiceRecord(false);
    setShowAddReminder(false);
    // TODO: Add reminder to the list
  };

  const handleTypeManually = () => {
    setShowAddReminder(false);
    setShowReviewReminder(true);
  };

  const handleBackFromReview = () => {
    setShowReviewReminder(false);
    setShowAddReminder(true);
  };

  const handleCancelReview = () => {
    setShowReviewReminder(false);
    setShowAddReminder(false);
  };

  const handleSetReminder = (reminderData) => {
    Alert.alert('Reminder Set', `Event: ${reminderData.eventName}\nDate: ${reminderData.date}\nTime: ${reminderData.time}`);
    setShowReviewReminder(false);
    setShowAddReminder(false);
    // TODO: Add reminder to the list
  };
  const renderReminderItem = ({ item }) => (
    <View style={styles.reminderCard}>
      <View style={styles.reminderContent}>
        <Text style={styles.reminderTitle}>{item.title}</Text>
        <Text style={styles.reminderTime}>{item.time}</Text>
      </View>
      <TouchableOpacity style={styles.deleteButton}>
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  // Show ManualReminder component when user clicks Type Manually
  if (showReviewReminder) {
    return (
      <ManualReminder
        onBack={handleBackFromReview}
        onCancel={handleCancelReview}
        onSetReminder={handleSetReminder}
      />
    );
  }

  // Show VoiceRecord component when user clicks Voice Record
  if (showVoiceRecord) {
    return (
      <VoiceRecord
        onBack={handleBackFromVoiceRecord}
        onClose={handleCloseFromVoiceRecord}
        onDone={handleVoiceRecordDone}
      />
    );
  }

  // Show AddReminderOption component when user clicks Add Reminder
  if (showAddReminder) {
    return (
      <AddReminderOption
        onBack={handleBackFromOptions}
        onClose={handleCloseFromOptions}
        onVoiceRecord={handleVoiceRecord}
        onTypeManually={handleTypeManually}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.appLogo}>Remind Me!</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
          <Text style={styles.logoutIcon}>→ </Text>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Greeting */}
      <View style={styles.greetingContainer}>
        <Text style={styles.greetingTitle}>Hi, def!</Text>
        <Text style={styles.reminderCount}>You have {remindersData.length} reminders</Text>
      </View>

      {/* Your Reminders Section */}
      <Text style={styles.sectionTitle}>Your Reminders</Text>
      <FlatList
        data={remindersData}
        renderItem={renderReminderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.reminderList}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Reminder Button */}
      <TouchableOpacity style={styles.addReminderButton} onPress={handleAddReminder}>
        <Text style={styles.addReminderIcon}>+</Text>
        <Text style={styles.addReminderText}> Add Reminder</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  appLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'serif',
    color: '#333',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  logoutIcon: {
    fontSize: 16,
    color: '#666',
  },
  logoutText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  greetingContainer: {
    marginBottom: 30,
  },
  greetingTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  reminderCount: {
    fontSize: 16,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  reminderList: {
    paddingBottom: 20,
  },
  reminderCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  reminderTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  deleteButton: {
    padding: 5,
  },
  deleteIcon: {
    fontSize: 20,
    color: 'red',
  },
  addReminderButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  addReminderIcon: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
  addReminderText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default HomePage;
