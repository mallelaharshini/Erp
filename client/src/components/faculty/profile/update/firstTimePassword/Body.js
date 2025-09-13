import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { facultyUpdatePassword } from "../../../../../redux/actions/facultyActions";

const Body = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);

  const store = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const updatePassword = (e) => {
    e.preventDefault();
    setLoading(true);
    dispatch(
      facultyUpdatePassword(
        {
          newPassword,
          confirmPassword,
          email: user.result.email,
        },
        navigate
      )
    );
  };

  useEffect(() => {
    if (store.errors) {
      setLoading(false);
      setNewPassword("");
      setConfirmPassword("");
    }
  }, [store.errors]);

  return (
    <div className="flex flex-col items-center justify-center w-full space-y-10 mt-24 px-4">
      <form
        onSubmit={updatePassword}
        className="flex flex-col space-y-6 items-center w-full max-w-md bg-white p-6 rounded-2xl shadow-md"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Update Password
        </h1>

        {/* New Password */}
        <div className="w-full">
          <label className="text-gray-600 font-semibold text-sm mb-1 block">
            New Password
          </label>
          <div className="relative">
            <input
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              required
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-2 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="New Password"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </span>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="w-full">
          <label className="text-gray-600 font-semibold text-sm mb-1 block">
            Confirm Password
          </label>
          <div className="relative">
            <input
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
              required
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-2 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Confirm Password"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition-all duration-200"
        >
          Update
        </button>

        {/* Spinner */}
        {loading && <Spinner message="Updating" height={30} width={150} color="#111111" messageColor="blue" />}

        {/* Errors */}
        {(error.mismatchError || error.backendError) && (
          <p className="text-red-500 font-medium">{error.mismatchError || error.backendError}</p>
        )}
      </form>
    </div>
  );
};

export default Body;
