import React from "react";
import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Recommendation from "./components/Recommendation.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Signin from "./components/SignUp.jsx";
import Profile from "./components/Profile.jsx";
import Search from "./components/Search.jsx";

import AuthState from "./Context/authstate.jsx";
import ProfileState from "./Context/profileState.jsx";

import Footer from "./Footer";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    {
      path: "/recommendation",
      element: (
        <div className="recommender-container h-screen">
          <Sidebar />
          <Recommendation />
        </div>
      ),
    },
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signin /> },
    { path: "/profile", element: <Profile /> },
    { path: "/search", element: <Search /> },
  ]);

  return (
    <AuthState>
      <ProfileState>
        {/* Routed pages */}
        <RouterProvider router={router} />

        {/* GLOBAL FOOTER (always visible) */}
        <Footer />
      </ProfileState>
    </AuthState>
  );
}

export default App;
