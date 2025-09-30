import axios from "axios";
import Swal from "sweetalert2";

const FETCH_API_START = "FETCH_API_START";
const FETCH_API_END = "FETCH_API_END";
const FETCH_API_ERROR = "FETCH_API_ERROR";
export const testApi = (currentPage,sortReport) => {
  return async (dispatch) => {
    let token = localStorage.getItem("ACCESS_TOKEN");
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let result = await axios.get(
        `http://localhost:8000/api/checkrecords/?page=${currentPage}&ordering=${sortReport}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Hello", result.data);
      dispatch({
        type: "FETCH_RECORD",
        payload: result.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      console.log("Checking:", error);
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });

      dispatch({
        type: FETCH_API_END,
      });
      return null;
    }
  };
};
export const getSelectedDay = (day) => {
  return async (dispatch) => {
    let token = localStorage.getItem("ACCESS_TOKEN");
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let result = await axios.post(
        `http://localhost:8000/api/get-pick-date/`,
        day,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Hello", result.data);
      dispatch({
        type: "FETCH_RECORD",
        payload: result.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      console.log("Checking:", error);
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });

      dispatch({
        type: FETCH_API_END,
      });
      return null;
    }
  };
};
export const getCurrentDay = () => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      const response = await axios.get(
        "http://localhost:8000/api/get-current-day/"
      );

      dispatch({
        type: "FETCH_CURRENT_DAY",
        payload: response.data[0],
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const checkoutHandle = (record_id, formData, navigate) => {
  return async (dispatch) => {
    // for (const f of formData) {
    //   console.log(f)
    // }
    let isAdmin = localStorage.getItem("USER_ROLE");
    dispatch({
      type: FETCH_API_START,
    });
    try {
      const response = await axios.post(
        `http://localhost:8000/api/update-check-item/${record_id}/`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      dispatch({
        type: "CHECKOUT_SUCCESS",
      });
      Swal.fire({
        title: "Success!",
        text: response.data.message,
        icon: "success",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
      if (isAdmin) {
        navigate("/admin/homepage");
      } else {
        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const checkinAction = (year, weekday, time, checkin_person) => {
  return async (dispatch) => {
    console.log("ACtion chekin", { year, weekday, time, checkin_person });
    let dataToServer = {
      date_day: year,
      day_of_week: weekday,
      checkin_time: time,
      checkin_person: checkin_person,
      checkout_time: null,
      checkout_person: "",
      has_window: false,
      blinder: false,
      door: false,
      air_con: false,
      light: false,
      fire: false,
    };
    let token = localStorage.getItem("ACCESS_TOKEN");
    dispatch({
      type: FETCH_API_START,
    });
    try {
      const response = await axios.post(
        "http://localhost:8000/record/",
        dataToServer,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      Swal.fire({
        title: "Success!",
        text: "Checkin Successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const getRecordDetailAction = (id, navigate) => {
  let token = localStorage.getItem("ACCESS_TOKEN");
  console.log(id);
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      const response = await axios.get(`http://localhost:8000/record/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Checking", response.data);
      if (response.data.checkout_items.length === 0) {
        Swal.fire({
          title: "Error!",
          text: "まだチェックアウトされていない。",
          icon: "error",
          confirmButtonText: "OK",
        }).then(() => {
          navigate(-1);
        });
      } else {
        dispatch({
          type: "RECORD_DETAIL",
          payload: response.data,
        });
        dispatch({
          type: FETCH_API_END,
        });
      }
    } catch (error) {
      console.log("Hello Error", error);
      if (error.status == 401) {
        navigate("/login");
      }
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const updateCheckoutItem = (formData) => {
  return async (dispatch) => {
    // for (const item of formData) {
    //   console.log(item);

    // }
    let token = localStorage.getItem("ACCESS_TOKEN");
    dispatch({
      type: FETCH_API_START,
    });
    try {
      const response = await axios.post(
        `http://localhost:8000/api/update-checkout-item/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        title: "Success!",
        text: "更新しました。",
        icon: "success",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: error.message,
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const exportDataHandle = () => {
  return async (dispatch) => {
    let token = localStorage.getItem("ACCESS_TOKEN");
    try {
      const response = await axios.get(
        "http://localhost:8000/api/export-checkrecords/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // By default, axios assumes JSON. For binary files, you must use responseType: "blob".
          responseType: "blob", // 🔑 tell axios to expect binary data
        }
      );
      //       In the browser, JavaScript can’t just “save” a file directly to your disk (for security reasons).
      // So when you get the binary data (Excel, PDF, image, etc.) from the server, the browser only sees it as a blob in memory.
      // To actually download binary file from server as a file in frontend, you need to tell the browser:
      // “Hey, here’s a file, please save it with this name.”
      // That’s why we need to create a temporary <a> (anchor link) with download attribute and automatically click into it
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "checkrecords.xlsx"); // file name
      document.body.appendChild(link);
      link.click(); // 🔑 programmatically click → triggers download
      link.remove();
    } catch (error) {
      console.log(error);
    }
  };
};
