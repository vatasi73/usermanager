import { Group, Text } from '@mantine/core';
import type { ComponentPropsWithoutRef } from 'react';

interface InfoRowProps extends ComponentPropsWithoutRef<typeof Group> {
  label: React.ReactNode;
  value: React.ReactNode;
}

export function InfoRow({ label, value, ...groupProps }: InfoRowProps) {
  return (
    <Group {...groupProps} style={{ display: 'flex', flexDirection: 'row', gap: '8px', height: '40px' }}>
      <Text fw={500}>{label}</Text>
      <Text>{value}</Text>
    </Group>
  );
}
