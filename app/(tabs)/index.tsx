import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import NumberSystemPicker from '@/components/NumberSystemPicker';
import OutputCard from '@/components/OutputCard';
import { convertNumber, validateInput } from '@/utils/conversion';

const SYSTEMS = [
  { label: 'Binary', value: 'binary' },
  { label: 'Decimal', value: 'decimal' },
  { label: 'Octal', value: 'octal' },
  { label: 'Hexadecimal', value: 'hex' },
];

export default function NumberSystemConverterScreen() {
  const [input, setInput] = useState('');
  const [system, setSystem] = useState('decimal');
  const [error, setError] = useState('');
  const [results, setResults] = useState({
    binary: '',
    decimal: '',
    octal: '',
    hex: '',
  });

  const handleInputChange = (text: string) => {
    setInput(text);
    const validation = validateInput(text, system);
    setError(validation ? '' : `Invalid ${system} input`);
  };

  const handleSystemChange = (value: string) => {
    setSystem(value);
    const validation = validateInput(input, value);
    setError(validation ? '' : `Invalid ${value} input`);
  };

  const handleConvert = () => {
    if (!validateInput(input, system)) {
      setError(`Invalid ${system} input`);
      setResults({ binary: '', decimal: '', octal: '', hex: '' });
      return;
    }
    setError('');
    setResults(convertNumber(input, system));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Number System Converter</Text>
      <NumberSystemPicker
        systems={SYSTEMS}
        selected={system}
        onChange={handleSystemChange}
      />
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={handleInputChange}
        placeholder={`Enter ${system} number`}
        keyboardType="default"
        autoCapitalize="none"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Convert" onPress={handleConvert} />
      <View style={styles.resultsContainer}>
        {Object.entries(results).map(([key, value]) => (
          <OutputCard key={key} system={key} value={value} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    marginBottom: 12,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
  resultsContainer: {
    width: '100%',
    marginTop: 24,
    gap: 12,
  },
});
