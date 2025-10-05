import React, { useState } from 'react';
import { View, Text, Alert, StyleSheet, StatusBar, SafeAreaView, Animated, Easing } from 'react-native';
import LargeButton from '../components/LargeButton';
import api, { withUserHeaders } from '../api/seniorApi';

export default function SosScreen({ route, navigation }) {
  const [loading, setLoading] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));
  const userId = route?.params?.userId || null;

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  React.useEffect(() => {
    startPulseAnimation();
  }, []);

  const triggerSos = async () => {
    setLoading(true);
    // Stop animation when sending
    pulseAnim.stopAnimation();
    
    try {
      await api.post('/sos', { 
        message: 'Emergency assistance needed via SeniorCare app',
        timestamp: new Date().toISOString(),
        location: 'App-based trigger' // You could add actual location here
      }, withUserHeaders(userId));
      
      Alert.alert(
        'SOS Sent Successfully',
        'Your emergency contacts have been notified with your alert.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
            style: 'default'
          }
        ]
      );
    } catch (err) {
      console.log(err.message);
      Alert.alert(
        'Sending Failed',
        'Could not send SOS. Please check your connection and try again.',
        [
          { text: 'Try Again', onPress: () => startPulseAnimation() },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
    } finally { 
      setLoading(false);
      startPulseAnimation();
    }
  };

  const confirmSos = () => {
    Alert.alert(
      'Emergency SOS',
      'This will immediately notify all your emergency contacts. Are you sure you want to continue?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Send SOS',
          onPress: triggerSos,
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FF3B30" barStyle="light-content" />
      
      {/* Emergency Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🚨</Text>
        <Text style={styles.headerTitle}>Emergency SOS</Text>
        <Text style={styles.headerSubtitle}>Immediate Assistance</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Warning Section */}
        <View style={styles.warningCard}>
          <View style={styles.warningIcon}>
            <Text style={styles.warningIconText}>⚠️</Text>
          </View>
          <Text style={styles.warningTitle}>Emergency Alert</Text>
          <Text style={styles.warningText}>
            This will send an emergency notification to all your registered contacts immediately.
          </Text>
        </View>

        {/* Pulsing SOS Indicator */}
        <Animated.View style={[styles.sosCircle, { transform: [{ scale: pulseAnim }] }]}>
          <View style={styles.sosInnerCircle}>
            <Text style={styles.sosText}>SOS</Text>
            <Text style={styles.sosSubtext}>Emergency</Text>
          </View>
        </Animated.View>

        {/* Instructions */}
        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>What happens next:</Text>
          <View style={styles.instructionItem}>
            <Text style={styles.instructionBullet}>•</Text>
            <Text style={styles.instructionText}>All emergency contacts will be notified</Text>
          </View>
          <View style={styles.instructionItem}>
            <Text style={styles.instructionBullet}>•</Text>
            <Text style={styles.instructionText}>Your location may be shared if available</Text>
          </View>
          <View style={styles.instructionItem}>
            <Text style={styles.instructionBullet}>•</Text>
            <Text style={styles.instructionText}>Stay on the line if contacts call you back</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <LargeButton 
            onPress={confirmSos} 
            title={loading ? 'SENDING EMERGENCY ALERT...' : 'SEND EMERGENCY SOS'}
            backgroundColor="#FF3B30"
            textColor="#FFFFFF"
            loading={loading}
          />
          
          <Text 
            style={styles.cancelText}
            onPress={() => navigation.goBack()}
          >
            Cancel
          </Text>
        </View>
      </View>

      {/* Safety Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          If this is a life-threatening emergency, please call your local emergency services immediately.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F5',
  },
  header: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  headerIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  warningCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
  },
  warningIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  warningIconText: {
    fontSize: 24,
  },
  warningTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF3B30',
    marginBottom: 8,
    textAlign: 'center',
  },
  warningText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  sosCircle: {
    alignSelf: 'center',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 59, 48, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  sosInnerCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  sosText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  sosSubtext: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 4,
    opacity: 0.9,
  },
  instructions: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D1B4E',
    marginBottom: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  instructionBullet: {
    fontSize: 16,
    color: '#FF3B30',
    fontWeight: '700',
    marginRight: 8,
    marginTop: 2,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    lineHeight: 20,
    fontWeight: '500',
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelText: {
    fontSize: 16,
    color: '#8B5FBF',
    fontWeight: '600',
    marginTop: 16,
    padding: 8,
  },
  footer: {
    padding: 20,
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    margin: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#FF3B30',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 16,
  },
});