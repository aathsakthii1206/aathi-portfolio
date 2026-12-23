const marqueeItems = [
  "FULL-STACK WEB",
  "AI & ML ENGINEERING",
  "AFTER EFFECTS VFX",
  "MOTION GRAPHICS",
  "ESP32 & IOT SYSTEMS",
  "PREMIERE PRO",
  "DAVINCI RESOLVE",
  "RESTFUL APIS",
];

export default function KineticMarquee() {
  return (
    <div className="vfx-marquee-wrap" aria-hidden="true">
      <div className="vfx-marquee-track">
        {[...marqueeItems, ...marqueeItems].map((text, idx) => (
          <span key={idx} className="vfx-marquee-item">
            {text}
            <em className="vfx-marquee-sep">✦</em>
          </span>
        ))}
      </div>
    </div>
  );
}