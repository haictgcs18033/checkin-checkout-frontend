import { React, useEffect, useState } from "react";
import Sidebar from "../../component/Sidebar";
import AdminHeaderComponent from "../../component/AdminHeaderComponent";
import { Link, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import Homepage from "../user/Homepage";
import { getUserDetail } from "../../redux/apiUser";
import { checkinAction, getCurrentDay, getSelectedDay, testApi } from "../../redux/api";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";
import TableComponent from "../../component/TableComponent";
import PaginationComponent from "../../component/PaginationComponent";
import AdminTableComponent from "../../component/AdminTableComponent";
function AdminHomePage() {
  const [selectedDate, setSelectedDate] = useState(null);
   const [currentPage, setCurrentPage] = useState(1);
  
 
  let userId = localStorage.getItem("USER_ID");
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let { records, loading, error, currentDay, user_info } = useSelector((state) => state);
  useEffect(() => {
    async function fetchAPI() {
      let access_token = localStorage.getItem("ACCESS_TOKEN");
      if (access_token === null) {
        navigate("/login");
      } else {
        await dispatch(getUserDetail(userId, access_token));
        await dispatch(getCurrentDay());
        await dispatch(testApi(currentPage,"date_day"));
      }
    }
    fetchAPI();
  }, [dispatch, navigate, userId, currentPage]);
   useEffect(() => {
       function pickDay() {
         const datePick = new Date(selectedDate);
         const yyyy = datePick.getFullYear();
         const mm = String(datePick.getMonth() + 1).padStart(2, "0");
         const dd = String(datePick.getDate()).padStart(2, "0");
         const formattedYear = `${yyyy}-${mm}-${dd}`;
         console.log("SElect Day", formattedYear);
         let selectDay = {
           date: formattedYear,
         };
         dispatch(getSelectedDay(selectDay));
       }
       pickDay();
     }, [selectedDate]);
   const paginationHandle = (number) => {
    setCurrentPage(number);
  };
  // Handle pick day
  const date = new Date();
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0"); 
  const dd = String(date.getDate()).padStart(2, "0");
  const formattedYear = `${yyyy}-${mm}-${dd}`;
  const weekday = date.toLocaleDateString("ja-JP", { weekday: "short" });

  const hh = String(date.getHours()).padStart(2, "0");
  const mi = String(date.getMinutes()).padStart(2, "0");

  const formattedTime = `${hh}:${mi}`;
  
   const handleCheckin = async () => {
      console.log("Hello");
      await dispatch(
        checkinAction(formattedYear, weekday, formattedTime, user_info.username)
      );
      await dispatch(getCurrentDay());
      await dispatch(testApi(currentPage,"date_day"));
    };
  return (
    <div className="admin-container d-flex">
      <Sidebar />
      {loading ? (
        <div className="container-fluid wrapper">
          <ClipLoader size={50} color="#f16a23" />
        </div>
      ) : (
        <div className="content flex-grow-1">
          <AdminHeaderComponent />
          <div className="homepage-container">
            <div className="title-container d-flex justify-content-between align-items-center">
              <div className="title-section">
                <h1>履歴</h1>
              </div>
              <div className="function-secion">
                <button
                  className={`${
                    currentDay && currentDay.checkin_person.length > 0
                      ? "checkin checkin-success"
                      : "checkin"
                  }`}
                  disabled={
                    currentDay && currentDay.checkin_person.length > 0
                      ? true
                      : false
                  }
                  onClick={() => handleCheckin()}
                >
                  {currentDay && currentDay.checkin_person.length > 0 ? (
                    <span>
                      <i className="fa-solid fa-check me-2" />
                      チェクイン
                    </span>
                  ) : (
                    <span>チェクイン</span>
                  )}
                </button>
                {currentDay && currentDay.checkout_person?.length > 0 ? (
                  <button
                    className="checkin checkin-success"
                    disabled={
                      currentDay && currentDay.checkout_person?.length > 0
                        ? true
                        : false
                    }
                  >
                    <span>
                      <i className="fa-solid fa-check me-2" />
                      チェクアウト
                    </span>
                  </button>
                ) : (
                  <Link to="/photo-upload" className="checkout">
                    チェクアウト
                  </Link>
                )}

                <DatePicker
                  selected={selectedDate}
                  onChange={(date) => setSelectedDate(date)}
                  dateFormat="yyyy年MM月dd日"
                  placeholderText="日付を選ぶ"
                  className="form-control text-center"
                />
              </div>
            </div>
            <div className="content-container">
             <AdminTableComponent />
              {/* {Array.from({ length: records.total_pages }, (_, index) => (
            <p key={index}>{index + 1}</p>
          ))} */}
              <div className="d-flex justify-content-center align-items-center">

                <PaginationComponent
                  records={records}
                  paginationHandle={paginationHandle}
                  currentPage={currentPage}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminHomePage;
