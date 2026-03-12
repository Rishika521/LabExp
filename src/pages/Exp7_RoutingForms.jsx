import { useState } from "react";

function Exp7() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name required";
    if (!form.email.includes("@")) err.email = "Valid email required";
    if (!form.message) err.message = "Message required";

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form Submitted");
    }
  };

  return (
    <div className="contact-container">

      <div className="contact-card">

        <h2>Contact Form</h2>

        <form onSubmit={handleSubmit} className="contact-form">

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />
          <p className="error">{errors.name}</p>

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>

          <textarea
            name="message"
            placeholder="Message"
            onChange={handleChange}
          />

          <p className="error">{errors.message}</p>

          <button type="submit">Submit</button>

        </form>

      </div>

    </div>
  );
}

export default Exp7;
