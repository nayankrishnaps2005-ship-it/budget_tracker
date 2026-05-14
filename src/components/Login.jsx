import { useState } from "react";

function Login({
  setIsLoggedIn,
  setShowLogin,
}) {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  function handleLogin(e) {

    e.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (
      savedUser &&
      username === savedUser.username &&
      password === savedUser.password
    ) {

      setIsLoggedIn(true);
    }

    else {
      alert("Invalid Credentials");
    }
  }

  return (
    <div className="auth-container">

      <form
        onSubmit={handleLogin}
        className="auth-form"
      >

        <h2>Login</h2>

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
          Login
        </button>

        <p>
          No account?
          <span
            onClick={() =>
              setShowLogin(false)
            }
          >
            Register
          </span>
        </p>

      </form>

    </div>
  );
}

export default Login;