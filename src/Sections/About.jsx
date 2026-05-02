import img from "../assets/aboutimg.png";
import { FaCircleArrowRight } from "react-icons/fa6";

export default function About() {
  return (
    <div className="w-full flex justify-center items-center">
      <main className="w-full p-2 flex flex-col lg:flex-row justify-between items-center gap-5">
        <div className="w-full lg:w-1/2 h-1/2 lg:h-full">
          <img src={img} alt="" />
        </div>
        <div className="w-full lg:w-[516px] h-1/2 lg:h-[290px] flex flex-col justify-between gap-2">
          <h1 className="text-white text-[40px] font-bold">
            Stay productive, wherever you are
          </h1>
          <p className="text-white">
            Never let location be an issue when accessing your files. Fylo has
            you covered for all of your file storage needs.
          </p>
          <p className="text-white">
            Securely share files and folders with friends, family and colleagues
            for live collaboration. No email attachments required.
          </p>
          <p className="text-[#62E0D9] underline flex items-center gap-1">
            See how Fylo works <FaCircleArrowRight />
          </p>
        </div>
      </main>
    </div>
  );
}
