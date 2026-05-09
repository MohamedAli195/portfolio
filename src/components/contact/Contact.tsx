import "./contact.css";
import { useForm, ValidationError } from "@formspree/react";
import Lottie from "lottie-react";
import doneAnimation from "./../../../src/animation/Animation - 1726874119606.json";
import contactAnimation from "./../../../src/animation/contact.json";


function Contact() {
  const [state, handleSubmit] = useForm("xjkbqweq");

  return (
    <section className="contactUs">
      <h2 className="title">
        <span className="icon-mail"></span>
        Contact Us
      </h2>
      <p className="supTitle">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum aliquam
        sint repellat sunt dolore .
      </p>
      <div className="flex formAndContact">
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">email addrees</label>
            <input autoComplete="off" required type="email" name="email" id="email" />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="flex" style={{ marginTop: "24px" }}>
            <label htmlFor="message">your message </label>
            <textarea required name="message" id="message"></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          <button className="submit" disabled={state.submitting}>
          {state.submitting ?"Submitting...":"Submit"}
          </button>
          
        {
          
             state.succeeded && <p style={{fontSize:"16px", marginTop:"1.7rem"}}>
              <Lottie style={{height:37}} loop={false} animationData={doneAnimation} />
              Your message has been send successfly</p>
          
        }
        </form>

        <div className="animation">
        <Lottie style={{height:355}}  animationData={contactAnimation} />

        </div>
      </div>
    </section>
  );
}

export default Contact;
