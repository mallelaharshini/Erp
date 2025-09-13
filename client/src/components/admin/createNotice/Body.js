import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import { createNotice } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { CREATE_NOTICE, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [value, setValue] = useState({
    date: "",
    noticeFor: "",
    topic: "",
    content: "",
    from: "",
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({ date: "", noticeFor: "", topic: "", content: "", from: "" });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(createNotice(value));
  };

  useEffect(() => {
    if (store.admin.noticeCreated) {
      setLoading(false);
      setValue({ date: "", noticeFor: "", topic: "", content: "", from: "" });
      dispatch({ type: CREATE_NOTICE, payload: false });
      dispatch({ type: SET_ERRORS, payload: {} });
    } else if (store.errors) {
      setLoading(false);
    }
  }, [store.errors, store.admin.noticeCreated]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-1 mt-3 overflow-auto">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center text-gray-600 space-x-2">
          <EngineeringIcon />
          <h1 className="text-xl font-semibold">Create Notice</h1>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
          <form
            className="flex-1 flex flex-col space-y-4"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className={classes.adminLabel}>Date:</label>
                <input
                  type="date"
                  required
                  className={classes.adminInput}
                  value={value.date}
                  onChange={(e) =>
                    setValue({ ...value, date: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>Topic:</label>
                <input
                  type="text"
                  required
                  placeholder="Topic"
                  className={classes.adminInput}
                  value={value.topic}
                  onChange={(e) =>
                    setValue({ ...value, topic: e.target.value })
                  }
                />
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>To:</label>
                <Select
                  required
                  displayEmpty
                  value={value.noticeFor}
                  onChange={(e) =>
                    setValue({ ...value, noticeFor: e.target.value })
                  }
                  sx={{ height: 40 }}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="faculty">Faculty</MenuItem>
                  <MenuItem value="student">Student</MenuItem>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className={classes.adminLabel}>From:</label>
                <input
                  type="text"
                  required
                  placeholder="From"
                  className={classes.adminInput}
                  value={value.from}
                  onChange={(e) =>
                    setValue({ ...value, from: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className={classes.adminLabel}>Content:</label>
              <textarea
                rows={8}
                required
                placeholder="Content..."
                className={classes.adminInput}
                value={value.content}
                onChange={(e) =>
                  setValue({ ...value, content: e.target.value })
                }
              />
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 mt-4">
              <button
                type="submit"
                className={`${classes.adminFormSubmitButton} flex-1`}
              >
                Submit
              </button>
              <button
                type="button"
                className={`${classes.adminFormClearButton} flex-1`}
                onClick={() => {
                  setValue({
                    date: "",
                    noticeFor: "",
                    topic: "",
                    content: "",
                    from: "",
                  });
                  setError({});
                }}
              >
                Clear
              </button>
            </div>

            {/* Loading & Error */}
            {loading && (
              <div className="mt-4">
                <Spinner
                  message="Creating Notice"
                  height={40}
                  width={160}
                  color="#111"
                  messageColor="blue"
                />
              </div>
            )}
            {(error.noticeError || error.backendError) && (
              <p className="text-red-500 mt-2">
                {error.noticeError || error.backendError}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;
