import { T, useText } from "../../../context/Translation";
import React, { useState} from "react";
// external services
import emailjs from 'emailjs-com';
import { toast } from 'sonner';
//components
import Socials from "./Socials";
//assets
import imageOverlay from "../../../assets/images/earth.jpg";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const sending = useText("Sending...");
  const failed = useText("Error sending email, please try again later.");
  const thanks = useText("Received! Thanks");
  const reply = useText("I'll contact you soon!");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, REACT_APP_EMAILJS_USER_ID} = process.env;

    try {
      await emailjs.send(REACT_APP_EMAILJS_SERVICE_ID, REACT_APP_EMAILJS_TEMPLATE_ID, formData, REACT_APP_EMAILJS_USER_ID);

      const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: formData.name, email: formData.email }), 1000));

      toast.promise(promise, {
        loading: sending,
        success: (data) => `${thanks} ${data.name}, ${reply} ${data.email}`,
        error: 'Error',
      });
      setTimeout(() => {
        window.location.reload();
        window.location.replace('/#home');
      }, 5000);
      
    } catch (error) {
      toast.error(failed);
      setTimeout(() => window.location.reload(), 2000);
    }
 
  };

  return (
    <section
      id="contact"
      className="paralax-mf footer-paralax bg-image sect-mt4 route"
      style={{ backgroundImage: `url(${imageOverlay})`}}
    >
      <div className="overlay-mf" ></div>
      <div className="container" >
        <div className="row">
          <div className="container-fluid col-lg-10" >
            <div className="contact-mf contact-container" >
              <div className="box-shadow-full contact-card-body">
               
                  <div className="card-side side-back" >
                    <div className="title-box-2" style={{ textAlign: "left"}}>
                      <h1 className="title-left" ><T>Send A Message</T></h1>
                    </div>
                    <div>
                      <form onSubmit={handleSubmit} className="contactForm">
                        <div className="row">
                          <div className="col-md-12 mb-3">
                            <div className="form-group">
                              <fieldset>
                              <input
                                type="text"
                                name="name"
                                className="form-control"
                                id="name"
                                placeholder={useText("Your Name")}
                                onChange={handleChange}
                                required
                              />
                              </fieldset>
                              
                            </div>
                          </div>
                          <div className="col-md-12 mb-3">
                            <div className="form-group">
                              <fieldset>
                              <input
                                type="email"
                                className="form-control"
                                name="email"
                                id="email"
                                placeholder={useText("Your Email")}
                                onChange={handleChange}
                                required
                              />
                              </fieldset>
                              
                            </div>
                          </div>
                          <div className="col-md-12 mb-3">
                            <div className="form-group">
                              <fieldset>
                              <input
                                type="text"
                                className="form-control"
                                name="subject"
                                id="subject"
                                placeholder={useText("Subject")}
                                onChange={handleChange}
                                required
                              />
                              </fieldset>
                              
                            </div>
                          </div>
                          <div className="col-md-12 mb-3">
                            <div className="form-group">
                              <fieldset>
                              <textarea
                                className="form-control"
                                name="message"
                                rows="5"
                                style={{ overflowY: 'auto', resize: 'none'}}
                                id="message"
                                placeholder={useText("Message")}
                                onChange={handleChange}
                                required
                              ></textarea>
                              </fieldset>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <fieldset>
                            <button
                              type="submit"
                              className="button button-a button-big button-rouded"
                            >
                              <T>Send Message</T>
                            </button>
                            </fieldset>
                          </div>
                        </div>
                      </form>
                    </div>
                    <br/><span className="lead">
                        <T>I look forward to connecting with you. More information:</T>
                    </span>
                    <Socials />
                  </div>

                  <div className="card-side side-front">
                    <div className="title-box-2">
                      <h1 className="title-left "><T>Get in Touch</T></h1>
                    </div>
                    <p style={{ textAlign: "center", fontSize:  "3vh"}} className="lead">
                      <T>Please feel free to reach out me to discuss projects,
                      collaboration opportunities, or any questions about a potential business partnership.</T>
                    </p>
                    <p style={{ textAlign: "center", fontSize: "3vh", fontWeight: "bold"}}> 
                      <i className="ion-android-hand"></i> <T>Tap or hover here to send a message and get more details</T> <i className="ion-android-open"></i>
                      <br/><i className="ion-android-hangout" style={{ fontSize: "12vh", color: "#068", opacity: 0.8, marginTop: "2vh"}}></i>
                    </p>
                  </div>  

              </div>
            </div>
          </div>
        </div>
      </div>
      <footer>
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="copyright-box">
                <p>&copy; 2024 Anfegu. <T>All rights reserved on modifications made to the forked repository.</T></p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

