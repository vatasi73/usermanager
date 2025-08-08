import { Title } from '@mantine/core';

interface PageHeaderProps {
  title: string;
}

export function PageHeader({ title }: PageHeaderProps) {
  return (
    <Title order={1} mb={20} style={{ color: '#343a40', fontWeight: 600 }}>
      {title}
    </Title>
  );
}
