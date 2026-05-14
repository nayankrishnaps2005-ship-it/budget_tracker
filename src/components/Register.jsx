import { useState } from "react";

function Register({ setShowLogin }) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  function handleRegister(e) {

    e.preventDefault();

    const user = {
      username,
      password,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("Registration Successful");

    setShowLogin(true);
  }

  return (
    <div className="auth-container">

      <form
        onSubmit={handleRegister}
        className="auth-form"
      >

        <h2>Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Register
        </button>

        <p>
          Already have account?
          <span
            onClick={() =>
              setShowLogin(true)
            }
          >
            Login
          </span>
        </p>

      </form>

    </div>
  );
}

export default Register;