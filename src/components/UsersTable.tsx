import { Table, Text, Center } from '@mantine/core';
import { Link } from 'react-router-dom';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface UsersTableProps {
  users: User[];
}

export function UsersTable({ users }: UsersTableProps) {
  if (!users || users.length === 0) {
    return (
      <Center p="md">
        <Text c="dimmed">Пользователь не найден</Text>
      </Center>
    );
  }

  const rows = users.map((user) => (
    <Table.Tr key={user.id}>
      <Table.Td style={{ width: '80px', textAlign: 'center' }}>
        <Link to={`/users/${user.id}`} style={{ color: '#228be6', textDecoration: 'none' }}>
          {user.id}
        </Link>
      </Table.Td>
      <Table.Td style={{ width: '200px', textAlign: 'left' }}>{user.first_name}</Table.Td>
      <Table.Td style={{ width: '200px', textAlign: 'left' }}>{user.last_name}</Table.Td>
      <Table.Td style={{ width: '300px', textAlign: 'left' }}>{user.email}</Table.Td>
    </Table.Tr>
  ));

  return (
    <Table striped highlightOnHover withTableBorder withColumnBorders style={{ width: '100%', tableLayout: 'fixed' }}>
      <Table.Thead>
        <Table.Tr>
          <Table.Th style={{ width: '80px', textAlign: 'center' }}>ID</Table.Th>
          <Table.Th style={{ width: '200px', textAlign: 'left' }}>First Name</Table.Th>
          <Table.Th style={{ width: '200px', textAlign: 'left' }}>Last Name</Table.Th>
          <Table.Th style={{ width: '300px', textAlign: 'left' }}>Email</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
}
