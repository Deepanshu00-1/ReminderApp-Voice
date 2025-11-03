import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import EditEventName from './EditEventName';
import EditDate from './EditDate';
import EditTime from './EditTime';

const ManualReminder = ({ onBack, onCancel, onSetReminder }) => {
  const [eventName, setEventName] = useState('Meeting with team');
  const [date, setDate] = useState('Tomorrow');
  const [time, setTime] = useState('2:30 PM');
  const [showEditEventName, setShowEditEventName] = useState(false);
  const [showEditDate, setShowEditDate] = useState(false);
  const [showEditTime, setShowEditTime] = useState(false);

  const handleEditEventName = () => {
    setShowEditEventName(true);
  };

  const handleEditDate = () => {
    setShowEditDate(true);
  };

  const handleEditTime = () => {
    setShowEditTime(true);
  };

  const handleSaveEventName = (newEventName) => {
    setEventName(newEventName);
    setShowEditEventName(false);
  };

  const handleSaveDate = (newDate) => {
    setDate(newDate);
    setShowEditDate(false);
  };

  const handleSaveTime = (newTime) => {
    setTime(newTime);
    setShowEditTime(false);
  };

  const handleSetReminder = () => {
    onSetReminder({
      eventName,
      date,
      time,
    });
  };

  // Show Edit Event Name screen
  if (showEditEventName) {
    return (
      <EditEventName
        onBack={() => setShowEditEventName(false)}
        onSave={handleSaveEventName}
        onCancel={() => setShowEditEventName(false)}
        initialValue={eventName}
      />
    );
  }

  // Show Edit Date screen
  if (showEditDate) {
    return (
      <EditDate
        onBack={() => setShowEditDate(false)}
        onSave={handleSaveDate}
        onCancel={() => setShowEditDate(false)}
        initialValue={date}
      />
    );
  }

  // Show Edit Time screen
  if (showEditTime) {
    return (
      <EditTime
        onBack={() => setShowEditTime(false)}
        onSave={handleSaveTime}
        onCancel={() => setShowEditTime(false)}
        initialValue={time}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Review Reminder</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Form Fields */}
      <View style={styles.formContainer}>
        {/* Event Name Field */}
        <View style={styles.fieldCard}>
          <View style={styles.fieldLeft}>
            <View style={styles.iconWrapper}>
              <Text style={styles.fieldIcon}>📄</Text>
            </View>
            <View style={styles.fieldContent}>
              <Text style={styles.fieldLabel}>Event Name</Text>
              <Text style={styles.fieldValue}>{eventName}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleEditEventName}>
            <Text style={styles.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Date Field */}
        <View style={styles.fieldCard}>
          <View style={styles.fieldLeft}>
            <View style={styles.iconWrapper}>
              <Text style={styles.fieldIcon}>📅</Text>
            </View>
            <View style={styles.fieldContent}>
              <Text style={styles.fieldLabel}>Date</Text>
              <Text style={styles.fieldValue}>{date}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleEditDate}>
            <Text style={styles.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Time Field */}
        <View style={styles.fieldCard}>
          <View style={styles.fieldLeft}>
            <View style={styles.iconWrapper}>
              <Text style={styles.fieldIcon}>🕐</Text>
            </View>
            <View style={styles.fieldContent}>
              <Text style={styles.fieldLabel}>Time</Text>
              <Text style={styles.fieldValue}>{time}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleEditTime}>
            <Text style={styles.editLink}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.setReminderButton} onPress={handleSetReminder}>
          <Text style={styles.setReminderText}>Set Reminder</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    padding: 10,
  },
  backIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: '300',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    fontFamily: 'serif',
  },
  placeholder: {
    width: 44, // Same width as back button to center title
  },
  formContainer: {
    marginBottom: 40,
  },
  fieldCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  fieldLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  fieldIcon: {
    fontSize: 24,
  },
  fieldContent: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  editLink: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  buttonContainer: {
    gap: 12,
  },
  setReminderButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  setReminderText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  cancelText: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '500',
  },
});

export default ManualReminder;
