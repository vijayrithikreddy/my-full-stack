import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { RegisterRequest } from "../interfaces/RegisterRequest";
import { serviceRegister } from "../service/AuthService";
import { toast } from "react-toastify";



function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterRequest>();

  const onSubmit = (data: RegisterRequest) => {
    console.log(data);
    const response = serviceRegister(data);
    console.log(response);
    reset();
  };
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-orange-50 px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        <h1 className="mb-2 text-center text-3xl font-bold text-orange-500">
          Create Account
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Register to start ordering delicious food.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          {/* Name */}

          <div>

            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
              {...register("name", {
                required: "Name is required",
              })}
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.name?.message}
            </p>

          </div>

          {/* Email */}

          <div>

            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email",
                },
              })}
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.email?.message}
            </p>

          </div>

          {/* Password */}

          <div>

            <label className="mb-2 block font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />

            <p className="mt-1 text-sm text-red-500">
              {errors.password?.message}
            </p>

          </div>

          {/* Role */}

          <div>

            <label className="mb-2 block font-medium">
              Role
            </label>

            <select
              className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
              {...register("role", {
                required: "Please select a role",
              })}
            >
              <option value="">Select Role</option>
              <option value="ROLE_CUSTOMER">Customer</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>

            <p className="mt-1 text-sm text-red-500">
              {errors.role?.message}
            </p>

          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
            onClick={() => {
              navigate("/login")
              toast.success("Registered Successfully")}}
          >
            Register
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-orange-500 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;