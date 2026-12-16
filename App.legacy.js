
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar
} from 'react-native';

const occupiedSlots = [2, 5, 7, 11, 14, 16, 18, 20];

const parkingSlots = Array.from({ length: 20 }, (_, index) => {
  const number = index + 1;

  return {
    id: number,
    status: occupiedSlots.includes(number)
      ? 'Occupied'
      : 'Available'
  };
});

export default function App() {

  const totalSlots = parkingSlots.length;

  const occupiedCount = parkingSlots.filter(
    slot => slot.status === 'Occupied'
  ).length;

  const availableCount = totalSlots - occupiedCount;

  return (
    <View style={styles.container}>

      <StatusBar backgroundColor="#071A13" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>
              SMART<Text style={styles.logoGreen}>PARK</Text>
            </Text>

            <Text style={styles.tagline}>
              AI POWERED SMART PARKING
            </Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileText}>P</Text>
          </View>
        </View>

        {/* WELCOME */}
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>
            Welcome Back!
          </Text>

          <Text style={styles.welcomeSubtitle}>
            Find your perfect parking space.
          </Text>
        </View>

        {/* BANNER */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>
            SMART PARKING SYSTEM
          </Text>

          <Text style={styles.bannerText}>
            Sensorless Parking Detection
          </Text>

          <Text style={styles.bannerSmall}>
            Powered by ESP32 Wi-Fi CSI & Machine Learning
          </Text>
        </View>

        {/* OVERVIEW */}
        <Text style={styles.sectionTitle}>
          Parking Overview
        </Text>

        <View style={styles.summary}>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {totalSlots}
            </Text>
            <Text style={styles.summaryLabel}>Total Slots</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={[styles.summaryNumber, { color: '#4ADE80' }]}>
              {availableCount}
            </Text>
            <Text style={styles.summaryLabel}>Available</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={[styles.summaryNumber, { color: '#F87171' }]}>
              {occupiedCount}
            </Text>
            <Text style={styles.summaryLabel}>Occupied</Text>
          </View>

        </View>

        {/* PARKING SPACES */}
        <View style={styles.slotHeader}>
          <Text style={styles.sectionTitle}>Parking Spaces</Text>
          <Text style={styles.slotCount}>20 SLOTS</Text>
        </View>

        {/* LEGEND */}
        <View style={styles.legend}>

          <View style={styles.legendItem}>
            <View style={styles.greenDot} />
            <Text style={styles.legendText}>Available</Text>
          </View>

          <View style={styles.legendItem}>
            <View style={styles.redDot} />
            <Text style={styles.legendText}>Occupied</Text>
          </View>

        </View>

        {/* SLOT GRID */}
        <View style={styles.slotGrid}>

          {parkingSlots.map(slot => {

            const isAvailable = slot.status === 'Available';

            return (
              <View
                key={slot.id}
                style={[
                  styles.slotCard,
                  isAvailable
                    ? styles.availableCard
                    : styles.occupiedCard
                ]}
              >

                <Text style={styles.slotIcon}>P</Text>

                <Text style={styles.slotName}>
                  Slot {String(slot.id).padStart(2, '0')}
                </Text>

                <Text
                  style={[
                    styles.slotStatus,
                    {
                      color: isAvailable ? '#4ADE80' : '#F87171'
                    }
                  ]}
                >
                  {slot.status}
                </Text>

              </View>
            );

          })}

        </View>

        {/* TECHNOLOGY */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Smart Technology
          </Text>

          <Text style={styles.infoText}>
            Parking occupancy is detected using Wi-Fi Channel
            State Information (CSI) and Machine Learning,
            without traditional physical parking sensors.
          </Text>
        </View>

        <Text style={styles.footer}>
          SMARTPARK AI | DEMO DATA
        </Text>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#071A13',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  logoGreen: {
    color: '#4ADE80',
  },

  tagline: {
    color: '#86A695',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 4,
  },

  profile: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: '#166534',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  welcome: {
    paddingHorizontal: 20,
    marginTop: 12,
    marginBottom: 18,
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  welcomeSubtitle: {
    color: '#9DB5A8',
    fontSize: 13,
    marginTop: 6,
  },

  banner: {
    marginHorizontal: 18,
    backgroundColor: '#14532D',
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#22C55E',
  },

  bannerTitle: {
    color: '#86EFAC',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  bannerText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },

  bannerSmall: {
    color: '#BBF7D0',
    fontSize: 11,
    marginTop: 8,
    lineHeight: 17,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  summary: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginTop: 14,
    marginBottom: 25,
    gap: 9,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: '#102B20',
    paddingVertical: 18,
    borderRadius: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#204936',
  },

  summaryNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  summaryLabel: {
    color: '#9DB5A8',
    fontSize: 10,
    marginTop: 7,
  },

  slotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  slotCount: {
    color: '#4ADE80',
    fontSize: 11,
    fontWeight: 'bold',
  },

  legend: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 14,
    gap: 25,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  greenDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#4ADE80',
  },

  redDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#F87171',
  },

  legendText: {
    color: '#B6C9BF',
    fontSize: 12,
  },

  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  slotCard: {
    width: '48%',
    paddingVertical: 17,
    marginBottom: 12,
    borderRadius: 14,
    alignItems: 'center',
    borderWidth: 1,
  },

  availableCard: {
    backgroundColor: '#102E20',
    borderColor: '#22C55E',
  },

  occupiedCard: {
    backgroundColor: '#321C20',
    borderColor: '#EF4444',
  },

  slotIcon: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  slotName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
  },

  slotStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 7,
  },

  infoCard: {
    marginHorizontal: 18,
    marginTop: 15,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#102B20',
    borderWidth: 1,
    borderColor: '#204936',
  },

  infoTitle: {
    color: '#4ADE80',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoText: {
    color: '#C3D4CA',
    fontSize: 12,
    lineHeight: 20,
  },

  footer: {
    color: '#698A78',
    fontSize: 10,
    textAlign: 'center',
    marginVertical: 25,
    letterSpacing: 2,
  },

});
