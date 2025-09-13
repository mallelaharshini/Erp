import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div
      className="h-screen w-screen flex justify-center items-center bg-gradient-to-br from-purple-600 via-indigo-700 to-blue-800"
      style={{
        backgroundImage: `url('https://source.unsplash.com/random/1920x1080?education')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="flex flex-col items-center space-y-12 p-6 backdrop-blur-md bg-black bg-opacity-30 rounded-3xl shadow-lg max-w-4xl w-full mx-4">
        <h1 className="text-4xl font-bold text-white bg-black bg-opacity-60 px-8 py-3 rounded-2xl shadow-md">
          ERP System
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full justify-items-center">
          {/* Faculty Card */}
          <div className="h-80 w-72 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl shadow-xl flex flex-col items-center justify-center space-y-6 hover:scale-105 transition-transform duration-300">
            <h2 className="text-3xl font-bold text-white">Faculty</h2>
            <Link
              to="/login/facultylogin"
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Login
            </Link>
          </div>

          {/* Student Card */}
          <div className="h-80 w-72 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl shadow-xl flex flex-col items-center justify-center space-y-6 hover:scale-105 transition-transform duration-300">
            <h2 className="text-3xl font-bold text-white">Student</h2>
            <Link
              to="/login/studentlogin"
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
 