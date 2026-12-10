import { useForm } from "react-hook-form";
import { useAddNewUserMutation } from "../redux/features/userApi";
import { useNavigate } from "react-router";

 

const AddUser = () => {
    const {  register,  handleSubmit,  formState: { errors },  } = useForm({
    defaultValues: { email: "" },
  })
  const [addNewUser] = useAddNewUserMutation();
  const navigate= useNavigate();

  const onSubmit =async (data) => {
    try {
        await addNewUser({...data,isActive:false});
        alert("successfully add new user");
        navigate("/")
    } catch (error) {
        console.error("Creating New user", error)
    }
  }
    return (
        <div className="shadow-sm rounded-lg p-8 ">
            <h2 className="text-xl font-semibold mb-5">Add New User</h2>

            <form className="space-y-2 max-w-3xl mx-auto" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="block mb-2">Name:</label>
                    <input type="text" placeholder="Enter your Name" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("name", { required: "name is required" })}/>
                </div>
                <div>
                    <label className="block mb-2">Email:</label>
                    <input type="email" placeholder="Enter your Email" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("email", { required: "Email is required" })}/>
                </div>
                <div>
                    <label className="block mb-2">Age:</label>
                    <input type="number" placeholder="Enter your age" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("age", { required: "age is required" })}/>
                </div>
                <div>
                    <label className="block mb-2">Phone:</label>
                    <input type="number" placeholder="Enter your age" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("phone", { required: "phone is required" })}/>
                </div>
                <div>
                    <label className="block mb-2">Gender:</label>
                    <input type="text" placeholder="Enter your gender" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("gender", { required: "gender is required" })}/>
                </div>
                <div>
                    <label className="block mb-2">City:</label>
                    <input type="text" placeholder="Enter your city" className="p-2 border-blue-300 w-full border focus:outline-none " {...register("city", { required: "city is required" })}/>
                </div>
                
                <button type="submit" className="px-4 py-2 bg-sky-800 text-white cursor-pointer shadow-xl">Add New User</button>
            </form>
            
        </div>
    );
};

export default AddUser;