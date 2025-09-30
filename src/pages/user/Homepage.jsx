import UserHeaderComponent from "../../component/UserHeaderComponent";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../user/scss/HomePage.scss";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  checkinAction,
  getCurrentDay,
  getSelectedDay,
  testApi,
} from "../../redux/api";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { getUserDetail } from "../../redux/apiUser";
import PaginationComponent from "../../component/PaginationComponent";
import TableComponent from "../../component/TableComponent";
import { ClipLoader } from "react-spinners";

function Homepage() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { records, loading, error, currentDay, user_info } = useSelector(
    (state) => state
  );
  let userId = localStorage.getItem("USER_ID");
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
  // Handle pick day
  const date = new Date();
  // Format to (date,month,year) YYYY-MM-DD
  const yyyy = date.getFullYear();
  // padStart(textLength,padString) => 2.padStart(2,0) will be 02
  const mm = String(date.getMonth() + 1).padStart(2, "0"); // Month is 0-based
  const dd = String(date.getDate()).padStart(2, "0");
  const formattedYear = `${yyyy}-${mm}-${dd}`;
  // Format to weekday (Japanese)
  // The weekday option controls how the day of the week is displayed:
  // "long" → full name (月曜日, 火曜日, …)
  // "short" → short form (月, 火, …)
  // "narrow" → 1 character form (月, 火, …)
  const weekday = date.toLocaleDateString("ja-JP", { weekday: "short" });
  // Format to time (HH:mm:ss)
  const hh = String(date.getHours()).padStart(2, "0");
  const mi = String(date.getMinutes()).padStart(2, "0");
  // const ss = String(date.getSeconds()).padStart(2, "0");
  const formattedTime = `${hh}:${mi}`;
  // console.log("Checkingg", { formattedYear, weekday, formattedTime });
  useEffect(() => {
    function pickDay() {
      const datePick = new Date(selectedDate);
      const yyyy = date.getFullYear();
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
  console.log(records);

  // if (error) return <p>{error}</p>;
  const paginationHandle = (number) => {
    setCurrentPage(number);
  };

  const today = new Date();
  console.log("Checkingggggg", today, currentDay);
  const handleCheckin = async () => {
    console.log("Hello");
    await dispatch(
      checkinAction(formattedYear, weekday, formattedTime, user_info.username)
    );
    await dispatch(getCurrentDay());
    await dispatch(testApi(currentPage,"date_day"));
  };

  return (
    <>
      {loading ? (
        <div className="container-fluid wrapper">
          <ClipLoader size={50} color="#f16a23" />
        </div>
      ) : (
        <>
          {userId ? <UserHeaderComponent /> : ""}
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
              <TableComponent />
              {/* {Array.from({ length: records.total_pages }, (_, index) => (
            <p key={index}>{index + 1}</p>
          ))} */}
              <div className="d-flex justify-content-center align-items-center">
                {records && records.results?.length > 0 ? (
                  <PaginationComponent
                    records={records}
                    paginationHandle={paginationHandle}
                    currentPage={currentPage}
                  />
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Homepage;
