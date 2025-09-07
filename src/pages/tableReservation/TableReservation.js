import React, { useRef, useState } from "react";
import "./TableReservation.css";

import TableOfTwo from "../../components/tables/TableOfTwo/TableOfTwo";
import TableOfFour from "../../components/tables/TableOfFour/TableOfFour";
import TableOfSix from "../../components/tables/TableOfSix/TableOfSix";
import TableOfEight from "../../components/tables/TableOfEight/TableOfEight";

import { MdTableBar } from "react-icons/md";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { SlArrowLeft } from "react-icons/sl";
import { FaCalendarAlt } from "react-icons/fa";
import { TbClockHour7 } from "react-icons/tb";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaArrowLeft } from "react-icons/fa6";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomIcon from "../../components/CustomIcon/CustomIcon";
import { Link } from "react-router-dom";

// import DatePicker from "react-multi-date-picker";

export default function TableReservation() {
  const [activeTable, setActiveTable] = useState();
  const [activeDate, setActiveDate] = useState();
  const [activeTime, setActiveTime] = useState();
  const [countInput, setCountInput] = useState(3);
  const [value, setValue] = useState(new Date());

  const TableSection = useRef();
  const dateAndTimeSection = useRef();

  const activeTableHandler = (number, seater, booked) => {
    if (booked === false) {
      setActiveTable({ number, seater, booked });
    } else {
      toast.info(` میز شماره ${number} از قبل رزور شده است. `, {
        position: "top-right",
      });
    }
  };

  const TableReservationHandler = () => {
    if (activeTable && activeDate && activeTime)
      toast.warning(
        ` سایت در حال به روز رسانی میباشد لطفا بعدا دوباره امتحان کنید! `,
        {
          position: "top-right",
          containerId: "GlobalApplicationToast",
        }
      );
    else if (!activeTable)
      toast.warning("هنوز هیچ میزی انتخاب نکردی", {
        position: "top-right",
        containerId: "GlobalApplicationToast",
      });
    else if (!activeDate)
      toast.warning("نگفتید چه روزی تشریف میارید", {
        position: "top-right",
        containerId: "GlobalApplicationToast",
      });
    else
      toast.warning(" هنوز ساعت رو مشخص نکردی ", {
        position: "top-right",
        containerId: "GlobalApplicationToast",
      });
  };

  const selectTableHandler = () => {
    if (activeTable) {
      TableSection.current.style.display = "none";
      dateAndTimeSection.current.style.display = "block";
    } else {
      toast.warning("هنوز هیچ میزی انتخاب نکردی", {
        position: "top-right",
        containerId: "GlobalApplicationToast",
      });
    }
  };

  const backToSelectTable = () => {
    TableSection.current.style.display = "block";
    dateAndTimeSection.current.style.display = "none";
  };

  const handleInputChange = (e) => {
    setCountInput(Number(e.target.value));
  };
  const handleIncrease = () => {
    setCountInput(countInput + 1);
  };
  const handleDecrease = () => {
    setCountInput(countInput > 0 ? countInput - 1 : 0);
  };

  return (
    <div className="TableReservation container">
      <ToastContainer
        icon={CustomIcon}
        closeOnClick
        pauseOnHover
        containerId="GlobalApplicationToast"
      />
      <div className="TableReservation__status">
        <span> رزور میز </span>
        <span> میز های رزرو شده </span>
        <span> رزرو های لغو شده </span>
      </div>
      <div className="TableReservation__items">
        <div className="TableReservation__tables">
          <div className="TableReservation__tables___btn">
            <button> همه میز ها </button>
            <button> میز های رزرو نشده </button>
            <button> میز های رزرو شده </button>
            <button> اتاق سیگار </button>
          </div>
          <div className="TableReservation__tables___items">
            <div
              onClick={() => activeTableHandler(1, 4, true)}
              className={`${
                activeTable && activeTable.number === 1
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={1} booked={"رزرو شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(2, 4, true)}
              className={`${
                activeTable && activeTable.number === 2
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={2} booked={"رزور شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(3, 4, false)}
              className={`${
                activeTable && activeTable.number === 3
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={3} />
            </div>
            <div
              onClick={() => activeTableHandler(4, 4, true)}
              className={`${
                activeTable && activeTable.number === 4
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={4} booked={"رزور شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(5, 6, true)}
              className={`${
                activeTable && activeTable.number === 5
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfSix number={5} booked={"رزرو شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(6, 6, false)}
              className={`${
                activeTable && activeTable.number === 6
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfSix number={6} />
            </div>
            <div
              onClick={() => activeTableHandler(7, 6, true)}
              className={`${
                activeTable && activeTable.number === 7
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfSix number={7} booked={"رزرو شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(8, 6, true)}
              className={`${
                activeTable && activeTable.number === 8
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfSix number={8} booked={"رزرو شده"} />
            </div>
            <div
              onClick={() => activeTableHandler(9, 2, false)}
              className={`${
                activeTable && activeTable.number === 9
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfTwo number={9} />
            </div>
            <div
              onClick={() => activeTableHandler(10, 2, true)}
              className={`${
                activeTable && activeTable.number === 10
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfTwo number={10} booked={"رزرو شد"} />
            </div>
            <div
              onClick={() => activeTableHandler(11, 4, true)}
              className={`${
                activeTable && activeTable.number === 11
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={11} booked={"رزرو شد"} />
            </div>
            <div
              onClick={() => activeTableHandler(12, 2, true)}
              className={`${
                activeTable && activeTable.number === 12
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfTwo number={12} booked={"رزرو شد"} />
            </div>
            <div
              onClick={() => activeTableHandler(13, 8, true)}
              className={`${
                activeTable && activeTable.number === 13
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfEight number={13} booked={"رزرو شد"} />
            </div>
            <div
              onClick={() => activeTableHandler(14, 8, false)}
              className={`${
                activeTable && activeTable.number === 14
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfEight number={14} />
            </div>
          </div>
        </div>
        <div className="TableReservation__information">
          <div className="TableReservation__information__title">رزور میز</div>
          <div className="TableReservation__information__date">
            <span className="TableReservation__information__date___title">
              چند شنبه میای :
            </span>
            <div className="TableReservation__information__date___items">
              <div
                className={`${
                  activeDate && activeDate.day === 22
                    ? "activeDate TableReservation__information__date___item"
                    : "TableReservation__information__date___item"
                }`}
                onClick={() => setActiveDate({ day: 22, week: "یکشنبه" })}
              >
                <span>22</span>
                <span>یکشنبه</span>
              </div>
              <div
                className={`${
                  activeDate && activeDate.day === 23
                    ? "activeDate TableReservation__information__date___item "
                    : "TableReservation__information__date___item"
                }`}
                onClick={() => setActiveDate({ day: 23, week: "دوشنبه" })}
              >
                <span>23</span>
                <span>دوشنبه</span>
              </div>
              <div
                className={`${
                  activeDate && activeDate.day === 24
                    ? "activeDate TableReservation__information__date___item"
                    : "TableReservation__information__date___item"
                }`}
                onClick={() => setActiveDate({ day: 24, week: "سه شنبه" })}
              >
                <span>24</span>
                <span>سه شنبه</span>
              </div>
              <div
                className={`${
                  activeDate && activeDate.day === 25
                    ? "activeDate TableReservation__information__date___item"
                    : "TableReservation__information__date___item"
                }`}
                onClick={() => setActiveDate({ day: 25, week: "چهار شنبه" })}
              >
                <span>25</span>
                <span>چهارشنبه</span>
              </div>
              <div
                className={`${
                  activeDate && activeDate.day === 26
                    ? "activeDate TableReservation__information__date___item"
                    : "TableReservation__information__date___item"
                }`}
                onClick={() => setActiveDate({ day: 26, week: "پنشنبه" })}
              >
                <span>26</span>
                <span>پنشنبه</span>
              </div>
            </div>
            <div className="TableReservation__information__selectionDate">
              <button>انتخاب زمان دلخواه</button>
            </div>
          </div>
          <div className="TableReservation__information__time">
            <span className="TableReservation__information__time___title">
              چه ساعتی میای :
            </span>
            <div className="TableReservation__information__time___items">
              <div
                className={`${
                  activeTime && activeTime === "11:00"
                    ? "activeTime TableReservation__information__time___item"
                    : "TableReservation__information__time___item"
                }`}
                onClick={() => setActiveTime("11:00")}
              >
                <span>11:00</span>
              </div>
              <div
                className={`${
                  activeTime && activeTime === "13:00"
                    ? "activeTime TableReservation__information__time___item"
                    : "TableReservation__information__time___item"
                }`}
                onClick={() => setActiveTime("13:00")}
              >
                <span>13:00</span>
              </div>
              <div
                className={`${
                  activeTime && activeTime === "17:00"
                    ? "activeTime TableReservation__information__time___item"
                    : "TableReservation__information__time___item"
                }`}
                onClick={() => setActiveTime("17:00")}
              >
                <span>17:00</span>
              </div>
              <div
                className={`${
                  activeTime && activeTime === "19:00"
                    ? "activeTime TableReservation__information__time___item"
                    : "TableReservation__information__time___item"
                }`}
                onClick={() => setActiveTime("19:00")}
              >
                <span>19:00</span>
              </div>
              <div
                className={`${
                  activeTime && activeTime === "21:00"
                    ? "activeTime TableReservation__information__time___item"
                    : "TableReservation__information__time___item"
                }`}
                onClick={() => setActiveTime("21:00")}
              >
                <span>21:00</span>
              </div>
            </div>
          </div>
          <div className="TableReservation__information__TableSelection">
            <div className="TableReservation__information__TableSelection___title">
              انتخاب میز :
            </div>
            {activeTable ? (
              <>
                {" "}
                <div className="TableReservation__information__description">
                  <MdTableBar className="TableReservation__information__description___icon" />
                  <div className="TableReservation__information__description__items">
                    <span> شماره میز : </span>
                    <span> {activeTable.number} </span>
                  </div>
                  <div className="TableReservation__information__description__items">
                    <span> تعداد صندلی : </span>
                    <span> {activeTable.seater} نفره</span>
                  </div>
                </div>
                <div className="TableReservation__information__description___watchTable">
                  <span>
                    {" "}
                    مشاهده نمای میز{" "}
                    <div className="TableReservation__information__description___watchTable___iconParent">
                      <IoLogoGooglePlaystore className="TableReservation__information__description___watchTable___icon" />
                    </div>
                  </span>
                </div>
              </>
            ) : (
              <div className="TableReservation__information__TableSelection___selectTable">
                لطفا از سمت راست میز مد نظر خود را انتخاب کنید!
              </div>
            )}
          </div>
          <div className="TableReservation__addbtn">
            <button onClick={TableReservationHandler}>
              {" "}
              تایید و رزرو میز{" "}
            </button>
          </div>
        </div>
      </div>
      {/* <DatePicker value={value} onChange={setValue} /> */}
      <div className="TableReservation__tables___MobileMode">
        <div
          className="TableReservation__tables___MobileMode___TableSection"
          ref={TableSection}
        >
          <nav className="TableReservation__tables___MobileMode___navBar">
            <span> صفحه 1 از 2 </span>
            <div>
              <Link className="link" to={"/"}>
                <span className="TableReservation__tables___MobileMode___navBar__backToHome">
                  {" "}
                  بازگشت به خانه{" "}
                </span>
              </Link>
              <Link className="link" to={"/"}>
                <FaArrowLeft className="TableReservation__tables___MobileMode___navBar___icon" />
              </Link>
            </div>
          </nav>
          <div className="TableReservation__tables___MobileMode___header">
            <div className="TableReservation__tables___MobileMode___btn">
              <button> لغو شده </button>
              <button> رزرو های من </button>
              <button> رزور میز </button>
              <button> رزور شده </button>
              <button> رزرو نشده </button>
            </div>
            <svg width="320px" height="100px" viewBox="0 0 100 20">
              <path
                d="M0 21 Q50 -3 100 21"
                stroke="#ff0e66"
                fill="transparent"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="TableReservation__tables___MobileMode___fourTableTop">
            <div
              onClick={() => activeTableHandler(1, 4, true)}
              className={`${
                activeTable && activeTable.number === 1
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={1} booked={"رزرو شده"} />
            </div>

            <div
              onClick={() => activeTableHandler(2, 4, false)}
              className={`${
                activeTable && activeTable.number === 2
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfFour number={1} booked={""} />
            </div>
          </div>
          <div className="tablesCanter">
            <div className="TableReservation__tables___MobileMode___twoTableRight">
              <div
                onClick={() => activeTableHandler(3, 2, true)}
                className={`${
                  activeTable && activeTable.number === 3
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={3} booked={"رزرو شده"} />
              </div>
              <div
                onClick={() => activeTableHandler(4, 2, true)}
                className={`${
                  activeTable && activeTable.number === 4
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={4} booked={"رزرو شده"} />
              </div>{" "}
              <div
                onClick={() => activeTableHandler(5, 2, false)}
                className={`${
                  activeTable && activeTable.number === 5
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={5} booked={""} />
              </div>
            </div>
            <div className="TableReservation__tables___MobileMode___eightTableCenter">
              <div
                onClick={() => activeTableHandler(6, 8, false)}
                className={`${
                  activeTable && activeTable.number === 6
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfEight number={6} booked={""} />
              </div>
              <div
                onClick={() => activeTableHandler(7, 8, true)}
                className={`${
                  activeTable && activeTable.number === 7
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfEight number={7} booked={"رزرو شده"} />
              </div>
            </div>
            <div className="TableReservation__tables___MobileMode___twoTableLeft">
              <div
                onClick={() => activeTableHandler(8, 2, true)}
                className={`${
                  activeTable && activeTable.number === 8
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={8} booked={"رزرو شده"} />
              </div>
              <div
                onClick={() => activeTableHandler(9, 2, false)}
                className={`${
                  activeTable && activeTable.number === 9
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={9} booked={""} />
              </div>
              <div
                onClick={() => activeTableHandler(10, 2, true)}
                className={`${
                  activeTable && activeTable.number === 10
                    ? "active TableReservation__table"
                    : "TableReservation__table"
                }`}
              >
                <TableOfTwo number={10} booked={"رزرو شده"} />
              </div>
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___sixTablezBootm">
            <div
              onClick={() => activeTableHandler(11, 2, true)}
              className={`${
                activeTable && activeTable.number === 11
                  ? "active TableReservation__table"
                  : "TableReservation__table"
              }`}
            >
              <TableOfSix number={11} booked={"رزرو شده"} />
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___btnAddTable">
            <button onClick={selectTableHandler}>بعدی</button>
          </div>
        </div>
        <div
          className="TableReservation__tables___MobileMode___DateAndTimeSection"
          ref={dateAndTimeSection}
        >
          <nav className="TableReservation__tables___MobileMode___navBar">
            <span> صفحه 2 از 2 </span>
            <div>
              <span onClick={backToSelectTable}> انتخاب میز </span>
              <FaArrowLeft
                onClick={backToSelectTable}
                className="TableReservation__tables___MobileMode___navBar___icon"
              />
            </div>
          </nav>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectedTable">
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectedTable___img">
              <img
                src="./images/tables/bistrolargeroundrestauranttablewoodtopmetalbase.jpg"
                alt="img"
              />
            </div>
            <div>
              <span> میز انتخاب شده </span>
              <p>
                <MdTableBar className="TableReservation__tables___MobileMode___DateAndTimeSection___selectedTable___icon" />
                میز شماره 6 با تعداد 4 صندلی انتخاب شد. برای مشاهده نمای میز
                کلیک کنید{" "}
              </p>
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectDate">
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectDate___title">
              <span> انتخاب زمان </span>
              <span>
                {" "}
                مهر 1404{" "}
                <FaCalendarAlt className="TableReservation__tables___MobileMode___DateAndTimeSection___selectDate___title___icon" />{" "}
              </span>
            </div>
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectDate___items">
              <div
                className={`${
                  activeDate && activeDate.day === 22
                    ? "activeDateInMobileMode "
                    : ""
                }`}
                onClick={() => setActiveDate({ day: 22, week: "یکشنبه" })}
              >
                <span>22</span>
                <span> یکشنبه </span>
              </div>
              <div
                className={`${
                  activeDate && activeDate.day === 23
                    ? "activeDateInMobileMode "
                    : ""
                }`}
                onClick={() => setActiveDate({ day: 23, week: "دوشنبه" })}
              >
                <span>23</span>
                <span> دوشنبه </span>
              </div>{" "}
              <div
                className={`${
                  activeDate && activeDate.day === 24
                    ? "activeDateInMobileMode "
                    : ""
                }`}
                onClick={() => setActiveDate({ day: 24, week: "سه شنبه " })}
              >
                <span>24</span>
                <span> سه شنبه </span>
              </div>{" "}
              <div
                className={`${
                  activeDate && activeDate.day === 25
                    ? "activeDateInMobileMode "
                    : ""
                }`}
                onClick={() => setActiveDate({ day: 25, week: "چهارشنبه" })}
              >
                <span>25</span>
                <span> چهارشنبه </span>
              </div>{" "}
              <div
                className={`${
                  activeDate && activeDate.day === 26
                    ? "activeDateInMobileMode "
                    : ""
                }`}
                onClick={() => setActiveDate({ day: 26, week: "پنشنبه" })}
              >
                <span>26</span>
                <span> پنشنبه </span>
              </div>
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selecTime">
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectTime___title">
              <span> انتخاب ساعت </span>
              <TbClockHour7 className="TableReservation__tables___MobileMode___DateAndTimeSection___selectTime___title___icon" />
            </div>
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectTime___items">
              <div
                className={`${
                  activeTime && activeTime === "11:00"
                    ? "activeTimeInMobileMode"
                    : ""
                }`}
                onClick={() => setActiveTime("11:00")}
              >
                <span> 11:00 </span>
              </div>
              <div
                className={`${
                  activeTime && activeTime === "13:00"
                    ? "activeTimeInMobileMode"
                    : ""
                }`}
                onClick={() => setActiveTime("13:00")}
              >
                <span> 13:00 </span>
              </div>{" "}
              <div
                className={`${
                  activeTime && activeTime === "17:00"
                    ? "activeTimeInMobileMode"
                    : ""
                }`}
                onClick={() => setActiveTime("17:00")}
              >
                <span> 17:00 </span>
              </div>{" "}
              <div
                className={`${
                  activeTime && activeTime === "19:00"
                    ? "activeTimeInMobileMode"
                    : ""
                }`}
                onClick={() => setActiveTime("19:00")}
              >
                <span> 19:00 </span>
              </div>{" "}
              <div
                className={`${
                  activeTime && activeTime === "21:00"
                    ? "activeTimeInMobileMode"
                    : ""
                }`}
                onClick={() => setActiveTime("21:00")}
              >
                <span> 21:00 </span>
              </div>
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___selectGuest">
            <span> مهمان </span>
            <div>
              <div className="NumberInputControl TableReservation__tables___MobileMode___DateAndTimeSection___selectGuest___addbtnGuest">
                <button
                  onClick={() => {
                    handleIncrease();
                  }}
                  className="NumberInputControl__handleIncreaseBtn"
                >
                  +
                </button>
                <input
                  type="number"
                  value={countInput}
                  onChange={handleInputChange}
                  className="NumberInputControl__handleInputChangeInput"
                />
                <button
                  onClick={handleDecrease}
                  className="NumberInputControl__handleDecreaseBtn"
                >
                  -
                </button>
              </div>
            </div>
          </div>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___writeNote">
            <div className="TableReservation__tables___MobileMode___DateAndTimeSection___writeNote___title">
              <span> یادداشت </span>
            </div>
            <textarea
              name=""
              id=""
              placeholder=" اگر درخواستی دارید برای ما یادداشت کنید! "
            ></textarea>
          </div>
          <div className="TableReservation__tables___MobileMode___DateAndTimeSection___btn">
            <button onClick={TableReservationHandler}>تایید و رزرو</button>
          </div>
        </div>
      </div>
    </div>
  );
}
