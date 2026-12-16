import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { subscribeToBookings } from '../../src/lib/parking';
import { Card, Screen } from '../../src/components/UI';

export default function HistoryScreen() {
  const { user } = useAuth();
  const { colors } = useTheme();

  const [items, setItems] = useState([]);

  useEffect(() => {
    // Prevent accessing uid when user is null
    if (!user?.uid) {
      setItems([]);
      return;
    }

    // Subscribe only when authenticated
    const unsubscribe = subscribeToBookings(
      user.uid,
      setItems,
      () => setItems([])
    );

    return typeof unsubscribe === 'function' ? unsubscribe : undefined;
  }, [user?.uid]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text
          style={{
            color: colors.text,
            fontSize: 26,
            fontWeight: '900',
          }}
        >
          Booking history
        </Text>

        <Text
          style={{
            color: colors.muted,
            marginTop: 6,
            marginBottom: 20,
          }}
        >
          Your reservations saved to your account.
        </Text>

        {items.length === 0 ? (
          <Card>
            <Text style={{ color: colors.text, fontWeight: '800' }}>
              No bookings yet
            </Text>

            <Text
              style={{
                color: colors.muted,
                marginTop: 6,
                fontSize: 13,
              }}
            >
              Your confirmed parking reservations will appear here.
            </Text>
          </Card>
        ) : (
          items.map((item) => (
            <Card key={item.id} style={{ marginBottom: 12 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 16,
                    fontWeight: '900',
                  }}
                >
                  Slot {item.slotId}
                </Text>

                <Text
                  style={{
                    color: colors.green,
                    fontWeight: '800',
                    fontSize: 12,
                  }}
                >
                  {item.status || 'Active'}
                </Text>
              </View>

              <Text style={{ color: colors.muted, marginTop: 6 }}>
                Zone {item.zone}
              </Text>

              <Text
                style={{
                  color: colors.muted,
                  fontSize: 11,
                  marginTop: 8,
                }}
              >
                {item.createdAt?.toDate
                  ? item.createdAt.toDate().toLocaleString()
                  : 'Recently booked'}
              </Text>
            </Card>
          ))
        )}
      </ScrollView>
    </Screen>
  );
}