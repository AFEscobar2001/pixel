// src/components/auth/LoginForm.jsx
import { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { login } from "../service/auth.js";
import { useAuth } from "../AuthContext.jsx";

export default function LoginForm() {
  const { setAuth } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try { const data = await login(form); setAuth(data); }
    catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  };

  return (
    <Form onSubmit={onSubmit} className="p-3 bg-dark text-white rounded-3">
      <h3 className="mb-3">Iniciar sesión</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" name="email" value={form.email} onChange={onChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Contraseña</Form.Label>
        <Form.Control type="password" name="password" value={form.password} onChange={onChange} required />
      </Form.Group>
      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? <Spinner size="sm" /> : "Entrar"}
      </Button>
    </Form>
  );
}
