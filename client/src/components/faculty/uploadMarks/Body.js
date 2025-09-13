import React, { useEffect, useState } from "react";
import BoyIcon from "@mui/icons-material/Boy";
import { useDispatch, useSelector } from "react-redux";
import { getStudent, uploadMark } from "../../../redux/actions/facultyActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { MARKS_UPLOADED, SET_ERRORS } from "../../../redux/actionTypes";
import { getTest } from "../../../redux/actions/facultyActions";

const Body = () => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"));

  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const tests = store.faculty.tests.result;
  const [marks, setMarks] = useState([]);
  const [value, setValue] = useState({
    department: "",
    year: "",
    section: "",
    test: "",
  });
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
      setValue({ department: "", year: "", section: "", test: "" });
    }
  }, [store.errors]);

  const handleInputChange = (mark, _id) => {
    const newMarks = [...marks];
    const index = newMarks.findIndex((m) => m._id === _id);
    if (index === -1) {
      newMarks.push({ _id, value: mark });
    } else {
      newMarks[index].value = mark;
    }
    setMarks(newMarks);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
  };

  const students = useSelector((state) => state.admin.students.result);

  const uploadMarks = () => {
    setError({});
    dispatch(uploadMark(marks, value.department, value.section, value.year, value.test));
  };

  useEffect(() => {
    if (students?.length !== 0) setLoading(false);
  }, [students]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
    setValue({ ...value, department: user.result.department });
  }, []);

  useEffect(() => {
    if (store.errors || store.faculty.marksUploaded) {
      setLoading(false);
      if (store.faculty.marksUploaded) {
        setValue({ department: "", year: "", section: "", test: "" });
        setSearch(false);
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: MARKS_UPLOADED, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.faculty.marksUploaded]);

  useEffect(() => {
    if (value.year !== "" && value.section !== "") {
      dispatch(getTest(value));
    }
  }, [value.year, value.section]);

  return (
    <div className="flex-[0.8] mt-3 p-4">
      <div className="space-y-6">
        <div className="flex items-center space-x-2 text-gray-500">
          <BoyIcon />
          <h1 className="text-lg font-semibold">Upload Marks</h1>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg grid grid-cols-4 gap-4 h-[29.5rem]">
          {/* Filter Form */}
          <form className="flex flex-col space-y-3 col-span-1" onSubmit={handleSubmit}>
            <label className="font-medium">Year</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: 224 }}
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
              <MenuItem value="4">4</MenuItem>
            </Select>

            <label className="font-medium">Section</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: 224 }}
              value={value.section}
              onChange={(e) => setValue({ ...value, section: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
            </Select>

            <label className="font-medium">Test</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: 224 }}
              value={value.test}
              onChange={(e) => setValue({ ...value, test: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              {tests?.map((test, idx) => (
                <MenuItem value={test.test} key={idx}>
                  {test.test}
                </MenuItem>
              ))}
            </Select>

            <button className={`${classes.adminFormSubmitButton} w-56`} type="submit">
              Search
            </button>
          </form>

          {/* Students & Marks */}
          <div className="col-span-3 overflow-y-auto">
            <div className={classes.loadingAndError}>
              {loading && <Spinner message="Loading" height={50} width={150} color="#111" messageColor="blue" />}
              {(error.noStudentError || error.backendError) && (
                <p className="text-red-500 font-bold">{error.noStudentError || error.backendError}</p>
              )}
            </div>

            {search && !loading && Object.keys(error).length === 0 && students?.length > 0 && (
              <div className={`${classes.adminData} h-[20rem]`}>
                <div className="grid grid-cols-8 gap-2 font-semibold border-b border-gray-300 pb-2 mb-2">
                  <span className="col-span-1">Sr no.</span>
                  <span className="col-span-2">Name</span>
                  <span className="col-span-2">Username</span>
                  <span className="col-span-1">Section</span>
                  <span className="col-span-2">Marks</span>
                </div>
                {students.map((stu, idx) => (
                  <div key={idx} className="grid grid-cols-8 gap-2 items-center mb-2">
                    <span className="col-span-1">{idx + 1}</span>
                    <span className="col-span-2">{stu.name}</span>
                    <span className="col-span-2">{stu.username}</span>
                    <span className="col-span-1">{stu.section}</span>
                    <input
                      type="text"
                      value={marks.find((m) => m._id === stu._id)?.value || ""}
                      onChange={(e) => handleInputChange(e.target.value, stu._id)}
                      className="col-span-2 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                ))}
              </div>
            )}

            {search && Object.keys(error).length === 0 && students?.length > 0 && (
              <div className="flex justify-end mt-4">
                <button
                  onClick={uploadMarks}
                  className={`${classes.adminFormSubmitButton} bg-blue-500`}
                >
                  Upload
                </button>
              </div>
            )}

            {(error.examError || error.backendError) && (
              <p className="text-red-500 font-bold mt-2">
                {error.examError || error.backendError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
