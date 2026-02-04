import { useRef, useState } from "react";
import { FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const form = useRef();
  const [status, setStatus] = useState(""); //sending, success, error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setStatus("success");
        form.current.reset();

        setTimeout(() => setStatus(""), 5000);
      })
      .catch((error) => {
        setStatus("error");
        setTimeout(() => setStatus(""), 5000);
      });
  };

  return (
    <form ref={form} onSubmit={sendEmail} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="from_name"
          className="text-sm bg-card-bg text-main col-span-2 md:col-span-1 w-full h-12 p-4 rounded-xl border border-sub-text/30 focus:outline-none focus:border-accent-color"
          placeholder="Your Name"
          required
        />
        <input
          type="email"
          name="from_email"
          className="text-sm bg-card-bg text-main col-span-2 md:col-span-1 w-full h-12 p-4 rounded-xl border border-sub-text/30 focus:outline-none focus:border-accent-color"
          placeholder="Your Email"
          required
        />
        <input
          type="text"
          name="subject"
          className="text-sm bg-card-bg text-main col-span-2 w-full h-12 p-4 rounded-xl border border-sub-text/30 focus:outline-none focus:border-accent-color"
          placeholder="Subject"
          required
        />
        <textarea
          name="message"
          className="text-sm bg-card-bg text-main resize-none col-span-2 w-full h-44 p-4 rounded-xl border border-sub-text/30 focus:outline-none focus:border-accent-color"
          placeholder="Your Message"
          required
        />
        <button
          disabled={status === "sending"}
          className=" flex items-center col-span-2 md:col-span-1 justify-center gap-4 bg-accent-color hover:bg-accent-color-hover h-12 rounded-xl text-white font-semibold"
        >
          <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
          <FiSend size={18} />
        </button>
      </div>

      {/* Status Messages */}
      {status === "success" && (
        <p className="text-green-600 text-sm">
          Message sent successfully! I'll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm">
          Failed to send message. Please try again.
        </p>
      )}
    </form>
  );
};

export default ContactForm;
