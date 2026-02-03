// import React from "react";

// /**
//  * Canvas renders each block with specialized visual styles per type.
//  * The styles are derived from block.props but also have per-type
//  * overrides to make them look distinct and realistic.
//  */

// const typeStyles = {
//   navbar: { background: "#111827", color: "#fff", padding: "14px 22px", radius: 0, textTransform: "none" },
//   hero: { background: "linear-gradient(135deg,#0ea5e9,#2563eb)", color: "#fff", padding: "60px 30px", fontSize: 36 },
//   card: { background: "#fff", color: "#111", padding: "24px", radius: 8, shadow: true },
//   tabs: { background: "#ef4444", color: "#fff", padding: "26px" },
//   footer: { background: "#0b1220", color: "#fff", padding: "36px", fontSize: 18 },
//   carousel: { background: "#6d28d9", color: "#fff", padding: "40px" },
//   sidebar: { background: "#f8fafc", color: "#111", padding: "30px" },
//   button: { background: "linear-gradient(90deg,#06b6d4,#3b82f6)", color: "#fff", padding: "12px 20px" },
// };

// export default function Canvas({ blocks, select, remove, selectedIndex }) {
//   return (
//     <main className="canvas">
//       <h2 className="canvas-title">Canvas</h2>

//       <div className="canvas-body">
//         {blocks.map((b, i) => {
//           const p = b.props || {};
//           const ts = typeStyles[b.type] || {};
//           const background = ts.background || p.bg;
//           const color = ts.color || p.color;
//           const padding = ts.padding || `${p.padding}px`;
//           const fontSize = ts.fontSize || (p.size ? `${p.size}px` : undefined);
//           const borderRadius = ts.radius !== undefined ? `${ts.radius}px` : `${p.radius}px`;
//           const boxShadow = p.shadow || ts.shadow ? "0 10px 25px rgba(0,0,0,0.08)" : "none";
//           const fontFamily = p.font || "Arial";

//           return (
//             <section
//               key={b.id}
//               className={`canvas-block ${selectedIndex === i ? "active" : ""}`}
//               style={{
//                 background,
//                 color,
//                 padding,
//                 fontSize,
//                 borderRadius,
//                 boxShadow,
//                 textAlign: p.align,
//                 fontFamily,
//                 position: "relative",
//                 marginBottom: 18,
//               }}
//               onClick={() => select(i)}
//             >
//               {/* render specific UI per type (real-looking) */}
//               {b.type === "navbar" && (
//                 <div className="nav-layout">
//                   <div className="logo">LOGO</div>
//                   <div className="nav-links">
//                     <span>Home</span>
//                     <span>About</span>
//                     <span>Contact</span>
//                   </div>
//                 </div>
//               )}

//               {b.type === "hero" && (
//                 <>
//                   <h1 style={{ margin: 0, fontSize: fontSize || 36 }}>{p.text}</h1>
//                   <p style={{ opacity: 0.9, marginTop: 8 }}>A short, punchy sub-heading describing your product or service.</p>
//                   <div style={{ marginTop: 14 }}>
//                     <button className="demo-cta">Get Started</button>
//                   </div>
//                 </>
//               )}

//               {b.type === "card" && (
//                 <div>
//                   <h3 style={{ margin: 0 }}>{p.text}</h3>
//                   <p style={{ marginTop: 8, color: "#6b7280" }}>Card description to explain details.</p>
//                 </div>
//               )}

//               {b.type === "tabs" && (
//                 <div style={{ textAlign: "center" }}>
//                   <h3 style={{ margin: 0 }}>{p.text}</h3>
//                 </div>
//               )}

//               {b.type === "footer" && (
//                 <div style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
//                   <div>
//                     <h4 style={{ margin: 0 }}>{p.text}</h4>
//                     <p style={{ opacity: 0.9, marginTop: 6 }}>© {new Date().getFullYear()} Your Company</p>
//                   </div>
//                   <div style={{ minWidth: 200 }}>
//                     <h4 style={{ margin: 0 }}>Links</h4>
//                     <ul style={{ marginTop: 8 }}>
//                       <li>Terms</li>
//                       <li>Privacy</li>
//                       <li>Contact</li>
//                     </ul>
//                   </div>
//                 </div>
//               )}

