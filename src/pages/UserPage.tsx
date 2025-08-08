import { useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from '@mantine/form';
import { Container, Paper, Center, Loader, Text } from '@mantine/core';
import { useGetUserByIdQuery, useUpdateUserMutation } from '../features/users/api';
import { UserProfile, UserEditModal } from '../components';
import { CustomNotification } from '../components/CustomNotification';
import { BackButton } from '../components/BackButton';

export default function UserPage() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const { data, isLoading, isError } = useGetUserByIdQuery(userId, { skip: !userId });
  const [opened, setOpened] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  const form = useForm({
    initialValues: {
      first_name: '',
      last_name: '',
      email: '',
    },
    validate: {
      first_name: (v) => (!v ? 'Имя обязательно' : null),
      last_name: (v) => (!v ? 'Фамилия обязательна' : null),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Некорректный email'),
    },
  });


  const handleOpenEdit = useCallback(() => {
    if (data?.data) {
      form.setValues({
        first_name: data.data.first_name || '',
        last_name: data.data.last_name || '',
        email: data.data.email || '',
      });
      setOpened(true);
    }
  }, [data, form]);

  const handleCloseEdit = useCallback(() => {
    setOpened(false);
  }, []);

  const handleSubmit = async (values: typeof form.values) => {
    try {
      await updateUser({ id: userId, ...values }).unwrap();
      setNotification({ message: 'Пользователь успешно обновлён', type: 'success' });
      setOpened(false);
    } catch {
      setNotification({ message: 'Ошибка при обновлении пользователя', type: 'error' });
    }
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Paper shadow="sm" p="xl" radius="md" withBorder>
          <Center>
            <Loader size="lg" />
          </Center>
        </Paper>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div style={{ minHeight: '100vh', background: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Paper shadow="sm" p="xl" radius="md" withBorder>
          <Text c="red" size="lg" ta="center">Ошибка загрузки пользователя</Text>
        </Paper>
      </div>
    );
  }

  const user = data.data;

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', position: 'relative' }}>
      <Container size="md">
        <Paper shadow="sm" radius="md" withBorder style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <BackButton />
          <UserProfile user={user} onEdit={handleOpenEdit} />
        </Paper>
      </Container>
      <UserEditModal
        opened={opened}
        onClose={handleCloseEdit}
        form={form}
        onSubmit={form.onSubmit(handleSubmit)}
        isUpdating={isUpdating}
      />
      {notification && (
        <CustomNotification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
}
