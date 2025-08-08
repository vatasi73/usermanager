import { Modal, Button, Group, Stack } from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import { Input } from './Input';

interface UserEditModalProps {
  opened: boolean;
  onClose: () => void;
  form: UseFormReturnType<{ first_name: string; last_name: string; email: string }>;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isUpdating: boolean;
}

export function UserEditModal({ opened, onClose, form, onSubmit, isUpdating }: UserEditModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Редактировать пользователя"
      centered
      size="md"
      radius="md"
      zIndex={99999}
      overlayProps={{ opacity: 0.92, blur: 2, color: '#000' }}
      withinPortal={false}
      closeButtonProps={{ size: 'xs', radius: 'xl', style: { top: 0, right: -10, minWidth: 24, minHeight: 24, width: 24, height: 24, padding: 0, position: 'absolute', } }}
      styles={{
        content: {
          left: 'calc(50% - 161px)',
          top: '30%',
          transform: 'translate(-50%, -35%)',
          position: 'fixed',
        },
      }}
    >
      <form onSubmit={onSubmit}>
        <Stack gap="md">
          <Input
            label="Имя"
            placeholder="Введите имя"
            value={form.values.first_name}
            onChange={(value) => form.setFieldValue('first_name', value)}
            required
            error={form.errors.first_name}
          />
          <Input
            label="Фамилия"
            placeholder="Введите фамилию"
            value={form.values.last_name}
            onChange={(value) => form.setFieldValue('last_name', value)}
            required
            error={form.errors.last_name}
          />
          <Input
            label="Email"
            placeholder="Введите email"
            value={form.values.email}
            onChange={(value) => form.setFieldValue('email', value)}
            required
            error={form.errors.email}
          />
          <Group style={{display: 'flex', gap: '10px',paddingTop: '10px'}}>
            <Button
              variant="default"
              onClick={onClose}
              disabled={isUpdating}
              radius="md"
              type="button"
            >
              Отмена
            </Button>
            <Button
              type="submit"
              loading={isUpdating}
              radius="md"
            >
              Сохранить
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
