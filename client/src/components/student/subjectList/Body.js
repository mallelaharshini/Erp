import React, { useEffect, useState } from "react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useDispatch, useSelector } from "react-redux";
import { getSubject } from "../../../redux/actions/adminActions";
import Spinner from "../../../utils/Spinner";
import { SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const [search, setSearch] = useState(false);

  const [value, setValue] = useState({
    department: "",
    year: "",
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getSubject(value));
  };

  const subjects = useSelector((state) => state.admin.subjects.result);

  useEffect(() => {
    if (subjects?.length !== 0) setLoading(false);
  }, [subjects]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, [dispatch]);

  return (
    <div className="flex-[0.8] mt-4 px-4">
      <div className="space-y-6">
        <div className="flex items-center space-x-2 text-gray-600">
          <MenuBookIcon fontSize="medium" />
          <h1 className="text-lg font-semibold">All Subjects</h1>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 h-[30rem] overflow-y-auto">
          <div className={classes.loadingAndError}>
            {loading && (
              <Spinner
                message="Loading"
                height={50}
                width={150}
                color="#111111"
                messageColor="blue"
              />
            )}
            {error.noSubjectError && (
              <p className="text-red-500 text-xl font-semibold">
                {error.noSubjectError}
              </p>
            )}
          </div>

          {!loading &&
            Object.keys(error).length === 0 &&
            subjects?.length !== 0 && (
              <div className={classes.adminData}>
                <div className="grid grid-cols-7 gap-2 border-b border-gray-300 pb-2 mb-4">
                  <h1 className={`${classes.adminDataHeading} col-span-1`}>
                    Sr No.
                  </h1>
                  <h1 className={`${classes.adminDataHeading} col-span-2`}>
                    Subject Code
                  </h1>
                  <h1 className={`${classes.adminDataHeading} col-span-3`}>
                    Subject Name
                  </h1>
                  <h1 className={`${classes.adminDataHeading} col-span-1`}>
                    Total Lectures
                  </h1>
                </div>

                {subjects?.map((sub, idx) => (
                  <div
                    key={idx}
                    className={`${classes.adminDataBody} grid grid-cols-7 gap-2 py-2 border-b border-gray-200`}>
                    <h1 className={`col-span-1 ${classes.adminDataBodyFields}`}>
                      {idx + 1}
                    </h1>
                    <h1 className={`col-span-2 ${classes.adminDataBodyFields}`}>
                      {sub.subjectCode}
                    </h1>
                    <h1 className={`col-span-3 ${classes.adminDataBodyFields}`}>
                      {sub.subjectName}
                    </h1>
                    <h1 className={`col-span-1 ${classes.adminDataBodyFields}`}>
                      {sub.totalLectures}
                    </h1>
                  </div>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Body;
