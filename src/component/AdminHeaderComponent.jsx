import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { changePassword, logout } from "../redux/apiUser";
import * as Yup from "yup"
import { useFormik } from "formik";

function AdminHeaderComponent() {
   let dispatch = useDispatch();
  let navigate = useNavigate();
  const handleLogout =  () => {
     dispatch(logout(navigate));
  };
  const  user_info  = useSelector((state) => state.user_info);
  const validationSchema = Yup.object({
      currentPassword: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      password_confirm: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .oneOf([Yup.ref("password"), null], "Passwords must match") // ✅ check match
        .required("Password is required"),
    });
    const formik = useFormik({
      initialValues: {
        currentPassword:"",
        password: "",
        password_confirm: "",
      },
      validationSchema: validationSchema,
      onSubmit: (values) => {
        try {
          console.log(values);
          navigate("/admin/homepage")
          dispatch(changePassword({current_password : values.currentPassword,new_password:values.password}))
        } catch (error) {
          console.error(
            "Error",
            error.response ? error.response.data : error.message
          );
        }
      },
    });
  return (
    <>
      <div
        className="admin-header-container mb-4 d-flex justify-content-between align-items-center"
        style={{
          borderBottom: "1px solid rgb(0, 0, 0,0.22)",
          padding: "30px 20px",
        }}
      >
        <div></div>
        <div className="dropdown-content">
          <img
            src={`http://localhost:8000/${user_info.profile?.image_profile}`}
            alt="Not Found"
            style={{
              width: "50px",
              height: "50px",
              objectFit: "cover",
              borderRadius: "50%",
              marginRight:"10px"
            }}
          />
          <a
            className=" dropdown-toggle"
            href="/"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            ようこそ、{user_info.username} さん
            <i className="fa-solid fa-angle-down"></i>
          </a>
          <ul className="dropdown-menu dropdown-menu-end">
             <li>
              <a
                href=""
                className="dropdown-item"
                data-bs-toggle="modal"
                data-bs-target="#modalChangePasswordAdmin"
              >
                パスワード変更
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="/login" onClick={() =>handleLogout()}>
                Logout
              </a>
            </li>
          </ul>
        </div>
         <div
          className="modal fade"
          id="modalChangePasswordAdmin"
          tabIndex={-1}
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="exampleModalLabel">
                  パスワード変更
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <form>
                   <div className="mb-3">
                    <label htmlFor="recipient-name" className="col-form-label">
                      現在のパスワード
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="recipient-name"
                      name="currentPassword"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.currentPassword}
                    />
                    {formik.touched.currentPassword &&
                    formik.errors.currentPassword ? (
                      <p className="error-validation">
                        {formik.errors.currentPassword}
                      </p>
                    ) : null}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="recipient-name" className="col-form-label">
                      新しいパスワード
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="recipient-name"
                      name="password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                    />
                    {formik.touched.password && formik.errors.password ? (
                      <p className="error-validation">
                        {formik.errors.password}
                      </p>
                    ) : null}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="recipient-name" className="col-form-label">
                      確認
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="recipient-name"
                      name="password_confirm"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password_confirm}
                    />
                    {formik.touched.password_confirm &&
                    formik.errors.password_confirm ? (
                      <p className="error-validation">
                        {formik.errors.password_confirm}
                      </p>
                    ) : null}
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  閉じる
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={formik.handleSubmit}
                >
                  編集
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminHeaderComponent;
