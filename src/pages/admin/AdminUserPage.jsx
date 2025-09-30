import Sidebar from "../../component/Sidebar";
import AdminHeaderComponent from "../../component/AdminHeaderComponent";
import "../admin/scss/AdminUserDetailPage.scss";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addUserHandle,
  deleteUserHandle,
  getAllUserHandle,
  getAllUserSearchSort,
} from "../../redux/apiUser";
import { ClipLoader } from "react-spinners";
import PaginationComponent from "../../component/PaginationComponent";
import Swal from "sweetalert2";
function AdminHomePage() {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let userId = localStorage.getItem("USER_ID");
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
  let [status, setStatus] = useState(1);
  let [department, setDepartment] = useState("IT");
  let [position, setPosition] = useState(false);
  let [userDelete, setUserDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch({
      type: "RESET_USER_DETAIL",
    });
    async function fetchAPI() {
      await dispatch(getAllUserHandle(currentPage));
    }
    fetchAPI();
  }, [dispatch, currentPage]);

  let { loading, error, users } = useSelector((state) => state);

  let addUser = async () => {
    let dataToServer = {
      ...formData,
      is_active: status,
      department: department,
      is_superuser: position,
    };
    if (
      formData.first_name.length === 0 ||
      formData.last_name.length === 0 ||
      formData.email.length === 0 ||
      formData.postal_code.length === 0 ||
      formData.country.length === 0 ||
      formData.city.length === 0 ||
      formData.country.length === 0
    ) {
      Swal.fire({
        title: "エラー",
        text: "ユーザー情報が不足状態でございます。確認してください",
        icon: "error",
        confirmButtonText: "OK",
      });
    } else {
      await dispatch(addUserHandle(dataToServer, currentPage));
    }
  };
  const handleChange = (event) => {
    // Destructure the name and value from the event target
    const { name, value } = event.target;

    // Update the state object using the input's name
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  let handleChangeStatus = (e) => {
    setStatus(e.target.value);
  };
  let handleChangeDepartment = (e) => {
    setDepartment(e.target.value);
  };
  let handleChangePosition = (e) => {
    setPosition(e.target.value);
  };
  let deleteUser = async (id, currentPage) => {
    await dispatch(deleteUserHandle(id, currentPage));
  };
  const paginationHandle = (number) => {
    setCurrentPage(number);
  };
  let handleSearchUser = async (e) => {
    let value = e.target.value;
    if (value.length > 0) {
      await dispatch(getAllUserSearchSort(value, "", currentPage));
    } else {
      dispatch({
        type: "EMPTY_USER",
      });
      await dispatch(getAllUserHandle(currentPage));
    }
  };
  let handleSort = async (item) => {
    await dispatch(getAllUserSearchSort("", item, currentPage));
  };

  return (
    <>
      <div className="admin-container d-flex">
        <Sidebar />
        <div className="content flex-grow-1">
          <AdminHeaderComponent />
          <div className="admin-user-page">
            <div className="user-container">
              <div className="title d-flex justify-content-between align-items-center mb-4">
                <h1>ユーザ</h1>
                <div className="function d-flex  ">
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fa-solid fa-magnifying-glass" name=""></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ユーザーを探す"
                      onChange={handleSearchUser}
                    />
                  </div>
                  <button className="btnFunction" data-bs-toggle="dropdown">
                    ソート <i className="fa-solid fa-angle-down ms-2"></i>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <button
                        className="dropdown-item"
                        onClick={() => handleSort("-date_joined")}
                      >
                        追加日
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item"
                        onClick={() => handleSort("username")}
                      >
                        名前
                      </button>
                    </li>
                  </ul>
                  <button
                    className="btnFunction btnCreate"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                  >
                    作成
                  </button>
                  {/* SORTING */}
                </div>
                {/* MODAL CREATE USER */}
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
                          ユーザを作成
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
                          <div className="container-name d-flex justify-content-between align-items-center">
                            <div className="mb-3">
                              <label
                                htmlFor="first_name"
                                className="col-form-label"
                              >
                                性
                              </label>
                              <input
                                className="form-control"
                                id="first_name"
                                name="first_name"
                                value={formData.first_name}
                                defaultValue={""}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="mb-3">
                              <label
                                htmlFor="first_name"
                                className="col-form-label"
                              >
                                名
                              </label>
                              <input
                                className="form-control"
                                id="last_name"
                                name="last_name"
                                value={formData.last_name}
                                defaultValue={""}
                                onChange={handleChange}
                              />
                            </div>
                          </div>
                          <div className="mb-3">
                            <label htmlFor="email" className="col-form-label">
                              メール
                            </label>
                            <input
                              className="form-control"
                              id="email"
                              name="email"
                              value={formData.email}
                              defaultValue={""}
                              onChange={handleChange}
                            />
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="mb-3">
                              <label htmlFor="status" className="form-label">
                                状態
                              </label>
                              <select
                                className="form-select"
                                id="status"
                                name="status"
                                value={status}
                                onChange={handleChangeStatus}
                              >
                                <option value={1}>現役</option>
                                <option value={0}>退職</option>
                              </select>
                            </div>
                            <div className="mb-3">
                              <label
                                htmlFor="department"
                                className="form-label"
                              >
                                部署
                              </label>
                              <select
                                className="form-select"
                                id="department"
                                name="department"
                                value={department}
                                onChange={handleChangeDepartment}
                              >
                                <option value={"IT"}>IT</option>
                                <option value={"人事部"}>人事部</option>
                              </select>
                            </div>
                            <div className="mb-3">
                              <label htmlFor="position" className="form-label">
                                位置
                              </label>
                              <select
                                className="form-select"
                                id="position"
                                name="position"
                                value={position}
                                onChange={handleChangePosition}
                              >
                                <option value={false}>社員</option>
                                <option value={true}>マネジャ</option>
                              </select>
                            </div>
                          </div>

                          <div className=" d-flex justify-content-between align-items-center"></div>
                          <div className=" d-flex justify-content-between align-items-center">
                            <div className="mb-3 me-2">
                              <label
                                htmlFor="postal_code"
                                className="col-form-label"
                              >
                                郵便
                              </label>
                              <input
                                className="form-control"
                                id="postal_code"
                                name="postal_code"
                                value={formData.postal_code}
                                defaultValue={""}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="mb-3 me-2">
                              <label
                                htmlFor="country"
                                className="col-form-label"
                              >
                                国
                              </label>
                              <input
                                className="form-control"
                                id="country"
                                name="country"
                                value={formData.country}
                                defaultValue={""}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="mb-3">
                              <label htmlFor="city" className="col-form-label">
                                市
                              </label>
                              <input
                                className="form-control"
                                id="city"
                                name="city"
                                value={formData.city}
                                defaultValue={""}
                                onChange={handleChange}
                              />
                            </div>
                          </div>

                          <div className="mb-3">
                            <label htmlFor="address" className="col-form-label">
                              住所
                            </label>
                            <input
                              className="form-control"
                              id="address"
                              name="address"
                              value={formData.address}
                              defaultValue={""}
                              onChange={handleChange}
                            />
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
                          onClick={() => addUser()}
                          data-bs-dismiss="modal"
                        >
                          追加
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* END MODAL CREATE USER */}
              </div>
              {/* User Management Content */}
              {loading ? (
                <div className="container-fluid wrapper">
                  <ClipLoader size={50} color="#f16a23" />
                </div>
              ) : (
                <div className="content-container">
                  <table className="table text-start">
                    <thead>
                      <tr>
                        <th scope="col">ID</th>
                        <th scope="col">名前</th>
                        <th scope="col">メール</th>
                        <th scope="col">部門</th>
                        <th scope="col">位置</th>
                        <th scope="col">状態</th>
                        <th scope="col"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.results?.map((user, index) => {
                        return (
                          <tr key={index}>
                            <td>{user.id}</td>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.profile?.department}</td>
                            <td>{user.is_superuser ? "マネジャ" : "社員"}</td>
                            <td>
                              <p
                                className={
                                  user.is_active === true
                                    ? "status status-working"
                                    : "status status-retirement"
                                }
                              >
                                {user.is_active === true ? "現役" : "退職"}
                              </p>
                            </td>
                            <td>
                              <Link to={`/admin/user/${user.id}`}>編集</Link>
                              <button
                                data-bs-toggle="modal"
                                data-bs-target="#modalDelete"
                                onClick={() => setUserDelete(user.id)}
                              >
                                削除
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div
                    className="modal fade"
                    id="modalDelete"
                    tabIndex={-1}
                    aria-labelledby="exampleModalLabel"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog">
                      <div className="modal-content">
                        <div className="modal-header">
                          <h1
                            className="modal-title fs-5"
                            id="exampleModalLabel"
                          >
                            ユーザ削除
                          </h1>
                          <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                          />
                        </div>
                        <div className="modal-body">
                          <p>このユーザーを削除しますか？</p>
                        </div>
                        <div className="modal-footer">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            data-bs-dismiss="modal"
                          >
                            Close
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary"
                            data-bs-dismiss="modal"
                            onClick={() => deleteUser(userDelete,currentPage)}
                          >
                            Ok
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div></div>
                    <PaginationComponent
                      records={users}
                      paginationHandle={paginationHandle}
                      currentPage={currentPage}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminHomePage;
