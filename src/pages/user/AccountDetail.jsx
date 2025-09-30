import { useDispatch, useSelector } from "react-redux";
import UserHeaderComponent from "../../component/UserHeaderComponent";
import "../user/scss/AccountDetail.scss";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { changeUserProfile, getUserDetail } from "../../redux/apiUser";
import { useFormik } from "formik";
import * as Yup from "yup";

function AccountDetail() {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let [fileImage,setFileImage] = useState("")
  useEffect(() => {
    async function fetchAPI() {
      let userId = localStorage.getItem("USER_ID");
      let access_token = localStorage.getItem("ACCESS_TOKEN");
      dispatch(getUserDetail(userId, access_token, navigate));
    }
    fetchAPI();
  }, [dispatch]);
  const { loading, error, user_info } = useSelector((state) => state);

  const validationSchema = Yup.object({
    first_name: Yup.string().required("性が必要"),
    last_name: Yup.string().required("名が必要"),
    country: Yup.string().required("国が必要"),
    postal_code: Yup.string().required("郵便番号が必要"),
    city: Yup.string().required("市が必要"),
    address: Yup.string().required("住所が必要"),
  });
  const formik = useFormik({
    enableReinitialize: true, // <-- important!
    initialValues: {
      first_name: user_info.first_name,
      last_name: user_info.last_name,
      country: user_info.profile?.country,
      postal_code: user_info.profile?.postal_code,
      city: user_info.profile?.city,
      address: user_info.profile?.address,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values,fileImage);
      let form = new FormData()
      form.append("image_profile",fileImage)
      form.append("first_name",values.first_name)
      form.append("last_name",values.last_name)
      form.append("country",values.country)
      form.append("postal_code",values.postal_code)
      form.append("city",values.city)
      form.append("address",values.address)
      dispatch(changeUserProfile(user_info.id,form,navigate))
    },
  });
  if (loading) return <p>Loading</p>;
  if (error) return <p>Error</p>;
  console.log("CHeckingg", user_info);

  let handleChangeImage = (e) =>{
    setFileImage(e.target.files[0])
  }
  return (
    <>
      <UserHeaderComponent />
      {user_info ? (
        <div className="account-detail-container pb-5">
          <h1>アカウント</h1>
          <div className="avatar-container d-flex justify-content-between align-items-center ">
            <div className="avatar d-flex align-items-center">
              <img
                src={`http://localhost:8000/${user_info.profile?.image_profile}`}
                alt="Not found"
              />
              <div className="avatar-info">
                <p>{`${user_info.first_name} ${user_info.last_name}`}</p>
                <p>{`${user_info.is_superuser ? "マネジャ" : "社員"} | ${
                  user_info.profile?.city
                }`}</p>
              </div>
            </div>
            <div
              className="function"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
            >
              <button className="btn-edit">編集</button>
            </div>
          </div>
          <div className="personal-info d-flex justify-content-between align-items-center">
            <div className="personal-info-detail">
              <h2>個人情報</h2>
              <div className="item-wrapper">
                <div className="name-email">
                  <p>性</p>
                  <p>{`${user_info.first_name}`}</p>
                  <p>メール</p>
                  <p> {`${user_info.email}`}</p>
                </div>
                <div className="name-department">
                  <p>名</p>
                  <p>{`${user_info.last_name}`}</p>
                  <p>部署</p>
                  <p>{`${user_info.profile?.department}`} </p>
                </div>
              </div>
            </div>
            <div className="function">
              <button
                className="btn-edit"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
              >
                編集
              </button>
            </div>
          </div>
          <div className="address d-flex justify-content-between align-items-center ">
            <div className="address-detail">
              <h2>住所</h2>
              <div className="item-wrapper">
                <div className="nation-postal">
                  <p>国</p>
                  <p>{`${user_info.profile?.country}`}</p>
                  <p>郵便</p>
                  <p> {`${user_info.profile?.postal_code}`}</p>
                </div>
                <div className="city-address">
                  <p>市</p>
                  <p>{`${user_info.profile?.city}`}</p>
                  <p>住所</p>
                  <p>{`${user_info.profile?.address}`}</p>
                </div>
              </div>
            </div>
            <div className="function">
              <button
                className="btn-edit"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
              >
                編集
              </button>
            </div>
          </div>
          <div
            className="modal fade"
            id="exampleModal"
            tabIndex={-1}
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5" id="exampleModalLabel">
                    アカウント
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
                      <label
                        htmlFor="recipient-name"
                        className="col-form-label"
                      >
                        画像
                      </label>
                      <input
                        type="file"
                        className="form-control"
                        id="recipient-name"
                        onChange={handleChangeImage}
                      />
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="mb-3">
                        <label
                          htmlFor="recipient-name"
                          className="col-form-label"
                        >
                          性
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="recipient-name"
                          name = "first_name"
                          onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.first_name}
                        />
                        {formik.touched.first_name &&
                        formik.errors.first_name ? (
                          <p className="error-validation">
                            {formik.errors.first_name}
                          </p>
                        ) : null}
                      </div>
                      <div className="mb-3">
                        <label
                          htmlFor="recipient-name"
                          className="col-form-label"
                        >
                          名
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="recipient-name"
                          name="last_name"
                           onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.last_name}
                        />
                        {formik.touched.last_name &&
                        formik.errors.last_name ? (
                          <p className="error-validation">
                            {formik.errors.last_name}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <div className="d-flex d-flex justify-content-between align-items-center">
                      <div className="mb-3 me-3">
                        <label
                          htmlFor="recipient-name"
                          className="col-form-label"
                        >
                          国
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="recipient-name"
                          name="country"
                           onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.country}
                        />
                        {formik.touched.country &&
                        formik.errors.country ? (
                          <p className="error-validation">
                            {formik.errors.country}
                          </p>
                        ) : null}
                      </div>
                      <div className="mb-3 me-3">
                        <label
                          htmlFor="recipient-name"
                          className="col-form-label"
                        >
                          郵便番号
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="recipient-name"
                          name="postal_code"
                           onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.postal_code}
                        />
                        {formik.touched.postal_code &&
                        formik.errors.postal_code ? (
                          <p className="error-validation">
                            {formik.errors.postal_code}
                          </p>
                        ) : null}
                      </div>
                      <div className="mb-3">
                        <label
                          htmlFor="recipient-name"
                          className="col-form-label"
                        >
                          市
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="recipient-name"
                          name = "city"
                           onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.city}
                        />
                        {formik.touched.city &&
                        formik.errors.city ? (
                          <p className="error-validation">
                            {formik.errors.city}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label
                        htmlFor="recipient-name"
                        className="col-form-label"
                      >
                        住所
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name = "address"
                        id="recipient-name"
                         onChange={formik.handleChange}
                          onBlur={formik.handleBlur}
                          value={formik.values.address}
                      />
                      {formik.touched.address &&
                        formik.errors.address ? (
                          <p className="error-validation">
                            {formik.errors.address}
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
                     data-bs-dismiss="modal"
                    onClick={formik.handleSubmit}
                  >
                    編集
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      ) : (
        <p>Not found</p>
      )}
    </>
  );
}

export default AccountDetail;
