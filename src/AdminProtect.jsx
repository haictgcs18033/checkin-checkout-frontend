import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { getUserDetail } from "./redux/apiUser";

function AdminProtect() {
  let dispatch = useDispatch();
  let userId = localStorage.getItem("USER_ID");
  let navigate = useNavigate();
  useEffect(() => {
    async function fetchAPI() {
      let access_token = localStorage.getItem("ACCESS_TOKEN");
      if (access_token === null) {
        navigate("/login");
      } else {
        await dispatch(getUserDetail(userId, access_token));
      }
    }
    fetchAPI();
  }, [dispatch, navigate, userId]);
  let user_role = localStorage.getItem("USER_ROLE")
  
  if (user_role === "false") {
    return <Navigate to="/not_authorized" replace />; //replace = không lưu lại trang hiện tại trong lịch sử trình duyệt
  }
//   Khi bạn có route lồng nhau, component của route cha có thể chứa <Outlet />.
//React Router sẽ chèn component của route con vào vị trí <Outlet />.
  return <Outlet />;
}

export default AdminProtect;
