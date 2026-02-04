import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";

const Contact = () => {
  return (
    <section id="contact" className="section-container">
      <div className="flex flex-col items-center w-full gap-20">
        <div className="flex flex-col gap-4 items-center">
          <h4 className="small-heading">CONTACT</h4>
          <h2 className="text-main text-4xl font-black text-center">
            Let's Work Together
          </h2>
          <p className="text-sub-text text-center w-full md:w-3/4">
            Have a project in mind or just want to connect? I’d love to hear
            from you. Drop a message and I’ll get back to you soon.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-2 w-full md:w-3/4 lg:w-full xl:w-3/4">
          <div className="lg:w-2/5 flex flex-col gap-8">
            <ContactInfo />
          </div>
          <div className="flex-1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
