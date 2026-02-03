// Component-type default visual styles (Must match Canvas.js)
const typeStyles = {
  navbar: { background: "#111827", color: "#fff", padding: "14px 22px", radius: 0 },
  hero: { background: "linear-gradient(135deg,#0ea5e9,#2563eb)", color: "#fff", padding: "60px 30px", fontSize: 36 },
  card: { background: "#fff", color: "#111", padding: "24px", radius: 8, shadow: true },
  tabs: { background: "#ef4444", color: "#fff", padding: "26px" },
  footer: { background: "#0b1220", color: "#fff", padding: "36px", fontSize: 18 },
  carousel: { background: "#6d28d9", color: "#fff", padding: "40px" },
  sidebar: { background: "#f8fafc", color: "#111", padding: "30px" },
  button: { background: "linear-gradient(90deg,#06b6d4,#3b82f6)", color: "#fff", padding: "12px 20px" },
};

export function generateExportHTML(components) {
  const blocks = components.map((b) => {
    const p = b.props || {};
    const ts = typeStyles[b.type] || {};
    
    // Merge props with typeStyles defaults
    const bg = p.bg || ts.background;
    const color = p.color || ts.color;
    const padding = p.padding ? `${p.padding}px` : ts.padding;
    const fontSize = p.size ? `${p.size}px` : (ts.fontSize ? `${ts.fontSize}px` : undefined);
    const radius = p.radius !== undefined ? `${p.radius}px` : (ts.radius !== undefined ? `${ts.radius}px` : "0px");
    const shadow = p.shadow || ts.shadow ? "box-shadow:0 10px 25px rgba(0,0,0,0.08)" : "";
    
    const width = p.width || "100%";

    const style = [
      `width:${width}`,
      `flex-shrink:0`,
      `background:${bg}`,
      `color:${color}`,
      fontSize ? `font-size:${fontSize}` : "",
      `text-align:${p.align}`,
      `font-family:${p.font}`,
      `padding:${padding}`,
      `border-radius:${radius}`,
      shadow,
    ].filter(Boolean).join(";");

    if (b.type === "image") {
      return `<div style="${style}"><img src="${p.src}" style="max-width:100%;border-radius:${radius}"/></div>`;
    }

    // special structural types (navbar/footer/hero)
    if (b.type === "navbar") {
      const links = p.links?.map(l => `<span>${l}</span>`).join("") || "<span>Home</span><span>About</span><span>Contact</span>";
      return `<nav style="${style}"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:bold;font-size:20px">${p.text || "LOGO"}</div><div style="display:flex;gap:16px">${links}</div></div></nav>`;
    }

    if (b.type === "hero") {
      return `<section style="${style}"><h1 style="margin:0">${p.text}</h1><p style="opacity:.9">${p.subtitle || "A short punchy sub-heading describing your product or service."}</p><button class="demo-cta" style="margin-top:20px">${p.buttonText || "Get Started"}</button></section>`;
    }

    if (b.type === "footer") {
       const links = p.links?.map(l => `<li>${l}</li>`).join("") || "<li>Terms</li><li>Privacy</li><li>Contact</li>";
      return `<footer style="${style}"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:20px"><div><h4>${p.text}</h4><p>© ${new Date().getFullYear()}</p></div><div><h4>Links</h4><ul style="list-style:none;padding:0;margin:0">${links}</ul></div></div></footer>`;
    }

    // Video
    if (b.type === "video") {
       return `<div style="${style};text-align:center"><video controls src="${p.videoSrc}" style="width:100%;border-radius:${radius}"></video><p>${p.text || "Video Player"}</p></div>`;
    }
    
    // Testimonials
    if (b.type === "testimonials") {
       return `<div style="${style};display:grid;grid-template-columns:1fr 1fr;gap:20px">
         <div style="background:rgba(255,255,255,0.1);padding:20px;border-radius:8px"><p style="font-style:italic">"${p.testimonial1}"</p><div style="font-weight:bold;margin-top:10px">- ${p.author1}</div></div>
         <div style="background:rgba(255,255,255,0.1);padding:20px;border-radius:8px"><p style="font-style:italic">"${p.testimonial2}"</p><div style="font-weight:bold;margin-top:10px">- ${p.author2}</div></div>
       </div>`;
    }

    // Pricing
    if (b.type === "pricing") {
       const plans = [1,2,3].map(n => `
         <div style="background:#fff;color:#333;padding:20px;border-radius:8px;flex:1;text-align:center;min-width:200px">
           <h4>${p[`priceTitle${n}`]}</h4><h2 style="margin:10px 0">${p[`priceCost${n}`]}</h2><button class="demo-cta">Select</button>
         </div>`).join("");
       return `<div style="${style};display:flex;gap:20px;justify-content:center;flex-wrap:wrap">${plans}</div>`;
    }

    // Contact
    if (b.type === "contact") {
       return `<div style="${style};max-width:400px;margin:0 auto"><h3>${p.contactTitle}</h3><form style="display:flex;flex-direction:column;gap:10px"><input placeholder="Name" style="padding:10px;border-radius:4px;border:1px solid #ccc"><input placeholder="Email" style="padding:10px;border-radius:4px;border:1px solid #ccc"><textarea placeholder="Message" rows="4" style="padding:10px;border-radius:4px;border:1px solid #ccc"></textarea><button class="demo-cta">${p.contactBtn}</button></form></div>`;
    }

    // FAQ
    if (b.type === "faq") {
       const items = p.faqQuestions?.map((q, i) => `
         <div style="background:rgba(255,255,255,0.8);padding:16px;border-radius:8px">
           <h4 style="margin:0 0 8px 0;color:#2563eb">${q}</h4><p style="margin:0;opacity:0.8">${p.faqAnswers?.[i]}</p>
         </div>`).join("");
       return `<div style="${style};display:flex;flex-direction:column;gap:16px">${items}</div>`;
    }

    // Features
    if (b.type === "features") {
       const items = [1,2,3].map(n => `
         <div style="text-align:center;padding:20px"><div style="font-size:30px;margin-bottom:10px">⚡</div><h4 style="margin:10px 0">${p[`featureTitle${n}`]}</h4><p style="opacity:0.8">${p[`featureDesc${n}`]}</p></div>
       `).join("");
       return `<div style="${style};display:grid;grid-template-columns:repeat(3, 1fr);gap:20px">${items}</div>`;
    }

    // Team
    if (b.type === "team") {
       const items = [1,2,3].map(n => `
         <div style="text-align:center"><div style="width:80px;height:80px;background:#ccc;border-radius:50%;margin:0 auto 10px"></div><h4 style="margin:0">${p[`teamName${n}`]}</h4><p style="margin:0;opacity:0.7;font-size:14px">${p[`teamRole${n}`]}</p></div>
       `).join("");
       return `<div style="${style};display:flex;gap:30px;justify-content:center;flex-wrap:wrap">${items}</div>`;
    }

    return `<div style="${style}"><h3 style="margin:0">${p.text}</h3></div>`;
  });

  const css = generateCSS();
  const js = generateJS(components);

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Your Exported Website</title>
  <style>${css}</style>
</head>
<body>
  <main id="content">
    ${blocks.join("\n")}
  </main>
  <script>${js}</script>
</body>
</html>`;
}

export function generateCSS() {
  return `:root {
  --bg-dark: #050505;
  --text-main: #e5e5e5;
  --font-main: 'Inter', system-ui, sans-serif;
  --accent-primary: #d4af37;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: var(--font-main);
  background-color: var(--bg-dark);
  color: var(--text-main);
}
#content {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  min-height: 100vh;
}
nav { background: #111; color: #fff; padding: 20px; }
.demo-cta {
  background: linear-gradient(90deg, #d4af37, #facc15);
  color: #000;
  border: none;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.2s;
}
.demo-cta:hover { transform: scale(1.05); }
/* Generated features */
.hidden { display: none; }
h1, h2, h3, h4 { color: #fff; margin-top: 0; }
p { color: #a3a3a3; line-height: 1.6; }
`;
}

export function generateJS(components) {
  return `
document.addEventListener("DOMContentLoaded", () => {
  console.log("Website loaded successfully");

  // Mobile Menu Toggle (if navbar exists)
  const nav = document.querySelector("nav");
  if(nav) {
    // Logic for mobile menu would go here
  }

  // Button Interactions
  const buttons = document.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Button clicked!");
    });
  });

  // Carousel Logic
  const carousels = document.querySelectorAll(".carousel");
  // Basic carousel placeholder logic
});
`;
}