//               {b.type === "carousel" && (
//                 <div style={{ textAlign: "center" }}>
//                   <h3 style={{ margin: 0 }}>{p.text}</h3>
//                   <div className="carousel-dots">● ● ●</div>
//                 </div>
//               )}

//               {["input", "checkbox", "radio", "select", "button"].includes(b.type) && (
//                 <div>
//                   {b.type === "input" && <input placeholder={p.text} style={{ padding: 10, width: "60%" }} />}
//                   {b.type === "checkbox" && <label><input type="checkbox" /> {p.text}</label>}
//                   {b.type === "radio" && <label><input type="radio" name="r" /> {p.text}</label>}
//                   {b.type === "select" && <select><option>{p.text}</option></select>}
//                   {b.type === "button" && <button className="demo-cta small">{p.text}</button>}
//                 </div>
//               )}

//               {/* images */}
//               {b.type === "image" && p.src && <img src={p.src} alt="" style={{ maxWidth: "100%", borderRadius: 8 }} />}

//               {/* default / unknown */}
//               {["navbar","hero","card","tabs","footer","carousel","image","button","input"].indexOf(b.type) === -1 && (
//                 <div><h3 style={{ margin: 0 }}>{p.text}</h3></div>
//               )}

//               {/* delete button */}
//               <button
//                 className="block-delete"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   remove(i);
//                 }}
//               >
//                 ✖
//               </button>
//             </section>
//           );
//         })}
//       </div>
//     </main>
//   );
// }

import React from "react";

// Component-type default visual styles
const typeStyles = {
  navbar: {
    background: "#111827",
    color: "#fff",
    padding: "14px 22px",
    radius: 0,
  },
  hero: {
    background: "linear-gradient(135deg,#0ea5e9,#2563eb)",
    color: "#fff",
    padding: "60px 30px",
    fontSize: 36,
  },
  card: {
    background: "#fff",
    color: "#111",
    padding: "24px",
    radius: 8,
    shadow: true,
  },
  tabs: { background: "#ef4444", color: "#fff", padding: "26px" },
  footer: {
    background: "#0b1220",
    color: "#fff",
    padding: "36px",
    fontSize: 18,
  },
  carousel: { background: "#6d28d9", color: "#fff", padding: "40px" },
  sidebar: { background: "#f8fafc", color: "#111", padding: "30px" },
  button: {
    background: "linear-gradient(90deg,#06b6d4,#3b82f6)",
    color: "#fff",
    padding: "12px 20px",
  },
};

