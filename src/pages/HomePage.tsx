import { Container } from '@mantine/core';
import { useSearchParams } from 'react-router-dom';
import { useGetUsersQuery } from '../features/users/api';
import { useUsersFilter } from '../hooks/useUsersFilter';
import { SearchInput, UsersTable, UsersPagination, LoadingState, ErrorState, PageHeader } from '../components';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);
  const search = searchParams.get('search') || '';

  const { data, isLoading, isError } = useGetUsersQuery({ page });


  const filteredUsers = useUsersFilter(data?.data || [], search);

  const handleSearchChange = (value: string) => {
    setSearchParams({ search: value, page: String(page) });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ search, page: String(newPage) });
  };

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return <ErrorState />;
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#ffffff',
      padding: '2rem'
    }}>
      <Container size="xl" style={{display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: 'none' }}>
        <PageHeader title="Users Manager" />
        <div style={{display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', maxWidth: 'none' }}>
          <SearchInput 
            value={search} 
            onChange={handleSearchChange} 
          />
          <UsersTable users={filteredUsers} />
        </div>
        <UsersPagination
          total={data?.total_pages || 1}
          currentPage={page}
          onPageChange={handlePageChange}
        />
      </Container>
    </div>
  );
}
