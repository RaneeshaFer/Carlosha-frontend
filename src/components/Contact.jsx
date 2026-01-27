import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validateForm = (data) => {
    const newErrors = {};
    if (!data.firstName.trim()) newErrors.firstName = "First name is required";
    if (!data.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!data.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(data.email)) newErrors.email = "Email is invalid";
    if (!data.phone.trim()) newErrors.phone = "Phone number is required";
    if (!data.message.trim()) newErrors.message = "Message cannot be empty";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMsg("");

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Create Gmail compose link
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=carloshatech@gmail.com` +
                      `&su=Customer Inquiry from ${encodeURIComponent(formData.firstName + " " + formData.lastName)}` +
                      `&body=Name: ${encodeURIComponent(formData.firstName + " " + formData.lastName)}%0A` +
                      `Email: ${encodeURIComponent(formData.email)}%0A` +
                      `Phone: ${encodeURIComponent(formData.phone)}%0A` +
                      `Message: ${encodeURIComponent(formData.message)}`;

    window.open(gmailLink, "_blank");
    setSuccessMsg("✅ Your email is ready to send via Gmail!");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <>
      <style>{`
        .contact { background: transparent; padding: 100px 20px; }
        .contact-container { display: flex; flex-wrap: wrap; gap: 40px; justify-content: center; align-items: flex-start; }
        .contact-text { flex: 1; min-width: 280px; }
        .contact-text h2 { font-size: 2.5rem; color: #12054d; margin-bottom: 10px; }
        .contact-text p { font-size: 1.3rem; color: #06041ae5; font-weight: 500; margin-bottom: 40px; }
        .contact-form { flex: 1.2; min-width: 320px; background: white; padding: 30px; border-radius: 12px; box-shadow: 0px 8px 20px rgba(0,0,0,0.1); }
        .form-row { display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap; }
        .form-row.full-width { flex-direction: column; }
        .contact-form input, .contact-form textarea { flex: 1; padding: 15px 20px; border: 2px solid #007BFF; border-radius: 8px; font-size: 1rem; outline: none; transition: 0.3s; }
        .contact-form input:focus, .contact-form textarea:focus { border-color: #0056b3; background: #f0f8ff; }
        .contact-form textarea { min-height: 150px; resize: vertical; }
        .contact-form button { background: linear-gradient(135deg,#007BFF,#00C9FF); color: white; border: none; padding: 15px 40px; border-radius: 8px; font-size: 1.1rem; cursor: pointer; transition: 0.3s; }
        .contact-form button:hover { transform: scale(1.05); background: linear-gradient(135deg,#0056b3,#0099cc); }
        .error { color: red; font-size: 0.85rem; margin-top: 2px; }
        .success-message { color: green; font-size: 0.9rem; margin: 10px 0; text-align: center; }
      `}</style>

      <section id="contact" className="contact">
        <div className="contact-container">
          <div className="contact-text">
            <h2>📩 GET IN TOUCH</h2>
            <p>Bring your project to us. Our experts will shape your ideas into something remarkable.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                id="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
              />
              <small className="error">{errors.firstName}</small>
              <input
                type="text"
                id="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
              <small className="error">{errors.lastName}</small>
            </div>

            <div className="form-row">
              <input
                type="email"
                id="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              <small className="error">{errors.email}</small>
              <input
                type="tel"
                id="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
              <small className="error">{errors.phone}</small>
            </div>

            <div className="form-row full-width">
              <textarea
                id="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              <small className="error">{errors.message}</small>
            </div>

            <div className="success-message">{successMsg}</div>

            <button type="submit">Contact Us Via Email</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
