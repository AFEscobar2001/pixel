// src/pages/Catalog.jsx
import { useMemo, useState } from "react";
import { Row, Col, Card, Button, Form, Pagination } from "react-bootstrap";

import blackOps from "../assets/products/black-ops.webp";
import blackMyth from "../assets/products/black-myth-wukong.jpg";
import silksong from "../assets/products/Hollow-Knight-Silksong.png";
import eldengRing from "../assets/products/Eldeng-Ring.png";
import gearsOfWar from "../assets/products/gears-of-war.webp";
import godOfWar from "../assets/products/god_of_war_ragnarok.jpg";
import haloInfinite from "../assets/products/halo-infinite.jpg";
import helldivers from "../assets/products/helldivers.jpg";
import noMansSky from "../assets/products/no-mans-sky.jpeg";
import residentEvil4 from "../assets/products/resident-evil-4.jpeg";

// si quieres mostrar también el logo, importa así:
// import pixelArcade from "../assets/products/Pixel-Arcade-Retro.png";

const GAMES = [
  { id: 1,  title: "Black Myth: Wukong",       genre: "ARPG",         platform: "PC",   price: 59.99, cover: blackMyth,          rating: 4.7 },
  { id: 2,  title: "Call of Duty: Black Ops 7", genre: "FPS",          platform: "PC",   price: 69.99, cover: blackOps,           rating: 4.3 },
  { id: 3,  title: "Hollow Knight: Silksong",  genre: "Metroidvania", platform: "PC",   price: 39.99, cover: silksong,           rating: 4.9 },
  { id: 4,  title: "Elden Ring",               genre: "RPG",          platform: "PC",   price: 59.99, cover: eldengRing,         rating: 4.9 },
  { id: 5,  title: "Gears of War",             genre: "TPS",          platform: "Xbox", price: 49.99, cover: gearsOfWar,         rating: 4.4 },
  { id: 6,  title: "God of War Ragnarök",      genre: "Acción",       platform: "PS",   price: 69.99, cover: godOfWar,           rating: 4.8 },
  { id: 7,  title: "Halo Infinite",            genre: "FPS",          platform: "Xbox", price: 59.99, cover: haloInfinite,       rating: 4.1 },
  { id: 8,  title: "Helldivers",               genre: "Coop Shooter", platform: "PS",   price: 39.99, cover: helldivers,         rating: 4.2 },
  { id: 9,  title: "No Man's Sky",             genre: "Aventura",     platform: "PC",   price: 29.99, cover: noMansSky,          rating: 4.0 },
  { id:11,  title: "Resident Evil 4",          genre: "Survival",     platform: "PC",   price: 59.99, cover: residentEvil4,      rating: 4.6 },
];

const GENRES = ["Todos", "ARPG", "FPS", "Metroidvania", "RPG", "Aventura", "Acción", "TPS", "Coop Shooter", "Survival"];
const PLATFORMS = ["Todas", "PC", "PlayStation", "Xbox", "PS"];
const SORTS = [
  { v: "relevance", label: "Relevancia" },
  { v: "price_asc", label: "Precio ↑" },
  { v: "price_desc", label: "Precio ↓" },
  { v: "rating_desc", label: "Rating ↓" },
  { v: "title_asc", label: "Título A–Z" },
];

const PAGE_SIZE = 8;

export default function Catalog() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Todos");
  const [platform, setPlatform] = useState("Todas");
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = GAMES.filter(g =>
      g.title.toLowerCase().includes(q.toLowerCase()) &&
      (genre === "Todos" || g.genre === genre) &&
      (platform === "Todas" || g.platform === platform)
    );
    switch (sort) {
      case "price_asc":  list.sort((a,b)=>a.price-b.price); break;
      case "price_desc": list.sort((a,b)=>b.price-a.price); break;
      case "rating_desc":list.sort((a,b)=>b.rating-a.rating); break;
      case "title_asc":  list.sort((a,b)=>a.title.localeCompare(b.title)); break;
      default: break;
    }
    return list;
  }, [q, genre, platform, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);
  const reset = (fn)=>(v)=>{ setPage(1); fn(v); };

  return (
    <div className="text-white">
      <h2 className="mb-3">Catálogo</h2>

      <Form className="mb-3" onSubmit={(e)=>e.preventDefault()}>
        <Row className="g-2 align-items-end">
          <Col md={6}>
            <Form.Group>
              <Form.Label className="text-white-50 small">Buscar</Form.Label>
              <Form.Control placeholder="Buscar por título…" value={q} onChange={(e)=>reset(setQ)(e.target.value)} />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group>
              <Form.Label className="text-white-50 small">Género</Form.Label>
              <Form.Select value={genre} onChange={(e)=>reset(setGenre)(e.target.value)}>
                {GENRES.map(g=> <option key={g} value={g}>{g}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group>
              <Form.Label className="text-white-50 small">Plataforma</Form.Label>
              <Form.Select value={platform} onChange={(e)=>reset(setPlatform)(e.target.value)}>
                {PLATFORMS.map(p=> <option key={p} value={p}>{p}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={2}>
            <Form.Group>
              <Form.Label className="text-white-50 small">Ordenar</Form.Label>
              <Form.Select value={sort} onChange={(e)=>reset(setSort)(e.target.value)}>
                {SORTS.map(s=> <option key={s.v} value={s.v}>{s.label}</option>)}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </Form>

      <Row className="g-3">
        {current.map(g => (
          <Col key={g.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="bg-dark text-white h-100 shadow-sm">
              <Card.Img src={g.cover} alt={g.title} style={{ height: 180, objectFit: "cover" }} />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6 mb-1">{g.title}</Card.Title>
                <div className="text-white-50 small mb-2">{g.genre} • {g.platform}</div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">${g.price.toFixed(2)}</span>
                  <Button variant="outline-light" size="sm">Detalles</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
        {current.length === 0 && <Col><div className="text-white-50">Sin resultados.</div></Col>}
      </Row>

      <div className="d-flex justify-content-center mt-3">
        <Pagination>
          <Pagination.Prev disabled={page===1} onClick={()=>setPage(p=>p-1)} />
          {[...Array(pageCount)].map((_,i)=>(
            <Pagination.Item key={i} active={page===i+1} onClick={()=>setPage(i+1)}>
              {i+1}
            </Pagination.Item>
          ))}
          <Pagination.Next disabled={page===pageCount} onClick={()=>setPage(p=>p+1)} />
        </Pagination>
      </div>
    </div>
  );
}
