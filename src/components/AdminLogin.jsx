import React, { useEffect, useState } from "react";
import AdminTable from "./AdminTable";

const LOGIN_EXPIRY_TIME = 30 * 60 * 1000; // ⏱️ 30 minutes

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState("");

  // ✅ CHECK LOGIN ON PAGE LOAD
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const loginTime = localStorage.getItem("loginTime");

    if (loggedIn && loginTime) {
      const currentTime = new Date().getTime();

      if (currentTime - loginTime < LOGIN_EXPIRY_TIME) {
        setIsLoggedIn(true);
      } else {
        // ⛔ session expired
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("loginTime");
      }
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    // STATIC CREDENTIALS
    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setError("");

      // ✅ SAVE TO LOCAL STORAGE
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("loginTime", new Date().getTime());
    } else {
      setError("Invalid username or password");
    }
  };

  // ✅ OPTIONAL LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loginTime");
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return <AdminTable logout={handleLogout} />;
  }


  

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleLogin}>
        <h2>Admin Login</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
  },
  form: {
    background: "#fff",
    padding: "30px",
    width: "40%",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    border: "1px solid #eee",
    height: "50px",
    background: "#f9f9f9",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#00a6a6",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default AdminLogin;
