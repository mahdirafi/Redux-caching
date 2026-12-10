import { Link, useLocation } from "react-router";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from "../redux/features/userApi";
import Loader from "./Loader";
import { useState } from "react";

const Users = () => {
  const [page, setPage] = useState(1);
  const {
    data: users = {},
    error,
    isLoading,
  } = useGetUsersQuery({ page, limit: 6 });
  console.log(users.data);

  const { pathname } = useLocation();

  // const { data: users = [], isLoading, error } = useGetUsersQuery( undefined , {
  //   pollingInterval:5000
  // });
  // console.log(error);

  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      alert("User Deleting Successfully!");
    } catch (error) {
      console.log("Something wrong for user delete", error);
    }
  };

  if (isLoading) return <Loader />;

  if (error) {
    return (
      <p className="text-center text-red-500 my-10">
        Something Wrong for Loading Data!
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 my-10">
      <h2 className="text-3xl font-bold text-center mb-8">
        {pathname === "/" ? "Home Page" : "Our Users"}
      </h2>

      {users.length === 0 ? (
        <p className="text-center text-gray-500">No found in users</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center">
          {users?.data.map((user) => (
            <div
              key={user.id}
              className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Avatar + Name */}
              <div className="flex items-center gap-4 mb-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center text-xl font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                  {user.name}
                </h3>
              </div>

              {/* Info */}
              <div className="space-y-2 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  <span>📧</span> {user.email}
                </p>
                <p className="flex items-center gap-2">
                  <span>📞</span> {user.phone}
                </p>
                <p className="flex items-center gap-2">
                  <span></span> {user?.city}
                </p>
              </div>
              <div className=" flex justify-evenly gap-4  w-60 my-6 ">
                <button
                  onClick={() => handleDelete(user?.id)}
                  className="px-4 py-2 bg-red-500 text-white cursor-pointer rounded shadow-xl "
                >
                  Delete
                </button>
                <Link to={`/edit-user/${user?.id}`}>
                  <button className="px-4 py-2 bg-green-500 text-white cursor-pointer rounded shadow-xl ">
                    Update
                  </button>
                </Link>
              </div>
            </div>
          ))}

       

        </div>
      )}



         <div className="mt-8 flex items-center justify-center gap-4  ">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="py-1 px-4 bg-sky-500 text-white rounded shadow cursor-pointer"
            >
              Previous
            </button>
            {page}
            <button
              onClick={() => setPage((prev) => Math.max(prev + 1))}
              className="py-1 px-4 bg-sky-500 text-white rounded shadow cursor-pointer"
            >
              Next
            </button>
          </div>
    </div>
  );
};

export default Users;
