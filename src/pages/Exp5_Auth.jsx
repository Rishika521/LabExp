import { useState } from "react";

function Exp5() {

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValid =
    form.email.length > 0 &&
    form.password.length > 0 &&
    (isLogin || form.username.length > 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(isLogin ? "Logged In Successfully" : "Registered Successfully");
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h2>{isLogin ? "Sign In" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button disabled={!isValid}>
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        <p className="toggle-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign Up" : " Sign In"}
          </span>

        </p>

      </div>

    </div>
  );
}

export default Exp5;
