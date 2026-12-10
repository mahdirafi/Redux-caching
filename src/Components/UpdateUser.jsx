import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { useGetUserByIdQuery, useUpdateUserByIdMutation } from "../redux/features/userApi";
import Loader from "./Loader";

const UpdateUser = () => {
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const navigate = useNavigate();
  const { data: user = {}, isLoading, error } = useGetUserByIdQuery(id);
  const [updateUserById] = useUpdateUserByIdMutation();
  

  const onSubmit = async (data ) => {
    try {
       const response =  await updateUserById({id, ...data , isActive: true});
       console.log(response);
      alert("successfully Update user");
      navigate("/");
    } catch (error) {
      console.error("Creating New user", error);
    }
  };

  if (user && !isLoading && !error && !reset.called) {
    reset(user);
    reset.called = true;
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
    <div className="shadow-sm rounded-lg p-8 ">
      <h2 className="text-xl font-semibold mb-5 text-center">Update User</h2>

      <form
        className="space-y-2 max-w-3xl mx-auto"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <label className="block mb-2">Name:</label>
          <input
            type="text"
            placeholder="Enter your Name"
            className="p-2 border-blue-200 w-full border focus:outline-none "
            {...register("name", { required: "name is required" })}
          />
        </div>
        <div>
          <label className="block mb-2">Email:</label>
          <input
            type="email"
            placeholder="Enter your Email"
            className="p-2 border-blue-200 w-full border focus:outline-none "
            {...register("email", { required: "Email is required" })}
          />
        </div>
        <div>
          <label className="block mb-2">Age:</label>
          <input
            type="number"
            placeholder="Enter your age"
            className="p-2 border-blue-200 w-full border focus:outline-none "
            {...register("age", { required: "age is required" })}
          />
        </div>
        <div>
          <label className="block mb-2">Phone:</label>
          <input
            type="tel"
            placeholder="Enter your phone"
            className="p-2 border-blue-200 w-full border focus:outline-none"
            {...register("phone", { required: "Phone is required" })}
          />
          {/* {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )} */}
        </div>

        <div>
          <label className="block mb-2">City:</label>
          <input
            type="text"
            placeholder="Enter your city"
            className="p-2 border-blue-200 w-full border focus:outline-none "
            {...register("city", { required: "city is required" })}
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-sky-800 text-white cursor-pointer shadow-xl"
        >
          Update User
        </button>
      </form>
    </div>
  );
};

export default UpdateUser;
