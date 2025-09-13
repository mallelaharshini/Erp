import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { facultyUpdatePassword } from "../../../../../redux/actions/facultyActions";
import * as classes from "../../../../../utils/styles";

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
    <div className="flex-[0.8] mt-6 flex justify-center">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">
        <div className="flex items-center text-gray-500 space-x-2 mb-6">
          <VisibilityOffIcon />
          <h1 className="text-lg font-semibold">Password Management</h1>
        </div>

        <form onSubmit={update} className="flex flex-col space-y-6">
          <h1 className="text-2xl font-bold text-center text-black">
            Update Password
          </h1>

          {/* New Password */}
          <div className="flex flex-col space-y-1">
            <label className="text-gray-700 font-semibold text-sm">
              New Password
            </label>
            <div className="flex items-center border rounded-lg px-3">
              <input
                type={showPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                placeholder="Enter new password"
                className="flex-1 py-2 outline-none placeholder-gray-400"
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
          <div className="flex flex-col space-y-1">
            <label className="text-gray-700 font-semibold text-sm">
              Confirm Password
            </label>
            <div className="flex items-center border rounded-lg px-3">
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm new password"
                className="flex-1 py-2 outline-none placeholder-gray-400"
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
          <div className="flex justify-between space-x-4 mt-4">
            <button
              type="submit"
              className={`${classes.adminFormSubmitButton} flex-1`}>
              Update
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/profile")}
              className={`${classes.adminFormClearButton} flex-1`}>
              Cancel
            </button>
          </div>

          {/* Spinner & Errors */}
          {loading && (
            <Spinner
              message="Updating..."
              height={30}
              width={150}
              color="#111111"
              messageColor="blue"
            />
          )}
          {(error.mismatchError || error.backendError) && (
            <p className="text-red-500 text-center font-medium mt-2">
              {error.mismatchError || error.backendError}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
