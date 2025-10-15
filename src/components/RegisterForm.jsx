// src/components/auth/RegisterForm.jsx
import { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { register } from "../service/auth.js";
import { useAuth } from "../AuthContext.jsx";

export default function RegisterForm() {
  const { setAuth } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState(""); const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault(); setErr(""); setLoading(true);
    try { const data = await register(form); setAuth(data); }
    catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  };

  return (
    <Form onSubmit={onSubmit} className="p-3 bg-dark text-white rounded-3">
      <h3 className="mb-3">Crear cuenta</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control name="name" value={form.name} onChange={onChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" name="email" value={form.email} onChange={onChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Contraseña</Form.Label>
        <Form.Control type="password" name="password" minLength={6} value={form.password} onChange={onChange} required />
        <Form.Text>6+ caracteres.</Form.Text>
      </Form.Group>
      <Button type="submit" variant="success" disabled={loading}>
        {loading ? <Spinner size="sm" /> : "Registrarse"}
      </Button>
    </Form>
  );
}
