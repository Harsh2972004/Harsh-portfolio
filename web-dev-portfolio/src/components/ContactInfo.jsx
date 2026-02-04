import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { GrLocation } from "react-icons/gr";

const ContactInfo = () => {
  return (
    <>
      <div className="flex items-center gap-4">
        <FiMail
          size={45}
          className="text-accent-color bg-accent-color/15 rounded-xl p-3"
        />
        <div className="flex flex-col">
          <h5 className="text-main font-semibold">Email</h5>
          <a
            href="mailto:harshpreet2972004@gmail.com"
            className="text-sm font-medium text-sub-text hover:cursor-pointer"
          >
            harshpreet2972004@gmail.com
          </a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <GrLocation
          size={45}
          className="text-accent-color bg-accent-color/15 rounded-xl p-3"
        />
        <div className="flex flex-col">
          <h5 className="text-main font-semibold">Location</h5>
          <p className="text-sm font-medium text-sub-text">New Delhi, IN</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h5 className="text-main font-semibold">Follow Me</h5>
        <div className="flex items-center gap-4">
          <a
            className="text-sub-text bg-sub-text/20 rounded-xl p-2 hover:bg-accent-color hover:text-white transition-colors duration-100"
            href="https://github.com/Harsh2972004"
            target="blank"
          >
            <FiGithub size={20} />
          </a>
          <a
            className="text-sub-text bg-sub-text/20 rounded-xl p-2 hover:bg-accent-color hover:text-white transition-colors duration-400"
            href="https://www.linkedin.com/in/harsh2972004"
            target="blank"
          >
            <FiLinkedin size={20} />
          </a>
          {/* <a
            className="text-sub-text bg-sub-text/20 rounded-xl p-2 hover:bg-accent-color hover:text-white transition-colors duration-400"
            href="https://github.com/Harsh2972004"
            target="blank"
          >
            <FaXTwitter size={20} />
          </a> */}
        </div>
      </div>
    </>
  );
};

export default ContactInfo;