export default function Canvas({ blocks, select, remove, moveBlock, reorderBlock, selectedIndex, undo, clearAll, canUndo, preview }) {
  const [device, setDevice] = React.useState("desktop");

  const getWidth = () => {
    if (device === "mobile") return "375px";
    if (device === "tablet") return "768px";
    return "100%";
  }

  return (
    <main className="canvas">
      {!preview && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", maxWidth: 1000, marginBottom: 10 }}>
          <h2 className="canvas-title" style={{ margin: 0 }}>Canvas</h2>
          
          {/* Responsive Controls */}
          <div style={{ display: "flex", gap: 8, background: "var(--bg-panel)", padding: 4, borderRadius: 8, border: "1px solid var(--border-color)" }}>
             <button 
               onClick={() => setDevice("desktop")} 
               style={{ padding: "4px 8px", background: device === "desktop" ? "var(--primary)" : "transparent", color: device === "desktop" ? "#fff" : "var(--text-muted)", border: "none", borderRadius: 4, cursor: "pointer" }}
               title="Desktop"
             >
               💻
             </button>
             <button 
               onClick={() => setDevice("tablet")} 
               style={{ padding: "4px 8px", background: device === "tablet" ? "var(--primary)" : "transparent", color: device === "tablet" ? "#fff" : "var(--text-muted)", border: "none", borderRadius: 4, cursor: "pointer" }}
               title="Tablet"
             >
               📱
             </button>
             <button 
               onClick={() => setDevice("mobile")} 
               style={{ padding: "4px 8px", background: device === "mobile" ? "var(--primary)" : "transparent", color: device === "mobile" ? "#fff" : "var(--text-muted)", border: "none", borderRadius: 4, cursor: "pointer" }}
               title="Mobile"
             >
               📲
             </button>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
             <button 
               onClick={undo} 
               disabled={!canUndo}
               style={{ 
                 padding: "6px 12px", 
                 borderRadius: 4, 
                 border: "1px solid var(--border-color)", 
                 background: "var(--bg-panel)",
                 color: "var(--text-main)",
                 opacity: canUndo ? 1 : 0.5,
                 cursor: canUndo ? "pointer" : "default"
               }}
             >
               ↩ Undo
             </button>
             <button 
               onClick={clearAll}
               style={{ 
                 padding: "6px 12px", 
                 borderRadius: 4, 
                 border: "1px solid #ef4444", 
                 background: "#ef4444",
                 color: "#fff",
                 cursor: "pointer"
               }}
             >
               🗑 Clear All
             </button>
          </div>
        </div>
      )}

      <div 
        className="canvas-body" 
        style={{ 
          maxWidth: preview ? "100%" : getWidth(), 
          transition: "max-width 0.3s ease",
          width: "100%",
          display: "flex",
          flexWrap: "wrap",
          alignContent: "flex-start"
        }}
      >
        {blocks.length === 0 && !preview && (
          <div style={{ padding: 40, width: "100%", textAlign: "center", opacity: 0.5 }}>
             Start by adding components from the sidebar...
          </div>
        )}
        {blocks.map((b, i) => {
          const p = b.props || {};
          const ts = typeStyles[b.type] || {};

          return (
            <section
              key={b.id}
              className={`canvas-block ${selectedIndex === i ? "active" : ""}`}
              style={{
                background: p.bg || ts.background,
                color: p.color || ts.color,
                padding: p.padding ? `${p.padding}px` : ts.padding,
                fontSize: p.size ? `${p.size}px` : ts.fontSize,
                borderRadius:
                  p.radius !== undefined
                    ? `${p.radius}px`
                    : ts.radius !== undefined
                    ? `${ts.radius}px`
                    : "0px",
                boxShadow:
                  p.shadow
                    ? "0 10px 25px rgba(0,0,0,0.08)"
                    : ts.shadow
                    ? "0 10px 25px rgba(0,0,0,0.08)"
                    : "none",
                textAlign: p.align,
                fontFamily: p.font,
                marginBottom: 18,
                position: "relative",
                width: p.width || "100%", // Support Drag & Drop / Layout Width
                flexShrink: 0,
              }}
              onClick={() => !preview && select(i)}
              // Drag & Drop Handlers
              draggable={!preview}
              onDragStart={(e) => {
                if (preview) return;
                e.dataTransfer.setData("text/plain", i);
                e.dataTransfer.effectAllowed = "move";
              }}
              onDragOver={(e) => {
                e.preventDefault(); // allow dropping
                e.dataTransfer.dropEffect = "move";
              }}
              onDrop={(e) => {
                e.preventDefault();
                const fromIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
                if (!isNaN(fromIndex) && fromIndex !== i) {
                   reorderBlock(fromIndex, i);
                }
              }}
            >
              {/* Navbar */}
              {b.type === "navbar" && (
                <div className="nav-layout">
                  <div className="logo">{p.text}</div>
                  <div className="nav-links">
                    {p.links?.map((l, idx) => (
                      <span key={idx}>{l}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Hero */}
              {b.type === "hero" && (
                <>
                  <h1>{p.text}</h1>
                  <p>{p.subtitle}</p>
                  <button className="demo-cta">{p.buttonText}</button>
                </>
              )}

              {/* Card */}
              {b.type === "card" && (
                <>
                  <h3>{p.text}</h3>
                  <p style={{ marginTop: 8, opacity: 0.8 }}>{p.subtitle}</p>
                </>
              )}

              {/* Tabs */}
              {b.type === "tabs" && (
                 <div style={{ textAlign: "center" }}>
                   <h3>{p.text}</h3>
                   <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 10 }}>
                     {(p.tabs || ["Tab 1", "Tab 2", "Tab 3"]).map((t, idx) => (
                       <button key={idx} style={{ padding: "8px 16px", background: "rgba(255,255,255,0.2)", border: "none", color: "inherit", borderRadius: 4 }}>
                         {t}
                       </button>
                     ))}
                   </div>
                 </div>
              )}

              {/* ... Footer ... */}

              {/* Footer */}
              {b.type === "footer" && (
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <h4>{p.text}</h4>
                    <p>© {new Date().getFullYear()}</p>
                  </div>
                  <div>
                    <h4>Links</h4>
                    <ul>
                      {p.links?.map((l, idx) => (
                        <li key={idx}>{l}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Carousel */}
              {b.type === "carousel" && (
                <div style={{ textAlign: "center" }}>
                  <h3>{p.text}</h3>
                  <div style={{ display: "flex", overflowX: "auto", gap: 20, padding: 20 }}>
                     {(p.slides || ["Slide 1", "Slide 2", "Slide 3"]).map((s, idx) => (
                        <div key={idx} style={{ minWidth: 200, height: 120, background: "rgba(0,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 8 }}>
                           {s}
                        </div>
                     ))}
                  </div>
                </div>
              )}

              {/* Sidebar */}
              {b.type === "sidebar" && (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <div
                    style={{
                      fontWeight: "bold",
                      fontSize: 18,
                      marginBottom: 6,
                    }}
                  >
                    {p.text}
                  </div>
                  {["Dashboard", "Profile", "Settings", "Messages"].map(
                    (item, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "8px 12px",
                          background: "rgba(255,255,255,0.5)",
                          borderRadius: 6,
                        }}
                      >
                        {item}
                      </div>
                    ),
                  )}
                </div>
              )}

              {/* Video */}
              {b.type === "video" && (
                <div style={{ textAlign: "center", background: "#000", color: "#fff", padding: 20, borderRadius: 8 }}>
                  <video controls src={p.videoSrc} style={{ width: "100%", borderRadius: 8 }} />
                  <p style={{ marginTop: 10 }}>{p.text || "Video Player"}</p>
                </div>
              )}

              {/* Testimonials */}
              {b.type === "testimonials" && (
                 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                   <div style={{ background: "rgba(255,255,255,0.1)", padding: 20, borderRadius: 8 }}>
                     <p style={{ fontStyle: "italic" }}>"{p.testimonial1}"</p>
                     <div style={{ marginTop: 10, fontWeight: "bold" }}>- {p.author1}</div>
                   </div>
                   <div style={{ background: "rgba(255,255,255,0.1)", padding: 20, borderRadius: 8 }}>
                     <p style={{ fontStyle: "italic" }}>"{p.testimonial2}"</p>
                     <div style={{ marginTop: 10, fontWeight: "bold" }}>- {p.author2}</div>
                   </div>
                 </div>
              )}

              {/* Pricing */}
              {b.type === "pricing" && (
                 <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
                   {[1,2,3].map(n => {
                     const title = p[`priceTitle${n}`];
                     const cost = p[`priceCost${n}`];
                     return (
                       <div key={n} style={{ background: "#fff", color: "#333", padding: 20, borderRadius: 8, flex: 1, textAlign: "center", minWidth: 200 }}>
                         <h4>{title}</h4>
                         <h2 style={{ margin: "10px 0" }}>{cost}</h2>
                         <button style={{ marginTop: 10, padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 4 }}>Select</button>
                       </div>
                     )
                   })}
                 </div>
              )}

               {/* Contact */}
              {b.type === "contact" && (
                 <div style={{ maxWidth: 400, margin: "0 auto" }}>
                   <h3>{p.contactTitle}</h3>
                   <form style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                     <input placeholder="Name" style={{ padding: 10, borderRadius: 4, border: "1px solid #ccc" }} />
                     <input placeholder="Email" style={{ padding: 10, borderRadius: 4, border: "1px solid #ccc" }} />
                     <textarea placeholder="Message" rows={4} style={{ padding: 10, borderRadius: 4, border: "1px solid #ccc" }} />
                     <button style={{ padding: 10, background: "#2563eb", color: "#fff", border: "none", borderRadius: 4 }}>{p.contactBtn}</button>
                   </form>
                 </div>
              )}

              {/* FAQ */}
              {b.type === "faq" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {p.faqQuestions?.map((q, idx) => (
                    <div key={idx} style={{ background: "rgba(255,255,255,0.8)", padding: 16, borderRadius: 8 }}>
                      <h4 style={{ margin: "0 0 8px 0", color: "#2563eb" }}>{q}</h4>
                      <p style={{ margin: 0, opacity: 0.8 }}>{p.faqAnswers?.[idx]}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Features */}
              {b.type === "features" && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                  {[1,2,3].map(n => (
                    <div key={n} style={{ textAlign: "center", padding: 20 }}>
                      <div style={{ fontSize: 30, marginBottom: 10 }}>⚡</div>
                      <h4 style={{ margin: "10px 0" }}>{p[`featureTitle${n}`]}</h4>
                      <p style={{ opacity: 0.8 }}>{p[`featureDesc${n}`]}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Team */}
              {b.type === "team" && (
                <div style={{ display: "flex", gap: 30, justifyContent: "center", flexWrap: "wrap" }}>
                  {[1,2,3].map(n => (
                    <div key={n} style={{ textAlign: "center" }}>
                      <div style={{ width: 80, height: 80, background: "#ccc", borderRadius: "50%", margin: "0 auto 10px" }} />
                      <h4 style={{ margin: 0 }}>{p[`teamName${n}`]}</h4>
                      <p style={{ margin: 0, opacity: 0.7, fontSize: 14 }}>{p[`teamRole${n}`]}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Image */}
              {b.type === "image" && p.src && (
                <img
                  src={p.src}
                  alt=""
                  style={{ maxWidth: "100%", borderRadius: 8 }}
                />
              )}

              {/* Form elements */}
              {b.type === "input" && (
                <input
                  placeholder={p.text}
                  style={{ padding: 10, width: "60%" }}
                />
              )}
              {b.type === "checkbox" && (
                <label>
                  <input type="checkbox" /> {p.text}
                </label>
              )}
              {b.type === "radio" && (
                <label>
                  <input type="radio" name="r" /> {p.text}
                </label>
              )}
              {b.type === "select" && (
                <select>
                  {p.options?.map((o, idx) => (
                    <option key={idx}>{o}</option>
                  ))}
                </select>
              )}
              {b.type === "button" && (
                <button className="demo-cta small">{p.text}</button>
              )}

              {/* Delete button */}
              {!preview && (
                <button
                  className="block-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(i);
                  }}
                >
                  ✖
                </button>
              )}

              {/* Reorder Controls (New) */}
              {!preview && (
                <div className="reorder-controls">
                  <button 
                    className="reorder-btn" 
                    onClick={(e) => { e.stopPropagation(); moveBlock(i, -1); }}
                    title="Move Up"
                  >
                    ↑
                  </button>
                  <button 
                    className="reorder-btn" 
                    onClick={(e) => { e.stopPropagation(); moveBlock(i, 1); }}
                    title="Move Down"
                  >
                    ↓
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
