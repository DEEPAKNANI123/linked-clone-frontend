import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Login error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="w-full max-w-md p-8 bg-white rounded-2xl shadow" onSubmit={submit}>
        <h2 className="text-2xl font-semibold mb-4 text-blue-600">Welcome back</h2>
        <input required placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full mb-3 p-3 border rounded"/>
        <input required type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full mb-4 p-3 border rounded"/>
        <button className="w-full py-2 rounded text-white bg-blue-600">Log in</button>
      </form>
    </div>
  );
}
