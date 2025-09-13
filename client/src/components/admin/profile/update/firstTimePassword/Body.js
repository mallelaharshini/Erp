import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminUpdatePassword } from "../../../../../redux/actions/adminActions";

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

  const update = (e) => {
    e.preventDefault();
    setLoading(true);
    dispatch(
      adminUpdatePassword(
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
    <div className="flex justify-center items-start mt-16 w-full">
      <form
        onSubmit={update}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Update Password
        </h1>

        {/* New Password */}
        <div className="flex flex-col space-y-1">
          <label className="text-gray-600 font-semibold text-sm">
            New Password
          </label>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <input
              type={showPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              required
              className="flex-1 outline-none bg-transparent placeholder-gray-400 text-gray-800"
            />
            {showPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500"
              />
            ) : (
              <VisibilityIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500"
              />
            )}
          </div>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col space-y-1">
          <label className="text-gray-600 font-semibold text-sm">
            Confirm Password
          </label>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              required
              className="flex-1 outline-none bg-transparent placeholder-gray-400 text-gray-800"
            />
            {showPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500"
              />
            ) : (
              <VisibilityIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500"
              />
            )}
          </div>
        </div>

        {/* Buttons */}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all duration-200">
          Update
        </button>

        {/* Loading & Error */}
        {loading && (
          <Spinner
            message="Updating..."
            height={30}
            width={150}
            color="#111"
            messageColor="blue"
          />
        )}
        {(error.mismatchError || error.backendError) && (
          <p className="text-red-500 text-center">
            {error.mismatchError || error.backendError}
          </p>
        )}
      </form>
    </div>
  );
};

export default Body;
