import { useEffect, useState } from "react";
import Sidebar from "../../component/Sidebar";
import AdminHeaderComponent from "../../component/AdminHeaderComponent";
import { Link } from "react-router-dom";
import "../admin/scss/AdminReportPage.scss";
import DatePicker from "react-datepicker";
import TableComponent from "../../component/TableComponent";
import PaginationComponent from "../../component/PaginationComponent";
import { useDispatch, useSelector } from "react-redux";
import { exportDataHandle, getSelectedDay, testApi } from "../../redux/api";
import AdminTableComponent from "../../component/AdminTableComponent";
function AdminReportPage() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortDay,setSortDay] = useState("date_day")
  let dispatch = useDispatch();
  let { records, loading, error, currentDay, user_info } = useSelector(
    (state) => state
  );
  useEffect(() => {
    async function fetchApi() {
      await dispatch(testApi(currentPage,sortDay));
    }
    fetchApi();
  }, [dispatch, currentPage,sortDay]);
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
  const exportData = async () => {
    dispatch(exportDataHandle());
  };
  let handleSort = async(sort) =>{
    setSortDay(sort)
    // await dispatch(testApi(currentPage,sort))
  }
  return (
    <div className="admin-container d-flex">
      <Sidebar />
      <div className="content flex-grow-1">
        <AdminHeaderComponent />
        <div className="admin-report-container">
          <div className="user-container">
            <div className="title d-flex justify-content-between align-items-center mb-4">
              <h1>レポート</h1>
              <div className="function d-flex  ">
                <div className="date-picker">
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    dateFormat="yyyy年MM月dd日"
                    placeholderText="日付を選ぶ"
                    className="form-control text-center"
                  />
                </div>

                <button data-bs-toggle="dropdown" className="sort-btn ms-3">
                  ソート <i className="fa-solid fa-angle-down ms-2"></i>
                </button>

                {/* SORTING */}
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <button className="dropdown-item" onClick={() =>{handleSort("date_day")}}>
                     古い日付
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() =>{handleSort("-date_day")}}>
                       新しい日付
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="content-container">
              <AdminTableComponent />
            </div>
            <div className="content-export-pagi d-flex justify-content-between align-items-center ">
              <button className="export-btn" onClick={() => exportData()}>
                エクスポート
              </button>
              <PaginationComponent
                records={records}
                paginationHandle={paginationHandle}
                currentPage={currentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReportPage;
