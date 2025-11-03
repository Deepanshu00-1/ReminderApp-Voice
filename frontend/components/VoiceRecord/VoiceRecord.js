import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const VoiceRecord = ({ onBack, onClose, onDone }) => {
  const [reminderText, setReminderText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState('Ready to start');

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setStatus('Recording...');
      // TODO: Implement actual voice recording
      // Simulate recording - after 2 seconds, add transcript
      setTimeout(() => {
        setReminderText('Meeting with team tomorrow at 2:30 PM');
        setIsRecording(false);
        setStatus('Transcript ready');
      }, 2000);
    } else {
      setIsRecording(false);
      setStatus('Recording stopped');
      // TODO: Process the recorded audio and transcribe
    }
  };

  const handleDone = () => {
    if (reminderText.trim()) {
      onDone(reminderText);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Top Navigation */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Main Title */}
      <Text style={styles.title}>Ready to Record</Text>

      {/* Microphone Button */}
      <View style={styles.micContainer}>
        <TouchableOpacity 
          style={[styles.micButton, isRecording && styles.micButtonRecording]} 
          onPress={handleRecord}
        >
          <Text style={styles.micIcon}>🎤</Text>
        </TouchableOpacity>
      </View>

      {/* Text Input Field */}
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.textInput, !reminderText && styles.textInputEmpty]}
          placeholder="Say your reminder..."
          placeholderTextColor="#9CA3AF"
          value={reminderText}
          onChangeText={setReminderText}
          multiline
          textAlignVertical="top"
          editable={false}
        />
      </View>

      {/* Status Text */}
      <Text style={styles.statusText}>{status}</Text>

      {/* Tip Box */}
      <View style={styles.tipBox}>
        <Text style={styles.tipText}>
          Tip: Say the event name and when you want to be reminded!
        </Text>
        <Text style={styles.exampleText}>
          Example: "Meeting with team tomorrow at 2:30 PM"
        </Text>
      </View>

      {/* Done Button */}
      <TouchableOpacity 
        style={[styles.doneButton, !reminderText.trim() && styles.doneButtonDisabled]} 
        onPress={handleDone}
        disabled={!reminderText.trim()}
      >
        <Text style={styles.doneButtonText}>Done</Text>
      </TouchableOpacity>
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
  topBar: {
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
  closeButton: {
    padding: 10,
  },
  closeIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: '300',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 50,
    fontFamily: 'serif',
  },
  micContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  micButtonRecording: {
    backgroundColor: '#FF3B30',
  },
  micIcon: {
    fontSize: 48,
    color: 'white',
  },
  inputContainer: {
    marginBottom: 15,
  },
  textInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1F2937',
    minHeight: 100,
    fontStyle: 'italic',
  },
  textInputEmpty: {
    opacity: 0.7,
  },
  statusText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  tipBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  tipText: {
    fontSize: 14,
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 20,
  },
  exampleText: {
    fontSize: 13,
    color: '#6B7280',
    fontStyle: 'italic',
    lineHeight: 18,
  },
  doneButton: {
    backgroundColor: '#60A5FA',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#60A5FA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  doneButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  doneButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default VoiceRecord;
