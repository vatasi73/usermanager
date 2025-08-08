import { useMemo } from 'react';

export function useUsersFilter(users: any[], search: string) {
  return useMemo(() => {
    if (!search) return users;
    const s = search.toLowerCase();
    return users.filter(
      (u) =>
        u.first_name.toLowerCase().includes(s) ||
        u.last_name.toLowerCase().includes(s) ||
        u.email.toLowerCase().includes(s)
    );
  }, [users, search]);
}
