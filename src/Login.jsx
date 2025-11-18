import React, { useState } from "react";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        // Simple validation
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }
        // Email format validation
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        // Password length validation
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        // Submit logic here
        alert("Login successful!");
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #6e8efb, #a777e3)"
        }}>
            <form
                onSubmit={handleSubmit}
                style={{
                    background: "#fff",
                    padding: "2rem 2.5rem",
                    borderRadius: "1rem",
                    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
                    display: "flex",
                    flexDirection: "column",
                    minWidth: "320px"
                }}
            >
                <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#6e8efb" }}>Login</h2>
                {error && (
                    <div style={{
                        color: "#e74c3c",
                        marginBottom: "1rem",
                        textAlign: "center",
                        fontWeight: "bold"
                    }}>
                        {error}
                    </div>
                )}
                <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    style={{
                        padding: "0.75rem",
                        borderRadius: "0.5rem",
                        border: "1px solid #ccc",
                        marginBottom: "1rem",
                        fontSize: "1rem"
                    }}
                    autoFocus
                />
                <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>Password</label>
                <div style={{ position: "relative", marginBottom: "1.5rem" }}>
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        style={{
                            padding: "0.75rem",
                            borderRadius: "0.5rem",
                            border: "1px solid #ccc",
                            fontSize: "1rem",
                            width: "100%"
                        }}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                            position: "absolute",
                            right: "0.75rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "#6e8efb",
                            fontWeight: "bold"
                        }}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </button>
                </div>
                <button
                    type="submit"
                    style={{
                        background: "linear-gradient(90deg, #6e8efb 0%, #a777e3 100%)",
                        color: "#fff",
                        padding: "0.75rem",
                        border: "none",
                        borderRadius: "0.5rem",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        cursor: "pointer",
                        boxShadow: "0 4px 16px rgba(110, 142, 251, 0.2)"
                    }}
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;