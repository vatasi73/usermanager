import { TextInput } from '@mantine/core';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <TextInput
      placeholder="Поиск по имени или email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      size="md"
      radius="md"
      mb={20}
      styles={{
        input: {
          border: '1px solid #e9ecef',
          backgroundColor: '#ffffff',
          color: '#212529',
          fontSize: '15px',
          height: '44px',
          width: '100%',
          borderRadius: '12px',
          padding: '0 16px',
          '&:focus': {
            borderColor: '#228be6',
            boxShadow: '0 0 0 1px #228be6',
          },
          '&::placeholder': {
            color: '#adb5bd',
            opacity: 1,
          },
        },
      }}
    />
  );
}
