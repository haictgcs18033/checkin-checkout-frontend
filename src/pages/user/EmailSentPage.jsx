import React from "react";
import logo from "../../../public/logo.svg";
import "../user/scss/LoginPage.scss";
import { useFormik } from "formik";
import * as Yup from "yup";
import { sendEmail } from "../../redux/apiUser";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";
function EmailSentPage() {
  let dispatch = useDispatch();
  let loading = useSelector((state) => state.loading);
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  });
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      try {
        dispatch(sendEmail(values));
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
      {loading ? (
        <div className="container-fluid wrapper">
          <ClipLoader size={50} color="#f16a23" />
        </div>
      ) : (
        <div className="container-fluid wrapper">
          <form className="container-email-sent" onSubmit={formik.handleSubmit}>
            <img src={logo} className="logo-img" alt="Not found" />
            <div className="email">
              <input
                type="email"
                className="form-control "
                name="email"
                id="email"
                placeholder="Email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
              />
              {formik.touched.email && formik.errors.email ? (
                <p className="error-validation">{formik.errors.email}</p>
              ) : null}
            </div>

            <button type="submit" className="reset-btn mb-4">
              パスワードリセット
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default EmailSentPage;
