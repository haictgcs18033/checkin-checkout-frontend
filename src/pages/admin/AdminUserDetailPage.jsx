import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Sidebar from "../../component/Sidebar";
import AdminHeaderComponent from "../../component/AdminHeaderComponent";
import "../admin/scss/AdminUserPage.scss";
import { getUserDetail, getUserForEdit, updateUser } from "../../redux/apiUser";
import { useDispatch, useSelector } from "react-redux";
function AdminUserDetailPage() {
  const { userId } = useParams();
  let dispatch = useDispatch();
  let navigate = useNavigate();
  useEffect(() => {
    async function fetchAPI() {
      let access_token = localStorage.getItem("ACCESS_TOKEN");
      if (access_token === null) {
        navigate("/login");
      } else {
        await dispatch(getUserForEdit(userId, access_token));
      }
    }
    fetchAPI();
  }, [dispatch, navigate, userId]);

  let record = [
    {
      date: "2025年09月01日",
      dayOfWeek: "月",
      checkinTime: "10:00",
      checkinPerson: "田中",
      checkoutTime: "18:00",
      checkoutPerson: "阿部",
      checkoutItem: [
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
      ],
    },
    {
      date: "2025年09月01日",
      dayOfWeek: "月",
      checkinTime: "10:00",
      checkinPerson: "田中",
      checkoutTime: "18:00",
      checkoutPerson: "阿部",
      checkoutItem: [
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
      ],
    },
    {
      date: "2025年09月01日",
      dayOfWeek: "月",
      checkinTime: "10:00",
      checkinPerson: "田中",
      checkoutTime: "18:00",
      checkoutPerson: "阿部",
      checkoutItem: [
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
      ],
    },
    {
      date: "2025年09月01日",
      dayOfWeek: "月",
      checkinTime: "10:00",
      checkinPerson: "田中",
      checkoutTime: "18:00",
      checkoutPerson: "阿部",
      checkoutItem: [
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
        "https://picsum.photos/300/300",
      ],
    },
  ];
  let  user_edit = useSelector((state) => state.user_edit);
  let [formData, setFormData] = useState({
      first_name: "",
      last_name: "",
      email: "",
      is_superuser: false,
      image_profile: "profile_pictures/user.png",
      postal_code: "",
      address: "",
      country: "",
      city: "",
    });
  let handleChange = (e) => {
    let { name, value } = e.target;
    dispatch({
      type:"HANDLE_EDIT_USER",
      name : name,
      value : value
    })
    console.log(user_edit)
    
  };
  let handleChangeProfile = (e) => {
    let { name, value } = e.target;
    dispatch({
      type:"HANDLE_EDIT_USER_PROFILE",
      nameProfile : name,
      valueProfile : value
    })
  }
  console.log("OCHOOOOOOO",user_edit)
  let handleChangeUser = (e) =>{
    e.preventDefault()
    let active = true
    if(user_edit.is_active === "0"){
       active = false
    }
    let formData = new FormData()
    formData.append("first_name",user_edit.first_name)
    formData.append("last_name",user_edit.last_name)
    formData.append("email",user_edit.email)
    formData.append("postal_code",user_edit.profile?.postal_code)
    formData.append("country",user_edit.profile?.country)
    formData.append("department",user_edit.profile?.department)
    formData.append("city",user_edit.profile?.city)
    formData.append("address",user_edit.profile?.address)
    formData.append("is_superuser",user_edit.is_superuser)
     formData.append("is_active",user_edit.is_active)
    dispatch(updateUser(user_edit.id,formData,navigate))
    for (const element of formData) {
      console.log(element);
      
    }
  }
  if(user_edit){
 return (
    <div className="admin-container d-flex">
      <Sidebar />
      <div className="content flex-grow-1">
        <AdminHeaderComponent />
        <div className="user-detail-container">
          <h1>ユーザー情報</h1>
          <form className="user-detail-info d-flex justify-content-between align-items-center" onSubmit={handleChangeUser}>
            <div className="avatar">
              <img
                src={`http://localhost:8000/${user_edit.profile?.image_profile}`}
                alt="Not Found"
              />
            </div>
            <div className="user-info ">
              <div className="name d-flex justify-content-around align-items-center">
                <div className="first-name flex-grow-1 me-5">
                  <label>性</label>
                  <input
                    type="text"
                    className="form-control"
                    name="first_name"
                    value={user_edit.first_name}
                    onChange={handleChange}
                  />
                </div>
                <div className="last-name flex-grow-1">
                  <label>名</label>
                  <input
                    type="text"
                    className="form-control"
                    name="last_name"
                    value={user_edit.last_name}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="mail-phone d-flex justify-content-around align-items-center">
                <div className="mail flex-grow-1 ">
                  <label htmlFor="">メール</label>
                  <input
                    type="text"
                    className="form-control"
                    name="email"
                    value={user_edit.email}

                  />
                </div>
              </div>
              <div className="country-city d-flex justify-content-around align-items-center">
                <div className="postal flex-grow-1 me-5">
                  <label htmlFor="">郵便</label>
                  <input
                    type="text"
                    className="form-control"
                    name="postal_code"
                    value={user_edit.profile?.postal_code}
                    onChange={handleChangeProfile}
                  />
                </div>
                <div className="country flex-grow-1 me-5">
                  <label htmlFor="">国</label>
                  <input
                    type="text"
                    className="form-control"
                    name="country"
                    value={user_edit.profile?.country}
                    onChange={handleChangeProfile}
                  />
                </div>
                <div className="city flex-grow-1">
                  <label htmlFor="">市</label>
                  <input
                    type="text"
                    className="form-control"
                    name="city"
                    value={user_edit.profile?.city}
                    onChange={handleChangeProfile}
                  />
                </div>
              </div>
              <div className="address">
                <label htmlFor="">住所</label>
                <input
                  type="text"
                  className="form-control"
                  name="address"
                  value={user_edit.profile?.address}
                  onChange={handleChangeProfile}
                />
              </div>
              <div className="department-position d-flex">
                <div className="department flex-grow-1 me-5">
                  <label htmlFor="department" className="form-label">
                    部署
                  </label>
                  <select
                    className="form-select"
                    id="department"
                    name="department"
                    // value={department}
                    // onChange={handleChangeDepartment}
                    value={user_edit.profile?.department === "IT" ? "IT" : "人事部"}
                    onChange={handleChangeProfile}
                  >
                    <option value={"IT"}>IT</option>
                    <option value={"人事部"}>人事部</option>
                  </select>
                </div>
                <div className="position flex-grow-1 me-5">
                  <label htmlFor="status" className="form-label">
                    位置
                  </label>
                  <select
                    className="form-select"
                    id="position"
                    name="is_superuser"
                     value={user_edit.is_superuser  }
                      onChange={handleChange}
                  >
                    <option value={false}>社員</option>
                    <option value={true}>マネジャ</option>
                  </select>
                </div>
                <div className="status flex-grow-1">
                  <label htmlFor="status" className="form-label">
                    状態
                  </label>
                  <select
                    className="form-select"
                    id="status"
                    name="is_active"
                    value={user_edit.is_active  }
                    onChange={handleChange}
                  >
                    <option value={true}>現役</option>
                    <option value={false}>退職</option>
                  </select>
                </div>
              </div>
              <div className="navigation-group d-flex align-items-center">
                <div className="flex-grow-1"></div>
                <Link to="/admin/user" className="me-3">
                  戻る
                </Link>
                <button type="submit" >保存</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
  }
 
}

export default AdminUserDetailPage;
