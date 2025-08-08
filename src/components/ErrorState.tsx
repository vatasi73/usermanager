import { Text, Paper } from '@mantine/core';

export function ErrorState() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper shadow="sm" p="xl" radius="md" withBorder>
        <Text c="red" size="lg" ta="center">Ошибка загрузки пользователей</Text>
      </Paper>
    </div>
  );
}
