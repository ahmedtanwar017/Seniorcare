import React from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity, SafeAreaView } from 'react-native';
import SosButton from '../components/SosButton';

export default function HomeScreen({ navigation }) {
  const MenuCard = ({ title, subtitle, icon, onPress, color }) => (
    <TouchableOpacity style={styles.menuCard} onPress={onPress}>
      <View style={[styles.menuIcon, { backgroundColor: color }]}>
        <Text style={styles.menuIconText}>{icon}</Text>
      </View>
      <View style={styles.menuText}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#6A0DAD" barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Hello! 👋</Text>
          <Text style={styles.title}>SeniorCare</Text>
          <Text style={styles.subtitle}>Your safety is our priority</Text>
        </View>
        <View style={styles.headerDecoration}>
          <View style={styles.decorationCircle} />
          <View style={[styles.decorationCircle, styles.decorationCircleSmall]} />
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* SOS Section */}
        <View style={styles.sosSection}>
          <Text style={styles.sosTitle}>Emergency Assistance</Text>
          <Text style={styles.sosSubtitle}>Tap below if you need immediate help</Text>
          
          <View style={styles.sosButtonContainer}>
            <SosButton onPress={() => navigation.navigate('SOS')} />
          </View>
        </View>

        {/* Quick Access Menu */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Quick Access</Text>
          
          <MenuCard
            title="Health Monitor"
            subtitle="View sensor data & health metrics"
            icon="❤️"
            color="#FF6B6B"
            onPress={() => navigation.navigate('Health')}
          />
          
          <MenuCard
            title="Emergency Contacts"
            subtitle="Your trusted contacts"
            icon="📞"
            color="#4ECDC4"
            onPress={() => navigation.navigate('Contacts')}
          />
        </View>

        {/* Status Indicators */}
        <View style={styles.statusSection}>
          <View style={styles.statusItem}>
            <View style={[styles.statusDot, styles.statusActive]} />
            <Text style={styles.statusText}>System Active</Text>
          </View>
          <View style={styles.statusItem}>
            <View style={[styles.statusDot, styles.statusMonitoring]} />
            <Text style={styles.statusText}>24/7 Monitoring</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4FF',
  },
  header: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: '#E6D4FF',
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E6D4FF',
    fontWeight: '500',
  },
  headerDecoration: {
    alignItems: 'center',
  },
  decorationCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 8,
  },
  decorationCircleSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    marginTop: -20,
  },
  sosSection: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
    marginBottom: 24,
  },
  sosTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D1B4E',
    marginBottom: 4,
  },
  sosSubtitle: {
    fontSize: 14,
    color: '#8B5FBF',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  sosButtonContainer: {
    marginVertical: 10,
  },
  menuSection: {
    marginBottom: 24,
  },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D1B4E',
    marginBottom: 16,
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuIconText: {
    fontSize: 20,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D1B4E',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '500',
  },
  chevron: {
    fontSize: 24,
    color: '#8B5FBF',
    fontWeight: '700',
  },
  statusSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  statusActive: {
    backgroundColor: '#4CAF50',
  },
  statusMonitoring: {
    backgroundColor: '#2196F3',
  },
  statusText: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '500',
  },
});