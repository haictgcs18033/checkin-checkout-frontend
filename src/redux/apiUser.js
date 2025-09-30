import axios from "axios";
import { data } from "react-router-dom";
import Swal from "sweetalert2";

const FETCH_API_START = "FETCH_API_START";
const FETCH_API_END = "FETCH_API_END";
const FETCH_API_ERROR = "FETCH_API_ERROR";
const refresh_token = localStorage.getItem("REFRESH_TOKEN");
const access_token = localStorage.getItem("ACCESS_TOKEN");
// User API
export const login = (credential, navigate) => {
  return async (dispatch) => {
    // dispatch({
    //   type: FETCH_API_START,
    // });
    try {
      const response = await axios.post(
        "http://localhost:8000/api/login/",
        credential
      );
      // Handle successful login
      console.log("Login successful!", response.data);
      Swal.fire({
        title: "Success!",
        text: "You have logged in successfully.",
        icon: "success",
        confirmButtonText: "OK",
      });
      // You would typically store the token/user data here (e.g., in localStorage, Redux, or a Context)
      localStorage.setItem("ACCESS_TOKEN", response.data.access_token);
      localStorage.setItem("REFRESH_TOKEN", response.data.refesh_token);
      localStorage.setItem("USER", response.data.username);
      localStorage.setItem("USER_ID", response.data.user_id);
      localStorage.setItem("USER_ROLE", response.data.role);
      dispatch({
        type: FETCH_API_END,
      });
      //   role = false(user) ; role = true (admin)
      if (response.data.role == false) {
        navigate("/");
      } else {
        navigate("/admin/homepage");
      }
    } catch (error) {
      dispatch({
        type: FETCH_API_ERROR,
        payload: error.message,
      });
      Swal.fire({
        title: "Error!",
        text: "メールとパスワードが間違った。",
        icon: "warning",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const logout = (navigate) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });

    try {
      const response = await axios.post("http://localhost:8000/api/logout/", {
        refresh_token: refresh_token,
      });
      localStorage.clear();
      dispatch({
        type: "LOGOUT",
      });
      dispatch({
        type: FETCH_API_END,
      });
      navigate("/login");
      Swal.fire({
        title: "Success!",
        text: "You have logged out successfully.",
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err) {
      if (err.response && err.response.status === 400) {
        // Token expired or blacklisted
        localStorage.clear();
        window.location.href = "http://localhost:5173/login";
      }
      Swal.fire({
        title: "Success!",
        text: "You have logged out successfully.",
        icon: "success",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
    console.log("Hello Logout");
  };
};
export const getUserDetail = (id, access_token, navigate) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      console.log("ONGCOOI", access_token);

      let response = await axios.get(`http://localhost:8000/api/user/${id}/`, {
        headers: { Authorization: `Bearer ${access_token}` },
      });
      console.log("OC=====", response.data);
      dispatch({
        type: "FETCH_USER_DETAIL",
        payload: response.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      if (error.status == 404) {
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
export const changePassword = (data) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    let token = localStorage.getItem("ACCESS_TOKEN");
    try {
      const response = await axios.post(
        `http://localhost:8000/api/change-password/`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
     document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
      dispatch({
        type: FETCH_API_END,
      });
      Swal.fire({
        title: "Success!",
        text: "パスワードが変更されました。",
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "確認してください",
        icon: "warning",
        confirmButtonText: "OK",
      });
      // remove backdrop from modal boostrap
      document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const changeUserProfile = (id, form, navigate) => {
  // for (const element of form) {
  //   console.log(element);

  // }
  let token = localStorage.getItem("ACCESS_TOKEN");
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });

    try {
      const response = await axios.patch(
        `http://localhost:8000/api/user/${id}/update/`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      dispatch(getUserDetail(id, token, navigate));
      dispatch({
        type: FETCH_API_END,
      });
      Swal.fire({
        title: "Success!",
        text: "編集しました",
        icon: "success",
        confirmButtonText: "OK",
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "確認してください",
        icon: "warning",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const sendEmail = (credential) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      console.log(credential);
      let response = await axios.post(
        "http://localhost:8000/api/send-email/",
        credential
      );
      Swal.fire({
        title: response.data.message,
        text: "Reset password link has been sent . Please check your email",
        icon: "success",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      console.log(error);

      Swal.fire({
        title: error.response.data.error,
        text: "確認してください",
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const resetPassword = (credential, navigate) => {
  return async (dispatch) => {
    console.log(credential);
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let response = await axios.post(
        "http://localhost:8000/api/reset-password/",
        credential
      );
      Swal.fire({
        title: response.data.message,
        text: "Update Password successfully",
        icon: "success",
        confirmButtonText: "OK",
      });
      navigate("/login");
      dispatch({
        type: FETCH_API_END,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
// Admin API
export const getAllUserHandle = (currentPage) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let token = localStorage.getItem("ACCESS_TOKEN");
      let response = await axios.get(
        `http://localhost:8000/api/user/get-all-user/?page=${currentPage}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response.data);
      dispatch({
        type: "FETCH_ALL_USER",
        payload: response.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (err) {
      console.log(err);

      dispatch({
        type: FETCH_API_ERROR,
        payload: err.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const getAllUserSearchSort = (searchText, sort, currentPage) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let token = localStorage.getItem("ACCESS_TOKEN");
      let response = await axios.get(
        `http://localhost:8000/api/user/search-users/?q=${searchText}&ordering=${sort}&page=${currentPage}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response.data);
      dispatch({
        type: "FETCH_ALL_USER",
        payload: response.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (err) {
      console.log(err);

      dispatch({
        type: FETCH_API_ERROR,
        payload: err.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const sortUserHandle = () => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let token = localStorage.getItem("ACCESS_TOKEN");
      let response = await axios.get(
        `http://localhost:8000/api/user/search-users/?ordering=`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response.data);
      dispatch({
        type: "FETCH_ALL_USER",
        payload: response.data,
      });
      dispatch({
        type: FETCH_API_END,
      });
    } catch (err) {
      console.log(err);

      dispatch({
        type: FETCH_API_ERROR,
        payload: err.message,
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const addUserHandle = (data,currentPage) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let token = localStorage.getItem("ACCESS_TOKEN");
      let response = await axios.post(
        `http://localhost:8000/api/user/create-user`,
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Swal.fire({
        title: "Success!",
        text: "ユーザを追加しました。",
        icon: "success",
        confirmButtonText: "OK",
      });
      await dispatch(getAllUserHandle(currentPage));
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      Swal.fire({
        title: error.response.data.error,
        text: "確認してください",
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const deleteUserHandle = (id,currentPage) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      let token = localStorage.getItem("ACCESS_TOKEN");
      let response = await axios.delete(
        `http://localhost:8000/api/user/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Swal.fire({
        title: "Success!",
        text: "ユーザを削除しました。",
        icon: "success",
        confirmButtonText: "OK",
      });
      await dispatch(getAllUserHandle(currentPage));
      dispatch({
        type: FETCH_API_END,
      });
    } catch (error) {
      Swal.fire({
        title: error.response.data.error,
        text: "確認してください",
        icon: "error",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
  };
};
export const getUserForEdit = (id, access_token) => {
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });
    try {
      console.log("ONGCOOI", access_token);

      let response = await axios.get(`http://localhost:8000/api/user/${id}/`, {
        headers: { Authorization: `Bearer ${access_token}` },
      });
      console.log("OC=====", response.data);
      dispatch({
        type: "FETCH_USER_EDIT",
        payload: response.data,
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
export const updateUser = (id,form,navigate) =>{
  let token = localStorage.getItem("ACCESS_TOKEN");
  return async (dispatch) => {
    dispatch({
      type: FETCH_API_START,
    });

    try {
      const response = await axios.patch(
        `http://localhost:8000/api/user/${id}/update/`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      dispatch(getUserDetail(id, token));
      dispatch({
        type: FETCH_API_END,
      });
      Swal.fire({
        title: "Success!",
        text: "編集しました",
        icon: "success",
        confirmButtonText: "OK",
      });
      navigate("/admin/user")
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "確認してください",
        icon: "warning",
        confirmButtonText: "OK",
      });
      dispatch({
        type: FETCH_API_END,
      });
    }
}
}
