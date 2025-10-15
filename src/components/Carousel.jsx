import React from "react";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/carousel.css";
import Button from "react-bootstrap/Button";

import blackOps from "../assets/products/black-ops.webp";
import blackMyth from "../assets/products/black-myth-wukong.jpg";
import silksong from "../assets/products/Hollow-Knight-Silksong.png";



const slides = [
  {
    img: blackOps,
    kicker: "FPS",
    title: "Call of Duty®: Black Ops 7",
    desc: "Abraza la locura con las Black Ops más alucinantes de la historia.",
    actions: [
      { label: "RESERVAR", variant: "outline-light" },
    ],
  },
  { img: blackMyth, kicker: "ARPG • NEXT-GEN", title: "Black Myth: Wukong", desc: "Mitos chinos. Combate preciso. Visuales de cine.", actions: [{ label: "Ver más", variant: "primary" }] },
  { img: silksong, kicker: "METROIDVANIA", title: "Hollow Knight: Silksong", desc: "Explora Pharloom con nuevas herramientas y ritmos.", actions: [{ label: "Lista de deseos", variant: "outline-light" }] },
];

export default function HeroCarousel() {
  return (
    <Carousel indicators controls className="hero-carousel">
      {slides.map((s, i) => (
        <Carousel.Item key={i}>
          <div className="slide-hero">
            <div className="hero-left"><img src={s.img} alt={s.title} loading="lazy" /></div>
            <div className="hero-right">
              <div className="hero-content">
                {s.kicker && <div className="kicker">{s.kicker}</div>}
                <h2 className="title">{s.title}</h2>
                <p className="desc">{s.desc}</p>
                <div className="actions">
                  {s.actions.map((a, j) => (
                    <Button key={j} size="lg" variant={a.variant} className="me-2">
                      {a.label} <span className="ms-1">›</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
