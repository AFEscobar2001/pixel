// src/components/CatalogFilters.jsx
import { Form, Row, Col } from "react-bootstrap";

export default function CatalogFilters({ q, setQ, genre, setGenre, platform, setPlatform, sort, setSort, genres, platforms, sorts }) {
  return (
    <Form className="mb-3">
      <Row className="g-2">
        <Col md={6}>
          <Form.Control
            placeholder="Buscar por título…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </Col>
        <Col md={2}>
          <Form.Select value={genre} onChange={(e) => setGenre(e.target.value)}>
            {genres.map(g => <option key={g} value={g}>{g}</option>)}
          </Form.Select>
        </Col>
        <Col md={2}>
          <Form.Select value={platform} onChange={(e) => setPlatform(e.target.value)}>
            {platforms.map(p => <option key={p} value={p}>{p}</option>)}
          </Form.Select>
        </Col>
        <Col md={2}>
          <Form.Select value={sort} onChange={(e) => setSort(e.target.value)}>
            {sorts.map(s => <option key={s.v} value={s.v}>{s.label}</option>)}
          </Form.Select>
        </Col>
      </Row>
    </Form>
  );
}
