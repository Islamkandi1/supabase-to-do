import React, { useContext, useState } from "react";
import supabase from "../../../supabase-client";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { ScaleLoader } from "react-spinners";
import { sessionContext } from "../../../context/SessionUser";

const LogOut = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {session, setSession } = useContext(sessionContext);

  //   log out===============================================
  async function logOut() {
    setIsLoading(true)
    let { error, data } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("log out Successfully");
      setSession(data?.session);
      setTimeout(() => navigate("/signIn"), 700);
    }
    setIsLoading(false)
  }

  return (
    <>
      <section className="flex justify-end items-center mb-6 px-3 md:px-5 py-4">
        <section className="flex items-center gap-4">
          <span className="text-gray-600 capitalize">Welcome, {session?.user?.user_metadata?.full_name}</span>
          <button
            type="button"
            onClick={logOut}
            className="bg-red-500 cursor-pointer capitalize text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-200"
          >
            {isLoading ? (
              <ScaleLoader color="#fff" height={21} width={3} />
            ) : (
              "log out"
            )}
          </button>
        </section>
      </section>
    </>
  );
};

export default LogOut;
