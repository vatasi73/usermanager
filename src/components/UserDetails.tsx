import { Stack } from '@mantine/core';
import { InfoRow } from '../ui/InfoRow';

interface UserDetailsProps {
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    avatar: string;
  };
}

export function UserDetails({ user }: UserDetailsProps) {
  return (
    <Stack gap={4} style={{ width: '100%', maxWidth: 400 }}>
      <InfoRow label="ID:" value={user.id} />
      <InfoRow label="Пользователь:" value={`${user.first_name} ${user.last_name}`} />
      <InfoRow label="Email:" value={user.email} />
    </Stack>
  );
}
