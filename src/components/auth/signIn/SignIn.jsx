import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import signInSchema from "../../../schema/signIn";
import { zodResolver } from "@hookform/resolvers/zod";
import {  useState } from "react";
import toast from "react-hot-toast";
import supabase from "../../../supabase-client";
import { ScaleLoader } from "react-spinners";

function SignIn() {
  //  handle form=================================================================
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onTouched",
    resolver: zodResolver(signInSchema),
  });
  // loading===============================
  const [isLoading, setIsLoading] = useState(false);
  // create a new account=======================================================
  const navigate = useNavigate();
  async function signIn(values) {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword(values);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("sign In Successfully");
      reset();
      setTimeout(() => navigate("/"), 700);
    }
    setIsLoading(false);
  }

  return (
    <>
      <main className="flex justify-center items-center h-dvh">
        <section className="w-full max-w-md ">
          <form
            onSubmit={handleSubmit(signIn)}
            className="bg-white rounded-lg shadow-xl p-8 mx-auto"
          >
            <h2 className="text-3xl font-bold text-gray-800 capitalize mb-6 text-center">
              Sign in
            </h2>
            <section className="mb-4">
              <section className="mb-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...register("email")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
                {errors.email && touchedFields.email && (
                  <p className="alert border-0 text-[#581528] bg-[#F8D7DA] z-10 my-2 px-2 py-1 rounded-lg capitalize flex gap-2 w-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 shrink-0 stroke-current"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {errors?.email?.message}
                  </p>
                )}
              </section>
              <section className="mb-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  {...register("password")}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Create a password"
                />
                {errors.password && touchedFields.password && (
                  <p className="alert border-0 text-[#581528] bg-[#F8D7DA] z-10 my-2 px-2 py-1 rounded-lg capitalize flex gap-2 w-full">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 shrink-0 stroke-current"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {errors?.password?.message}
                  </p>
                )}
              </section>
            </section>
            <button className="w-full capitalize bg-indigo-600 text-white py-2 cursor-pointer rounded-md hover:bg-indigo-700 transition duration-200 font-medium">
              {isLoading ? (
                <ScaleLoader color="#fff" height={21} width={3} />
              ) : (
                "sign in"
              )}
            </button>
          </form>
          <p className="mt-4 text-center text-sm text-gray-600 capitalize">
            create a new account?{" "}
            <Link
              to="/signUp"
              className="text-indigo-600 capitalize hover:text-indigo-800 font-medium"
            >
              sign Up
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
export default SignIn;
