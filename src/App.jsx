import SignUp from "./components/auth/signUp/SignUp";
import SignIn from "./components/auth/signIn/SignIn";
import ToDo from "./components/To-do/ToDo";
import { Toaster } from "react-hot-toast";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoutesAuth from "./protectedRoutes/ProtectedAuth";
import Protected from "./protectedRoutes/protected";
import NotFound from "./components/notFound/NotFound";
import SessionUser from "./context/SessionUser";

function App() {
  const router = createBrowserRouter([
    {
      index: true,
      element: (
        <Protected>
          <ToDo />
        </Protected>
      ),
    },
    {
      path: "/signUp",
      element: (
        <ProtectedRoutesAuth>
          <SignUp />
        </ProtectedRoutesAuth>
      ),
    },
    {
      path: "/signIn",
      element: (
        <ProtectedRoutesAuth>
          <SignIn />
        </ProtectedRoutesAuth>
      ),
    },
    {path:"*",element:<NotFound/>}
  ]);
  return (
    <>
      <Toaster />
      <SessionUser>
        <RouterProvider router={router} />
      </SessionUser>
    </>
  );
}

export default App;
