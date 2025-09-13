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
    <div className="flex-[0.8] mt-6">
      <div className="space-y-6">
        {/* Section Header */}
        <div className="flex items-center gap-2 text-gray-500 text-lg font-medium">
          <VisibilityOffIcon />
          <h1>Update Password</h1>
        </div>

        {/* Form Container */}
        <div className="bg-white p-8 rounded-xl shadow-md max-w-lg mx-auto">
          <form className="flex flex-col gap-5" onSubmit={update}>
            <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-4">
              Change Password
            </h1>

            {/* New Password */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-600">New Password</label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  className="flex-1 outline-none text-gray-800 placeholder-gray-400"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                {showPassword ? (
                  <VisibilityIcon
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-500"
                  />
                ) : (
                  <VisibilityOffIcon
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-500"
                  />
                )}
              </div>
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-600">Confirm Password</label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  className="flex-1 outline-none text-gray-800 placeholder-gray-400"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                {showPassword ? (
                  <VisibilityIcon
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-500"
                  />
                ) : (
                  <VisibilityOffIcon
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-500"
                  />
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-between gap-4 mt-4">
              <button
                type="submit"
                className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-all"
              >
                Update
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/profile")}
                className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-400 transition-all"
              >
                Cancel
              </button>
            </div>

            {/* Loading Spinner */}
            {loading && <Spinner message="Updating..." height={30} width={150} color="#111" messageColor="blue" />}

            {/* Error Messages */}
            {(error.mismatchError || error.backendError) && (
              <p className="text-red-500 mt-2 text-center">
                {error.mismatchError || error.backendError}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
