import React from "react";

import { useState } from "react";


import axios from "axios";

function Footer(){
    
//    const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: ""
//   });

//   const handleChange = e => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const submitForm = async () => {
//     await api.post("/contact/save", form);
//     alert("Saved");
//   };
 const [showMap, setShowMap] = useState(false);

const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    moreInfo: "",
    message: ""
  });

  // input change handle
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      moreInfo: formData.moreInfo,
      message: formData.message,

      // 🔹 static values
      statusId: "2",
      createdDate: new Date().toDateString().slice(0, 10), // ✅ today's date
      userIP: "1.1.1.1",
      browser: "google.com",
      status: "passes",
      remarks: "bkb"
    };

    try {
      const res = await axios.post(
        "http://localhost:8080/api/contacts",
        payload
      );

      alert("Form submitted successfully ✅");
      console.log(res.data);

      // reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        moreInfo: "",
        message: ""
      });
    } catch (error) {
      console.error(error);
      alert("Error while submitting ❌");
    }
  };


    return(
<>
     <section id="contact" className="section-6 odd form contact">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-8 pr-md-5 align-self-center text">
                        <div className="row intro">
                            <div className="col-12 p-0">
                                <span className="pre-title m-0">Send a message</span>
                                <h2>Get in <span className="featured"><span>Touch</span></span></h2>
                                <p>We will respond to your message as soon as possible.</p>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 p-0">
                                
                                    <input type="hidden" name="section" value="nexgen_form"/>

                                    <input type="hidden" name="reCAPTCHA"/>
                                    

                                    <form onSubmit={handleSubmit}>
      <div className="row form-group-margin">

        <div className="col-12 col-md-6 p-2">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12 col-md-6 p-2">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12 col-md-6 p-2">
          <input
            type="text"
            name="phone"
            className="form-control"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="col-12 col-md-6 p-2">
          <select
  name="moreInfo"
  value={formData.moreInfo}   // ✅ yahi missing hota hai
  onChange={(e) =>
    setFormData({ ...formData, moreInfo: e.target.value })
  }
  className="form-control"
>
  <option value="">Select More Info</option>
  <option value="Legal Consultation">Legal Consultation</option>
  <option value="Business Query">Business Query</option>
  <option value="Technical Support">Technical Support</option>
</select>
        </div>

        <div className="col-12 p-2">
          <textarea
            name="message"
            className="form-control"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="col-12 p-2">
          <button type="submit" className="btn primary-button">
            SEND
          </button>
        </div>

      </div>
    </form>
                                
                            </div>
                        </div>                        
                    </div>
                    <div className="col-12 col-md-4">
                        <div className="contacts">
                            <h4>Quick Contact</h4>
                          
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <a href="#" className="nav-link">
                                        <i className="fas fa-phone-alt mr-2"></i>
                                        +1 (305) 1234-5678
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a href="#" className="nav-link">
                                        <i className="fas fa-envelope mr-2"></i>
                                        hello@example.com
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <a href="#" className="nav-link">
                                        <i className="fas fa-map-marker-alt mr-2"></i>
                                        Main Avenue, 987
                                    </a>
                                </li>
                                <li className="nav-item">
                                    
                                    <button
                                            className="btn outline-info mt-2 btn primary-button"
                                            onClick={() => setShowMap(true)}
                                        >
                                            VIEW MAP
                                        </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
       
        <footer>

        <div className={`map-panel ${showMap ? "open" : ""}`}>
        <div className="map-header">
          <h4>Our Location</h4>
          <button onClick={() => setShowMap(false)}>✖</button>
        </div>

        <iframe
  title="Google Map"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231591.87459085367!2d78.2432323956461!3d17.41228101562799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e1!3m2!1sen!2sin!4v1769961626381!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

      </div>

           
            <section id="copyright" className="p-3 odd copyright">
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-6 p-3 text-center text-lg-left">
                            <p>Enjoy the low price. We are tracking any intention of piracy.</p>
                           
                        </div>
                        <div className="col-12 col-md-6 p-3 text-center text-lg-right">
                            <p>© 2025 AappGen is Proudly Powered by <a href="#" target="_blank">AappGen Tech Pvt Ltd</a>.</p>
                        </div>
                    </div>
                </div>
            </section>

        </footer>
</>

);}
export default Footer;