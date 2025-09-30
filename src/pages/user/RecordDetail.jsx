import UserHeaderComponent from "../../component/UserHeaderComponent";
import "../../../src/component/scss/UserHeaderComponent.scss";
import { useNavigate, useParams } from "react-router-dom";
import "../user/scss/RecordDetail.scss";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getRecordDetailAction, updateCheckoutItem } from "../../redux/api";
import { useEffect, useState } from "react";
import { getUserDetail } from "../../redux/apiUser";
import Swal from "sweetalert2";
function RecordDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // Image
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  let userId = localStorage.getItem("USER_ID");
  let access_token = localStorage.getItem("ACCESS_TOKEN");
  useEffect(() => {
    async function getRecordDetail() {
      await dispatch(getRecordDetailAction(id, navigate));
      await dispatch(getUserDetail(userId, access_token));
    }
    getRecordDetail();
  }, [dispatch]);
  let { loading, error, recordDetail } = useSelector((state) => state);
  if (loading) return <p>Loading</p>;
  if (error) return <p>{error}</p>;
  let items = [
    {
      name: "A",
      image: "https://picsum.photos/300/300",
    },
    {
      name: "B",
      image: "https://picsum.photos/300/300",
    },
    {
      name: "C",
      image: "https://picsum.photos/300/300",
    },
    {
      name: "D",
      image: "https://picsum.photos/300/300",
    },
  ];
  console.log("Checking",recordDetail);

  //  ファイルを読み取るための処理
  const handleChange = (e, setImage) => {
    console.log(e.target.files);
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        let item = {
          img_url: e.target.result,
          img_file: file,
        };
        setImage(item);
      };
      // readAsDataURL là hàm bất đồng bộ
      reader.readAsDataURL(file);
    }
  };
  let handleUpdateImage = async () => {
    let updates = [];
    let formData = new FormData();
    if (image1) {
      updates.push({
        id: recordDetail.checkout_items[0].id,
        image_url: image1.img_file,
      });
    }
    if (image2) {
      updates.push({
        id: recordDetail.checkout_items[1].id,
        image_url: image2.img_file,
      });
    }
    if (image3) {
      updates.push({
        id: recordDetail.checkout_items[2].id,
        image_url: image3.img_file,
      });
    }
    if (image4) {
      updates.push({
        id: recordDetail.checkout_items[3].id,
        image_url: image4.img_file,
      });
    }
    updates.forEach((item, index) => {
      formData.append(`update_item[${index}][id]`, item.id);
      formData.append(`update_item[${index}][image_url]`, item.image_url);
    });
    await dispatch(updateCheckoutItem(formData));
  };
  if (recordDetail && recordDetail.checkout_items?.length > 0) {
    return (
      <>
        <UserHeaderComponent />
        <div className="record-container">
          {/* <div>RecordDetail</div>
        <h1>Item {id}</h1> */}
          <div className="title-section d-flex justify-content-between align-items-center">
            <div className="title">
              <h1>詳細情報</h1>
            </div>
            <div className="function">
              <Link to="/" className="me-3 back-btn">
                戻る
              </Link>

              <button onClick={() => handleUpdateImage()}>保存</button>
            </div>
          </div>
          <div className="record-checkin-checkout d-flex justify-content-between align-items-center">
            <div className="record-content-checkin">
              <p>
                <span className="title">最初入室日：</span>
                <span>{recordDetail.date_day}</span>
              </p>
              <p>
                <span className="title">曜日：</span>
                <span>{recordDetail.day_of_week}</span>
              </p>
              <p>
                <span className="title">時間：</span>
                <span>{recordDetail.checkin_time}</span>
              </p>
            </div>
            <div className="record-content-checkout">
              <p>
                <span className="title">最終退室日：</span>
                <span>{recordDetail.date_day}</span>
              </p>
              <p>
                <span className="title">曜日：</span>
                <span>{recordDetail.day_of_week}</span>
              </p>
              <p>
                <span className="title">時間：</span>
                <span>{recordDetail.checkout_time}</span>
              </p>
            </div>
          </div>
          <div className="record-content">
            <h1>退室時の確認事項</h1>
            <div className="items-container  ">
              <div className="item ">
                <div className="item-content d-flex justify-content-between align-items-center ">
                  <p>窓施錠</p>
                  <img
                    src={
                      image1
                        ? image1.img_url
                        : recordDetail.checkout_items[0].image_url
                    }
                    alt="Not Found"
                  />
                </div>
                <input
                  type="file"
                  id="fileInput1"
                  accept="image/*" //画像選択のみ
                  style={{ display: "none" }}
                  onChange={(e) => {
                    handleChange(e, setImage1);
                  }}
                />
                <label htmlFor="fileInput1" className="button">
                  編集
                </label>
              </div>
              <div className="item ">
                <div className="item-content d-flex justify-content-between align-items-center ">
                  <p>ブラインド</p>
                  <img
                    src={
                      image2
                        ? image2.img_url
                        : recordDetail.checkout_items[1].image_url
                    }
                    alt="Not Found"
                  />
                </div>
                <input
                  type="file"
                  id="fileInput2"
                  accept="image/*" //画像選択のみ
                  style={{ display: "none" }}
                  onChange={(e) => {
                    handleChange(e, setImage2);
                  }}
                />
                <label htmlFor="fileInput2" className="button">
                  編集
                </label>
              </div>
              <div className="item ">
                <div className="item-content d-flex justify-content-between align-items-center ">
                  <p>ドア施錠</p>
                  <img
                    src={
                      image3
                        ? image3.img_url
                        : recordDetail.checkout_items[2].image_url
                    }
                    alt="Not Found"
                  />
                </div>
                <input
                  type="file"
                  id="fileInput3"
                  accept="image/*" //画像選択のみ
                  style={{ display: "none" }}
                  onChange={(e) => {
                    handleChange(e, setImage3);
                  }}
                />
                <label htmlFor="fileInput3" className="button">
                  編集
                </label>
              </div>
              <div className="item ">
                <div className="item-content d-flex justify-content-between align-items-center ">
                  <p>エアコンオフ</p>
                  <img
                    src={
                      image4
                        ? image4.img_url
                        : recordDetail.checkout_items[3].image_url
                    }
                    alt="Not Found"
                  />
                </div>
                <input
                  type="file"
                  id="fileInput4"
                  accept="image/*" //画像選択のみ
                  style={{ display: "none" }}
                  onChange={(e) => {
                    handleChange(e, setImage4);
                  }}
                />
                <label htmlFor="fileInput4" className="button">
                  編集
                </label>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default RecordDetail;
