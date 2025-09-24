import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  system: string;
  value: string;
};

const SYSTEM_LABELS: Record<string, string> = {
  binary: 'Binary',
  decimal: 'Decimal',
  octal: 'Octal',
  hex: 'Hexadecimal',
};

export default function OutputCard({ system, value }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{SYSTEM_LABELS[system] || system}</Text>
      <Text style={styles.value}>{value || '-'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f6f6f6',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
    alignItems: 'center',
    width: '100%',
    elevation: 2,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
    fontWeight: 'bold',
  },
  value: {
    fontSize: 20,
    color: '#222',
  },
});