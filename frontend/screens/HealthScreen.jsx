import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar, ActivityIndicator } from 'react-native';
import api, { withUserHeaders } from '../api/seniorApi';

export default function HealthScreen({ route }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const userId = route?.params?.userId || null;

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get('/iot', withUserHeaders(userId));
        setItems(res.data);
      } catch (err) { 
        console.log(err.message);
        setError('Failed to load sensor data');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const getSensorIcon = (type) => {
    const icons = {
      heart: '❤️',
      temperature: '🌡️',
      movement: '🏃',
      fall: '⚠️',
      sleep: '😴',
      blood: '💉',
      default: '📊'
    };
    return icons[type.toLowerCase()] || icons.default;
  };

  const getSensorColor = (type) => {
    const colors = {
      heart: '#FF6B6B',
      temperature: '#4ECDC4',
      movement: '#45B7D1',
      fall: '#FFA500',
      sleep: '#96CEB4',
      blood: '#FF6B9D',
      default: '#8B5FBF'
    };
    return colors[type.toLowerCase()] || colors.default;
  };

  const formatPayload = (payload) => {
    if (typeof payload === 'object') {
      return Object.entries(payload)
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n');
    }
    return String(payload);
  };

  const renderSensorItem = ({ item, index }) => (
    <View style={[
      styles.sensorCard,
      index % 2 === 0 ? styles.cardEven : styles.cardOdd
    ]}>
      <View style={styles.cardHeader}>
        <View style={styles.sensorType}>
          <Text style={styles.sensorIcon}>
            {getSensorIcon(item.type)}
          </Text>
          <View style={[styles.sensorDot, { backgroundColor: getSensorColor(item.type) }]} />
        </View>
        <View style={styles.sensorInfo}>
          <Text style={styles.sensorTitle}>{item.type.toUpperCase()}</Text>
          <Text style={styles.sensorTimestamp}>
            {new Date(item.timestamp).toLocaleString()}
          </Text>
        </View>
      </View>
      
      <View style={styles.payloadContainer}>
        <Text style={styles.payloadLabel}>Sensor Data:</Text>
        <Text style={styles.payloadText}>
          {formatPayload(item.payload)}
        </Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#8B5FBF" />
        <Text style={styles.loadingText}>Loading sensor data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#6A0DAD" barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Monitor</Text>
        <Text style={styles.headerSubtitle}>
          {items.length} sensor reading{items.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={renderSensorItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No sensor data available</Text>
            <Text style={styles.emptySubtext}>Sensor readings will appear here</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F4FF',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F4FF',
    padding: 20,
  },
  header: {
    backgroundColor: '#6A0DAD',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E6D4FF',
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
  },
  sensorCard: {
    padding: 20,
    marginVertical: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardEven: {
    backgroundColor: '#FFFFFF',
  },
  cardOdd: {
    backgroundColor: '#F3EBFF',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sensorType: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  sensorIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  sensorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  sensorInfo: {
    flex: 1,
  },
  sensorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D1B4E',
    marginBottom: 2,
  },
  sensorTimestamp: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '500',
  },
  payloadContainer: {
    backgroundColor: 'rgba(139, 95, 191, 0.1)',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#8B5FBF',
  },
  payloadLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6A0DAD',
    marginBottom: 4,
  },
  payloadText: {
    fontSize: 14,
    color: '#2D1B4E',
    fontFamily: 'monospace',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#8B5FBF',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 16,
    color: '#FF6B6B',
    textAlign: 'center',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#8B5FBF',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#A78BFA',
    textAlign: 'center',
  },
});