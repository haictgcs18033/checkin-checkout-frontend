import {useState} from "react";
import logo from "../../public/logo.svg";
import "../component/scss/Sidebar.scss";
import { NavLink } from "react-router-dom";
function Sidebar() {
//   let [activeItem, setActiveItem] = useState("user");
//   let handleClick = (item) => {
//     setActiveItem(item)
//   };

  return (
    <div className="sidebar-container">
      <p className="text-center">
        <img src={logo} alt="Not Found" />
      </p>
      <div className="selection-container d-flex justify-content-center align-items-center">
        <ul>
          <li>
            <NavLink to="/admin/homepage" className={({isActive})=>(isActive? "active":"")} >ホームページ</NavLink>
          </li>
          <li>
            <NavLink to="/admin/user" className={({ isActive }) => (isActive ? "active" : "")} >
              ユーザ
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin/report" className={({isActive})=>(isActive? "active":"")} >レポート</NavLink>
          </li>
          <li>
            <NavLink to="/admin/account" className={({isActive})=>(isActive? "active":"")} >アカウント</NavLink>
          </li>
          
        </ul>
      </div>
    </div>
  );
}

export default Sidebar;
