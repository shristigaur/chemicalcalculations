import React, { useState } from "react";

const Signup = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
        setSuccess("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.password || !form.confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }
        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        // Simulate successful signup
        setSuccess("Signup successful!");
        setForm({
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
        });
    };

    return (
        <div style={styles.container}>
            <form style={styles.form} onSubmit={handleSubmit}>
                <h2 style={styles.title}>Create Account</h2>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Name</label>
                    <input
                        style={styles.input}
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        autoComplete="off"
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Email</label>
                    <input
                        style={styles.input}
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="off"
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Password</label>
                    <input
                        style={styles.input}
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        autoComplete="new-password"
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Confirm Password</label>
                    <input
                        style={styles.input}
                        type="password"
                        name="confirmPassword"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        autoComplete="new-password"
                    />
                </div>
                {error && <div style={styles.error}>{error}</div>}
                {success && <div style={styles.success}>{success}</div>}
                <button style={styles.button} type="submit">
                    Sign Up
                </button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #6e8efb, #a777e3)",
    },
    form: {
        background: "#fff",
        padding: "2.5rem 2rem",
        borderRadius: "1rem",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
        width: "100%",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
    },
    title: {
        textAlign: "center",
        marginBottom: "1rem",
        color: "#6e8efb",
        fontWeight: "700",
        letterSpacing: "1px",
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "0.3rem",
    },
    label: {
        fontWeight: "500",
        color: "#555",
        marginBottom: "0.2rem",
    },
    input: {
        padding: "0.7rem",
        borderRadius: "0.5rem",
        border: "1px solid #ddd",
        fontSize: "1rem",
        outline: "none",
        transition: "border 0.2s",
    },
    button: {
        padding: "0.8rem",
        borderRadius: "0.5rem",
        border: "none",
        background: "linear-gradient(135deg, #6e8efb, #a777e3)",
        color: "#fff",
        fontWeight: "600",
        fontSize: "1.1rem",
        cursor: "pointer",
        boxShadow: "0 4px 16px 0 rgba(31, 38, 135, 0.1)",
        marginTop: "0.5rem",
        transition: "background 0.2s",
    },
    error: {
        color: "#e74c3c",
        background: "#fdecea",
        padding: "0.5rem",
        borderRadius: "0.3rem",
        textAlign: "center",
        fontSize: "0.95rem",
    },
    success: {
        color: "#27ae60",
        background: "#eafaf1",
        padding: "0.5rem",
        borderRadius: "0.3rem",
        textAlign: "center",
        fontSize: "0.95rem",
    },
};

export default Signup;