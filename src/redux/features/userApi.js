import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000",
  }),
  tagTypes: ["Users"],

  endpoints: (builder) => ({
    getUsers: builder.query({
     query: ({page, limit}) => `/users?_page=${page}&_per_page=${limit}`,
      // providesTags: ["Users"],  //Generale version
      providesTags: (result) =>
        result ? result.data.map(({ id }) => ({ type: "Users", id })) : ["Users"], //Advanced version
    }),

    //Get single user details
    getUserById: builder.query({
      query: (id) => `/users/${id}`,
    }),

    // add new user
    addNewUser: builder.mutation({
      query: (data) => ({
        url: "/users",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Users"],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      // invalidatesTags: ["Users"], //Generale version
      invalidatesTags: (result, error, userId) => [
        { type: "Users", id: userId },
      ], // Advanced version
    }),

    // update user by id
    updateUserById: builder.mutation({
      query: ({id , ...rest }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body: rest,
      }),
    }),
    // invalidatesTags: ["Users"], //Generale version
    invalidatesTags: (result, error, {id}) => [{ type: "Users", id:id }], // Advanced version
  }),
});

export const {
  useGetUsersQuery,
  useAddNewUserMutation,
  useDeleteUserMutation,
  useGetUserByIdQuery,
  useUpdateUserByIdMutation,
} = userApi;

export default userApi;
