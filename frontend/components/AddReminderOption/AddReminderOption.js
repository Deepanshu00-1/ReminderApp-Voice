import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const AddReminderOption = ({ onBack, onClose, onVoiceRecord, onTypeManually }) => {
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

      {/* Main Question */}
      <Text style={styles.question}>How do you want to add a reminder?</Text>

      {/* Options Container */}
      <View style={styles.optionsContainer}>
        {/* Voice Record Option */}
        <TouchableOpacity style={styles.voiceButton} onPress={onVoiceRecord}>
          <View style={styles.iconContainer}>
            <Text style={styles.microphoneIcon}>🎤</Text>
          </View>
          <Text style={styles.optionTitle}>Voice Record</Text>
          <Text style={styles.recommendedText}>(Recommended)</Text>
        </TouchableOpacity>

        {/* Type Manually Option */}
        <TouchableOpacity style={styles.typeButton} onPress={onTypeManually}>
          <View style={styles.iconContainer}>
            <Text style={styles.textIcon}>T</Text>
          </View>
          <Text style={styles.optionTitle}>Type Manually</Text>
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
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 50,
    fontFamily: 'serif',
  },
  optionsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },
  voiceButton: {
    width: '100%',
    maxWidth: 350,
    borderWidth: 2,
    borderColor: '#60A5FA',
    borderRadius: 12,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#60A5FA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  typeButton: {
    width: '100%',
    maxWidth: 350,
    borderWidth: 2,
    borderColor: '#A78BFA',
    borderRadius: 12,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    marginBottom: 20,
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  microphoneIcon: {
    fontSize: 40,
    color: '#60A5FA',
  },
  textIcon: {
    fontSize: 56,
    color: '#A78BFA',
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    fontFamily: 'serif',
  },
  recommendedText: {
    fontSize: 14,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});

export default AddReminderOption;
