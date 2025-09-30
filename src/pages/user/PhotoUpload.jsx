import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../user/scss/PhotoUpload.scss";
import { useDispatch, useSelector } from "react-redux";
import { checkoutHandle, getCurrentDay } from "../../redux/api";
function PhotoUpload() {
 

  // Checkbox
  const [window, setWindow] = useState(false);
  const [blinder, setBlinder] = useState(false);
  const [door, setDoor] = useState(false);
  const [aircon, setAircon] = useState(false);
  const [light, setLight] = useState(false);
  const [fire, setFire] = useState(false);
  // Image
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  // Image
  const dispatch = useDispatch();
  const navigate = useNavigate();
  let access_token = localStorage.getItem("ACCESS_TOKEN")
  useEffect(()=>{
  if (access_token === null) {
        navigate("/login");
      }
  },[])
  const { loading, error, currentDay, user_info } = useSelector(
    (state) => state
  );
  //  ファイルを読み取るための処理
  const handleChange = (e, setImage) => {
    console.log(e.target.files);
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        let item = {
          img_url : e.target.result,
          img_file: file
        }
        setImage(item);
      };
      // readAsDataURL là hàm bất đồng bộ
      reader.readAsDataURL(file);
    }
  };
  if (loading) return <p>Loading....</p>;
  if (error) return <p>{error}</p>;
  console.log("Chekingggg", currentDay);
  let handleCheckout = async () => {
    let currentDate = new Date();
    const hh = String(currentDate.getHours()).padStart(2, "0");
    const mi = String(currentDate.getMinutes()).padStart(2, "0");
    const formattedTime = `${hh}:${mi}`;
    let formData = new FormData();
    formData.append("checkout_person", user_info.username);
    formData.append("checkout_time", formattedTime);
    formData.append("has_window", window);
    formData.append("blinder", blinder);
    formData.append("door", door);
    formData.append("air_con", aircon);
    formData.append("light", light);
    formData.append("fire", fire);
    formData.append("images", image1.img_file);
    formData.append("images", image2.img_file);
    formData.append("images", image3.img_file);
    formData.append("images", image4.img_file);
    // for (const f of formData) {
    //   console.log("Checking",f);

    // }
    console.log(formData);
    await dispatch(checkoutHandle(currentDay.id, formData, navigate));
  };
  return (
    <>
      <div className="wrapper">
        <div className="photo-upload-container">
          <h1>最終のチェクアウト</h1>
          <div className="checkbox-container d-flex justify-content-center align-items-center">
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="window"
                name="window"
                defaultValue="window"
                onChange={(e) => {
                  setWindow(!window);
                }}
              />
              <br />
              <label htmlFor="window"> 窓施錠</label>
              <br />
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="blinder"
                name="blinder"
                defaultValue="blinder"
                onChange={(e) => {
                  setBlinder(!blinder);
                }}
              />
              <br />
              <label htmlFor="blinder"> ブラインド</label>
              <br />
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="door"
                name="door"
                defaultValue="door"
                onChange={(e) => {
                  setDoor(!door);
                }}
              />
              <br />
              <label htmlFor="vehicle1">ドア施錠</label>
              <br />
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="aircon"
                name="aircon"
                defaultValue="Bike"
                onChange={(e) => {
                  setAircon(!aircon);
                }}
              />
              <br />
              <label htmlFor="aircon"> エアコンオフ</label>
              <br />
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="light"
                name="light"
                defaultValue="light"
                onChange={(e) => {
                  setLight(!light);
                }}
              />
              <br />
              <label htmlFor="light"> 照明</label>
              <br />
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="fire"
                name="fire"
                defaultValue="fire"
                onChange={(e) => {
                  setFire(!fire);
                }}
              />
              <br />
              <label htmlFor="fire"> 火の元</label>
              <br />
            </div>
          </div>
          <div className="image-upload-container d-flex justify-content-center align-items-center">
            <div className="image-upload-item">
              <input
                type="file"
                id="fileInput"
                accept="image/*" //画像選択のみ
                style={{ display: "none" }}
                onChange={(e) => {
                  handleChange(e, setImage1);
                }}
              />
              <label htmlFor="fileInput">
                {image1 ? (
                  <img src={image1.img_url} className="item-img" />
                ) : (
                  <i className="fa-solid fa-camera"></i>
                )}
              </label>
              <p className="text-center">窓施錠</p>
            </div>
            <div className="image-upload-item">
              <input
                type="file"
                id="fileInput2"
                accept="image/*" //画像選択のみ
                style={{ display: "none" }}
                onChange={(e) => handleChange(e, setImage2)}
              />
              <label htmlFor="fileInput2">
                {image2 ? (
                  <img src={image2.img_url} className="item-img" />
                ) : (
                  <i className="fa-solid fa-camera"></i>
                )}
              </label>
              <p className="text-center">ブラインド</p>
            </div>
            <div className="image-upload-item">
              <input
                type="file"
                id="fileInput3"
                accept="image/*" //画像選択のみ
                style={{ display: "none" }}
                onChange={(e) => handleChange(e, setImage3)}
              />
              <label htmlFor="fileInput3">
                {image3 ? (
                  <img src={image3.img_url} className="item-img" />
                ) : (
                  <i className="fa-solid fa-camera"></i>
                )}
              </label>
              <p className="text-center">ドア施錠</p>
            </div>
            <div className="image-upload-item">
              <input
                type="file"
                id="fileInput4"
                accept="image/*" //画像選択のみ
                style={{ display: "none" }}
                onChange={(e) => handleChange(e, setImage4)}
              />
              <label htmlFor="fileInput4">
                {image4 ? (
                  <img src={image4.img_url} className="item-img" />
                ) : (
                  <i className="fa-solid fa-camera"></i>
                )}
              </label>
              <p className="text-center">エアコン</p>
            </div>
          </div>
          <div className="function-container d-flex justify-content-center align-items-center">
            <div className="function-wrapper">
              <button
                onClick={() => {
                  handleCheckout();
                }}
                disabled={
                  !window ||
                  !blinder ||
                  !door ||
                  !aircon ||
                  !light ||
                  !fire ||
                  !image1 ||
                  !image2 ||
                  !image3 ||
                  !image4
                    ? true
                    : false
                }
                className={
                  !window ||
                  !blinder ||
                  !door ||
                  !aircon ||
                  !light ||
                  !fire ||
                  !image1 ||
                  !image2 ||
                  !image3 ||
                  !image4
                    ? "disable"
                    : ""
                }
              >
                チェクアウト
              </button>
              <button onClick={() => navigate(-1)} className="text-center">
                戻る
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PhotoUpload;
