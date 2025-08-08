import { Center, Loader, Paper } from '@mantine/core';

export function LoadingState() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper shadow="sm" p="xl" radius="md" withBorder>
        <Center>
          <Loader size="lg" />
        </Center>
      </Paper>
    </div>
  );
}
