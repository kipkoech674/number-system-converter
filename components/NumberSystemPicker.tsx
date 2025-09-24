import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type System = {
  label: string;
  value: string;
};

type Props = {
  systems: System[];
  selected: string;
  onChange: (value: string) => void;
};

export default function NumberSystemPicker({ systems, selected, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Number System:</Text>
      {/* Replace with a Picker/Dropdown for production */}
      <View style={styles.pickerRow}>
        {systems.map((sys) => (
          <Text
            key={sys.value}
            style={[
              styles.pickerItem,
              selected === sys.value && styles.selected,
            ]}
            onPress={() => onChange(sys.value)}
          >
            {sys.label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  pickerRow: {
    flexDirection: 'row',
    gap: 12,
  },
  pickerItem: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#eee',
    fontSize: 16,
  },
  selected: {
    backgroundColor: '#cceeff',
    fontWeight: 'bold',
  },
});