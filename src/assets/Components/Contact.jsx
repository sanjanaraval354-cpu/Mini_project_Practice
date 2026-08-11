import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validation Function
  const validateForm = () => {
    let newErrors = {};

    // Name
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    // Email
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } 
     else if (
       !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
     ) 
    {
      newErrors.email = "Invalid email address";
    }

    // Mobile
    if (formData.mobile.trim() === "") {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    // Subject
    if (formData.subject.trim() === "") {
      newErrors.subject = "Subject is required";
    }

    // Message
    if (formData.message.trim() === "") {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      alert("Form Submitted Successfully!");
      console.log(formData);
      setErrors({});
      // Reset Form
      setFormData({
        name: "",
        email: "",
        mobile: "",
        subject: "",
        message: "",
      });
    }
  };

  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <form className="contact-form" onSubmit={handleSubmit}>

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        <span className="error">{errors.name}</span>

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <span className="error">{errors.email}</span>

        <label>Mobile Number</label>
        <input
          type="text"
          name="mobile"
          placeholder="Enter your mobile number"
          value={formData.mobile}
          onChange={handleChange}
        />
        <span className="error">{errors.mobile}</span>

        <label>Subject</label>
        <input
          type="text"
          name="subject"
          placeholder="Enter subject"
          value={formData.subject}
          onChange={handleChange}
        />
        <span className="error">{errors.subject}</span>

        <label>Message</label>
        <textarea
          rows="5"
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        <span className="error">{errors.message}</span>

        <button type="submit" className="btn">
          Submit
        </button>

      </form>
    </div>
  );
}

export default Contact;