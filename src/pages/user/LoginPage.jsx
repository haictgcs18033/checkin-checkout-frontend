import "../../../src/custom.scss";
import logo from "../../../public/logo.svg";
import "../user/scss/LoginPage.scss";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../redux/apiUser";
function LoginPage() {
  
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("メールが間違っている")
      .required("メールが必要である"),
    password: Yup.string()
      .min(8, "パスワードは8文字以上で入力してください")
      .required("パスワードが必要である"),
  });
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit:  (values) => {
      try {
       dispatch(login(values ,navigate))
        // navigate("/")
      } catch (error) {
        console.error(
          "Login failed!",
          error.response ? error.response.data : error.message
        );
      }
    },
  });
  return (
    <>
      <div className="container-fluid wrapper">
        <form className="container-login" onSubmit={formik.handleSubmit}>
          <img src={logo} className="logo-img" alt="Not found" />
          <div className="email mb-3">
            <input
              type="email"
              className="form-control "
              name="email"
              id="email"
              placeholder="メール"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
            {/* Display validation errors */}
            {formik.touched.email && formik.errors.email ? (
              <p className="error-validation">{formik.errors.email}</p>
            ) : null}
          </div>
          <div className="password mb-3">
            <input
              type="password"
              className="form-control "
              name="password"
              id="password"
              placeholder="パスワード"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
            {formik.touched.password && formik.errors.password ? (
              <p className="error-validation">{formik.errors.password}</p>
            ) : null}
          </div>
          <button type="submit" className="login-btn mb-4">
            Login
          </button>
          <p className="text-end ">
            <a href="/email-sent" className="text-right">
              パスワードをリセットする
            </a>
          </p>
        </form>
      </div>
    </>
  );
}

export default LoginPage;
