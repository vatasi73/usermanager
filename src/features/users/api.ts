import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface UsersListResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export interface UserResponse {
  data: User;
}

export interface UpdateUserRequest {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export interface UpdateUserResponse {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  updatedAt: string;
}

const baseUrl = (import.meta as any).env?.VITE_API_URL || 'https://reqres.in';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const env = (import.meta as any).env || {};
      const apiKey: string | undefined = env.VITE_API_KEY || 'reqres-free-v1';
      const headerName: string = env.VITE_API_KEY_HEADER || 'x-api-key';
      const prefix: string = env.VITE_API_KEY_PREFIX ?? '';
      if (apiKey) {
        headers.set(headerName, `${prefix}${apiKey}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Users', 'User'],
  endpoints: (builder) => ({
    getUsers: builder.query<UsersListResponse, { page: number }>({
      query: ({ page }) => ({ url: `/api/users`, params: { page } }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map((u) => ({ type: 'User' as const, id: u.id })),
              { type: 'Users' as const, id: 'LIST' },
            ]
          : [{ type: 'Users' as const, id: 'LIST' }],
    }),
    getUserById: builder.query<UserResponse, number>({
      query: (id) => `/api/users/${id}`,
      providesTags: (result) =>
        result?.data ? [{ type: 'User', id: result.data.id }] : [],
    }),
    updateUser: builder.mutation<UpdateUserResponse, UpdateUserRequest>({
      query: ({ id, ...body }) => ({
        url: `/api/users/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result) =>
        result ? [{ type: 'User', id: result.id }, { type: 'Users', id: 'LIST' }] : [{ type: 'Users', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useUpdateUserMutation,
} = usersApi;


