import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { studentUpdatePassword } from "../../../../../redux/actions/studentActions";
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
    <div className="flex-[0.8] mt-6 px-4 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <div className="flex items-center text-gray-500 space-x-2">
          <VisibilityOffIcon />
          <h1 className="text-lg font-medium">Password</h1>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <form onSubmit={update} className="flex flex-col space-y-6">
            <h1 className="text-black text-2xl sm:text-3xl font-bold text-center">Update Password</h1>

            <div className="space-y-3">
              <label className="text-gray-600 font-semibold text-sm">New Password</label>
              <div className="border border-gray-300 rounded-lg flex items-center px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                  required
                  type={showPassword ? "text" : "password"}
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-sm"
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-gray-600 font-semibold text-sm">Confirm Password</label>
              <div className="border border-gray-300 rounded-lg flex items-center px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  required
                  type={showPassword ? "text" : "password"}
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-sm"
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                </button>
              </div>
            </div>

            <div className={classes.adminFormButton}>
              <button className={classes.adminFormSubmitButton} type="submit">
                Update
              </button>
              <button
                onClick={() => navigate("/admin/profile")}
                className={classes.adminFormClearButton}
                type="button"
              >
                Cancel
              </button>
            </div>

            {loading && (
              <Spinner
                message="Updating"
                height={30}
                width={150}
                color="#111111"
                messageColor="blue"
              />
            )}

            {error.mismatchError && <p className="text-red-500 text-sm text-center">{error.mismatchError}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
