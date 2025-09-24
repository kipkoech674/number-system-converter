export function validateInput(input: string, system: string): boolean {
  if (!input) return false;
  switch (system) {
    case 'binary':
      return /^[01]+$/.test(input);
    case 'decimal':
      return /^[0-9]+$/.test(input);
    case 'octal':
      return /^[0-7]+$/.test(input);
    case 'hex':
      return /^[0-9a-fA-F]+$/.test(input);
    default:
      return false;
  }
}

export function convertNumber(input: string, system: string): {
  binary: string;
  decimal: string;
  octal: string;
  hex: string;
} {
  let decimalValue: number;
  try {
    switch (system) {
      case 'binary':
        decimalValue = parseInt(input, 2);
        break;
      case 'decimal':
        decimalValue = parseInt(input, 10);
        break;
      case 'octal':
        decimalValue = parseInt(input, 8);
        break;
      case 'hex':
        decimalValue = parseInt(input, 16);
        break;
      default:
        return { binary: '', decimal: '', octal: '', hex: '' };
    }
    if (isNaN(decimalValue)) throw new Error('Invalid number');
    return {
      binary: decimalValue.toString(2),
      decimal: decimalValue.toString(10),
      octal: decimalValue.toString(8),
      hex: decimalValue.toString(16).toUpperCase(),
    };
  } catch {
    return { binary: '', decimal: '', octal: '', hex: '' };
  }
}