import React, { useEffect } from "react";
import { useSelector } from "react-redux";

function TableComponent() {
  const records = useSelector((state) => state.records);
  const handleChangeJPTime = (date) => {
    const [year, month, day] = date.split("-");

    const formatted = `${year}年${month}月${day}日`;
    return formatted
  };
  console.log("Oc cho oi",records);
  
  return (
    <>
      <table className="table text-center">
        <thead>
          <tr>
            <th scope="col">日付</th>
            <th scope="col">曜日</th>
            <th scope="col">最初入室</th>
            <th scope="col">名前</th>
            <th scope="col">最終退室</th>
            <th scope="col">名前</th>
            <th scope="col">窓施錠</th>
            <th scope="col">ブラインド</th>
            <th scope="col">ドア施錠</th>
            <th scope="col">エアコンオフ</th>
            <th scope="col">照明オフ</th>
            <th scope="col">火の元</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {records && records.results?.length > 0 ? (
            records.results.map((item, index) => {
              return (
                <tr key={index}>
                  <th scope="row">{handleChangeJPTime(item.date_day)}</th>
                  <td>{item.day_of_week}</td>
                  <td>{item.checkin_time}</td>
                  <td>{item.checkin_person}</td>
                  <td>{item.checkout_time ?  item.checkout_time : "-"}</td>
                  <td>{item.checkout_person ? item.checkout_person : "-"}</td>
                  <td>
                    {item.has_window ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    {item.blinder ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    {item.door ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    {item.air_con ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    {item.light ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    {item.fire ? (
                      <i className="fa-solid fa-check"></i>
                    ) : (
                      <p className="mb-0">-</p>
                    )}
                  </td>
                  <td>
                    <a
                      href={`/record-detail/${item.id}`}
                      className="view-button"
                    >
                      詳細
                    </a>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={14} style={{ textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

export default TableComponent;
