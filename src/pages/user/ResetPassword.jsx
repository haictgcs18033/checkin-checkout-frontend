import { useNavigate, useParams } from "react-router-dom";
import logo from "../../../public/logo.svg";
import "../user/scss/LoginPage.scss";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { resetPassword } from "../../redux/apiUser";
function ResetPassword() {
    const {uid,token} = useParams()
    let dispatch = useDispatch()
    let navigate = useNavigate()
  const validationSchema = Yup.object({
    password: Yup.string()
      .min(8, "パスワードは最低8文字必要です")
      .required("パスワードが必要"),
    password_confirm: Yup.string()
      .min(8, "パスワードは最低8文字必要です")
      .oneOf([Yup.ref("password"), null], "パスワードは一致する必要がある") // ✅ check match
      .required("パスワードが必要"),
  });
  const formik = useFormik({
    initialValues: {
      password: "",
      password_confirm:""
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      try {
        // navigate("/")
        dispatch(resetPassword({uid:uid,token:token,new_password:values.password},navigate))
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
      <div className="container-fluid wrapper">
        <form className="container-reset-password" onSubmit={formik.handleSubmit}>
          <img src={logo} className="logo-img" alt="Not found" />
          <div className="new-password">
            <input
              type="password"
              className="form-control mb-3"
              name="password"
              id="password"
              placeholder="新しいパスワード"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.touched.password && formik.errors.password ? (
              <p className="error-validation">{formik.errors.password}</p>
            ) : null}
          </div>
          <div className="regen-new-password">
            <input
              type="password"
              className="form-control mb-3"
              name="password_confirm"
              id="password_confirm"
              placeholder="再入力"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password_confirm}
            />
            {formik.touched.password_confirm && formik.errors.password_confirm ? (
              <p className="error-validation">{formik.errors.password_confirm}</p>
            ) : null}
          </div>
          <button type="submit" className="reset-btn mb-4">
            Reset Password
          </button>
        </form>
      </div>
    </>
  );
}

export default ResetPassword;
