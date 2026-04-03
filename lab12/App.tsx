import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ResponsiveHeader } from './step5/src/components/ResponciveHeader';
import { GridLayout } from './step5/src/components/GridLayout';
import { AdaptiveLayout } from './step5/src/components/AdaptiveLayout';

const CARD_ICONS = [
  'grid-outline',
  'layers-outline',
  'phone-portrait-outline',
  'color-palette-outline',
  'hand-left-outline',
  'flash-outline',
  'image-outline',
  'code-slash-outline',
  'rocket-outline',
  'checkmark-circle-outline',
] as const;

const CARD_COLORS = [
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#ca8a04',
  '#0d9488',
  '#0891b2',
  '#4f46e5',
  '#be123c',
  '#16a34a',
];

export default function App() {
  const cards = Array.from({ length: 10 }, (_, index) => (
    <View key={index} style={styles.card}>
      <Ionicons
        name={CARD_ICONS[index]}
        size={30}
        color={CARD_COLORS[index]}
        style={styles.cardIcon}
      />
      <Text style={styles.cardText}>Элемент {index + 1}</Text>
    </View>
  ));

  return (
    <SafeAreaProvider>
      <View style={styles.screen}>
        <ResponsiveHeader
          title="Lab 12"
          leftAction={{ icon: '☰', onPress: () => {} }}
        />
        <AdaptiveLayout
          content={
            <View>
              <Text style={styles.title}>Сетка</Text>
              <GridLayout columns={2} spacing={15}>
                {cards}
              </GridLayout>
            </View>
          }
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#fff',
    minHeight: 108,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  cardIcon: {
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#334155',
  },
});
