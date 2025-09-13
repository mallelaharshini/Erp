import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { createTest } from "../../../redux/actions/facultyActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import { ADD_TEST, SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const user = JSON.parse(localStorage.getItem("user"));

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [value, setValue] = useState({
    subjectCode: "",
    section: "",
    year: "",
    test: "",
    totalMarks: "",
    date: "",
    department: user.result.department,
  });

  // Reset errors and form if backend returns errors
  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({
        subjectCode: "",
        section: "",
        year: "",
        test: "",
        totalMarks: "",
        date: "",
        department: user.result.department,
      });
    }
  }, [store.errors, user.result.department]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(createTest(value));
  };

  // Handle post-submit cleanup
  useEffect(() => {
    if (store.errors || store.faculty.testAdded) {
      setLoading(false);
      if (store.faculty.testAdded) {
        setValue({
          subjectCode: "",
          section: "",
          year: "",
          test: "",
          totalMarks: "",
          date: "",
          department: user.result.department,
        });
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_TEST, payload: false });
      }
    }
  }, [store.errors, store.faculty.testAdded, dispatch, user.result.department]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-1 mt-3">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-2 text-gray-600">
          <AddIcon />
          <h1 className="font-semibold text-lg">Create Test</h1>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            {/* Left Column */}
            <div className="flex flex-col space-y-4">
              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Test Name :</h1>
                <input
                  placeholder="Test Name"
                  required
                  className={classes.adminInput}
                  type="text"
                  value={value.test}
                  onChange={(e) => setValue({ ...value, test: e.target.value })}
                />
              </div>

              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Subject Code :</h1>
                <input
                  required
                  placeholder="Subject Code"
                  className={classes.adminInput}
                  type="text"
                  value={value.subjectCode}
                  onChange={(e) => setValue({ ...value, subjectCode: e.target.value })}
                />
              </div>

              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Department :</h1>
                <input
                  required
                  disabled
                  className={classes.adminInput}
                  type="text"
                  value={user.result.department}
                />
              </div>

              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Year :</h1>
                <Select
                  required
                  displayEmpty
                  sx={{ height: 36 }}
                  value={value.year}
                  onChange={(e) => setValue({ ...value, year: e.target.value })}
                >
                  <MenuItem value="">None</MenuItem>
                  {[1, 2, 3, 4].map((y) => <MenuItem key={y} value={y}>{y}</MenuItem>)}
                </Select>
              </div>
            </div>

            {/* Right Column */}
            <div className="flex flex-col space-y-4">
              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Total Marks :</h1>
                <input
                  required
                  placeholder="Total Marks"
                  className={classes.adminInput}
                  type="number"
                  value={value.totalMarks}
                  onChange={(e) => setValue({ ...value, totalMarks: e.target.value })}
                />
              </div>

              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Date :</h1>
                <input
                  required
                  className={classes.adminInput}
                  type="date"
                  value={value.date}
                  onChange={(e) => setValue({ ...value, date: e.target.value })}
                />
              </div>

              <div className={classes.adminForm3}>
                <h1 className={classes.adminLabel}>Section :</h1>
                <Select
                  required
                  displayEmpty
                  sx={{ height: 36 }}
                  value={value.section}
                  onChange={(e) => setValue({ ...value, section: e.target.value })}
                >
                  <MenuItem value="">None</MenuItem>
                  {[1, 2, 3].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </Select>
              </div>
            </div>

            {/* Buttons */}
            <div className="col-span-2 flex justify-end space-x-4 mt-4">
              <button type="submit" className={classes.adminFormSubmitButton}>Submit</button>
              <button
                type="button"
                className={classes.adminFormClearButton}
                onClick={() => {
                  setValue({
                    subjectCode: "",
                    section: "",
                    year: "",
                    test: "",
                    totalMarks: "",
                    date: "",
                    department: user.result.department,
                  });
                  setError({});
                }}
              >
                Clear
              </button>
            </div>

            {/* Loading & Error */}
            <div className="col-span-2 mt-2">
              {loading && <Spinner message="Creating Test" height={30} width={150} color="#111" messageColor="blue" />}
              {(error.testError || error.backendError) && (
                <p className="text-red-500 mt-2">{error.testError || error.backendError}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
