import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { studentUpdatePassword } from "../../../../../redux/actions/studentActions";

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
      studentUpdatePassword(
        {
          newPassword: newPassword,
          confirmPassword: confirmPassword,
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
    <div className="flex flex-col items-center w-full max-w-md mx-auto space-y-10 mt-20 px-4">
      <form onSubmit={update} className="flex flex-col space-y-6 w-full">
        <h1 className="text-black text-2xl sm:text-3xl font-bold text-center">
          Update Password
        </h1>

        {/* New Password */}
        <div className="space-y-2">
          <label className="text-gray-700 font-semibold text-sm">New Password</label>
          <div className="bg-gray-100 rounded-lg px-3 flex items-center space-x-3">
            <input
              onChange={(e) => setNewPassword(e.target.value)}
              value={newPassword}
              required
              type={showPassword ? "text" : "password"}
              className="bg-gray-100 text-gray-800 rounded-lg outline-none py-2 px-2 w-full placeholder-gray-400"
              placeholder="Enter new password"
            />
            {showPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 hover:text-gray-700"
              />
            ) : (
              <VisibilityIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 hover:text-gray-700"
              />
            )}
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label className="text-gray-700 font-semibold text-sm">Confirm Password</label>
          <div className="bg-gray-100 rounded-lg px-3 flex items-center space-x-3">
            <input
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
              required
              type={showPassword ? "text" : "password"}
              className="bg-gray-100 text-gray-800 rounded-lg outline-none py-2 px-2 w-full placeholder-gray-400"
              placeholder="Confirm new password"
            />
            {showPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 hover:text-gray-700"
              />
            ) : (
              <VisibilityIcon
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 hover:text-gray-700"
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-transform transform hover:scale-105 duration-150"
        >
          Update
        </button>

        {loading && (
          <Spinner
            message="Updating..."
            height={30}
            width={150}
            color="#111111"
            messageColor="#333333"
          />
        )}

        {error.mismatchError && (
          <p className="text-red-500 text-center text-sm">{error.mismatchError}</p>
        )}
      </form>
    </div>
  );
};

export default Body;
