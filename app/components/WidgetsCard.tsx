import Image from "next/image";
import "../styles/Widgetscard.css";
import { ArrowUp } from "react-bootstrap-icons";
import Widget1 from "../../public/widgetIcon1.svg";
import Widget2 from "../../public/widgetIcon2.svg";
import Widget3 from "../../public/widgetIcon3.svg";
import Widget4 from "../../public/widgetIcon4.svg";

const WidgetsCard = () => {
  return (
    <div className="flex flex-row gap-4 mt-5">
      <div className="widgets_card flex flex-row gap-2 mr-2 px-5">
        <div className="card p-5 flex flex-row">
          <div className="icon-box p-2">
            <Image src={Widget1} alt=""></Image>
          </div>
          <div className="ml-5">
            <p>Acceptance Rate</p>
            <div className="flex flex-row ">
              <h1>2,420</h1>
              <div className=" text-sm widget-percentage flex flex-row px-1 justify-center align-center rounded-md">
                <ArrowUp className="mt-1" />
                <span>20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="widgets_card flex flex-row gap-2 mr-2 px-5">
        <div className="card p-5 flex flex-row">
          <div className="icon-box p-2">
            <Image src={Widget2} alt=""></Image>
          </div>
          <div className="ml-5">
            <p>Acceptance Rate</p>
            <div className="flex flex-row ">
              <h1>2,420</h1>
              <div className=" text-sm widget-percentage flex flex-row  px-2 ml-2 justify-center align-center rounded-md">
                <ArrowUp className="mt-1" />
                <span>20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="widgets_card flex flex-row gap-2 mr-2 px-5">
        <div className="card p-5 flex flex-row">
          <div className="icon-box p-2">
            <Image src={Widget3} alt=""></Image>
          </div>
          <div className="ml-5">
            <p>Acceptance Rate</p>
            <div className="flex flex-row ">
              <h1>2,420</h1>
              <div className=" text-sm widget-percentage flex flex-row  px-2 ml-2 justify-center align-center rounded-md">
                <ArrowUp className="mt-1" />
                <span>20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="widgets_card flex flex-row gap-2 mr-2 px-5">
        <div className="card p-5 flex flex-row">
          <div className="icon-box p-2">
            <Image src={Widget4} alt=""></Image>
          </div>
          <div className="ml-5">
            <p>Acceptance Rate</p>
            <div className="flex flex-row ">
              <h1>2,420</h1>
              <div className=" text-sm widget-percentage flex flex-row px-2 ml-2 justify-center align-center rounded-xl">
                <ArrowUp className="mt-1" />
                <span>20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default WidgetsCard;
