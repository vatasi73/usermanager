import { Pagination, Center } from '@mantine/core';

interface UsersPaginationProps {
  total: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function UsersPagination({ total, currentPage, onPageChange }: UsersPaginationProps) {
  if (total <= 1) return null;

  return (
    <Center mt={20} style={{ width: '100%' }}>
      <Pagination
        total={total}
        value={currentPage}
        onChange={onPageChange}
        size="md"
        radius="md"
        withControls={false}
        withEdges={false}
        styles={{
          control: {
            marginInline: 6,
          },
        }}
      />
    </Center>
  );
}
