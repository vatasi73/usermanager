import { Stack, Avatar, Button } from '@mantine/core';
import { UserDetails } from './UserDetails';

interface UserProfileProps {
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    avatar: string;
  };
  onEdit: () => void;
}

export function UserProfile({ user, onEdit }: UserProfileProps) {
  return (
    <Stack>
      <Stack style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px' }}>
        <Avatar src={user.avatar} size={80} radius="xl" />
        <UserDetails user={user} />
      </Stack>
      <Button onClick={onEdit} size="sm" radius="md" mt={8}
        style={{ border: '1px solid #e0e0e0', boxShadow: 'none', transition: 'border-color 0.2s', borderColor: '#e0e0e0' }}
        styles={{ root: { '&:hover': { borderColor: '#228be6' } } }}
      >
        Редактировать пользователя
      </Button>
    </Stack>
  );
}
