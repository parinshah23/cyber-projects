import { useState } from "react";

function App() {
  const [users, setUsers] = useState([]); // stores { username, password, phone }
  const [currentUser, setCurrentUser] = useState(null);
  const [step, setStep] = useState("register");

  const [regData, setRegData] = useState({ username: "", password: "", phone: "" });
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [otp, setOtp] = useState("");
  const [inputOtp, setInputOtp] = useState("");

  // Register New User
  const handleRegister = () => {
    const { username, password, phone } = regData;
    if (!username || !password || !phone) return alert("Please fill all fields");
    const existing = users.find((u) => u.username === username);
    if (existing) return alert("Username already exists");

    setUsers([...users, { username, password, phone }]);
    alert("Registered successfully. Please log in.");
    setStep("login");
  };

  // Login Step
  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === loginData.username && u.password === loginData.password
    );
    if (!user) return alert("Invalid credentials");

    setCurrentUser(user);
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtp(generatedOtp);

    // Simulate OTP sending
    alert(`OTP sent to ${user.phone}: ${generatedOtp}`);
    setStep("otp");
  };

  // OTP Check
  const handleOtpVerify = () => {
    if (inputOtp === otp) {
      alert("✅ Login successful with 2FA!");
      setStep("success");
    } else {
      alert("❌ Incorrect OTP");
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "2rem", maxWidth: "400px", margin: "auto" }}>
      <h1>🔐 2FA Auth System</h1>

      {step === "register" && (
        <div>
          <h2>Register</h2>
          <input
            type="text"
            placeholder="Username"
            value={regData.username}
            onChange={(e) => setRegData({ ...regData, username: e.target.value })}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={regData.password}
            onChange={(e) => setRegData({ ...regData, password: e.target.value })}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            value={regData.phone}
            onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <button onClick={handleRegister} style={{ padding: "0.5rem 1rem" }}>
            Register
          </button>
        </div>
      )}

      {step === "login" && (
        <div>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={loginData.username}
            onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <button onClick={handleLogin} style={{ padding: "0.5rem 1rem" }}>
            Login
          </button>
        </div>
      )}

      {step === "otp" && (
        <div>
          <h2>Enter OTP</h2>
          <input
            type="text"
            placeholder="Enter OTP"
            value={inputOtp}
            onChange={(e) => setInputOtp(e.target.value)}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.5rem" }}
          />
          <button onClick={handleOtpVerify} style={{ padding: "0.5rem 1rem" }}>
            Verify
          </button>
        </div>
      )}

      {step === "success" && (
        <div>
          <h2 style={{ color: "green" }}>🎉 You’re logged in with 2FA!</h2>
          <p>Welcome, {currentUser.username}</p>
        </div>
      )}

      {step !== "register" && step !== "success" && (
        <p style={{ marginTop: "1rem" }}>
          Don’t have an account?{" "}
          <button onClick={() => setStep("register")} style={{ padding: "0.2rem 0.5rem" }}>
            Register here
          </button>
        </p>
      )}
    </div>
  );
}

export default App;
