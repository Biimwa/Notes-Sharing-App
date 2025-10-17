import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../hooks/useAuth";
import { Book } from "lucide-react";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import type { RegisterForm } from "../types";
import "../styles/RegisterPage.css"; // ✅ Import the CSS

export const RegisterPage: React.FC = () => {
  const [form, setForm] = useState<RegisterForm>({ username: "", password: "" });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Partial<RegisterForm & { confirmPassword?: string }>>({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const newErrors: Partial<RegisterForm & { confirmPassword?: string }> = {};
    if (!form.username.trim()) newErrors.username = "Username is required";
    if (form.username.length < 3) newErrors.username = "Username must be at least 3 characters";
    if (!form.password) newErrors.password = "Password is required";
    if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (form.password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form);
      navigate("/notes");
    } catch (error: any) {
      setErrors({ username: error.response?.data?.detail || "Registration failed" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="register-card"
      >
        <div className="register-logo">
          <Book />
          <span>NotesApp</span>
        </div>

        <h1>Create Account</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-input">
            <Input
              label="Username"
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              error={errors.username}
              placeholder="Choose a username"
            />
            {errors.username && <div className="error">{errors.username}</div>}
          </div>

          <div className="form-input">
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
              placeholder="Create a password"
            />
            {errors.password && <div className="error">{errors.password}</div>}
          </div>

          <div className="form-input">
            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
          </div>

          <Button type="submit" loading={loading}>
            Create Account
          </Button>
        </form>

        <p className="footer-text">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
};
