import React from "react";

const items = [
  "navbar",
  "hero",
  "card",
  "button",
  "image",
  "tabs",
  "carousel",
  "sidebar",
  "testimonials",
  "pricing",
  "contact",
  "footer",
  "input",
  "checkbox",
  "radio",
  "video",
  "faq",
  "features",
  "team",
];

const templates = [
  { name: "Corporate Landing", blocks: ["navbar", "hero", "features", "team", "contact", "footer"] },
  { name: "Creative Portfolio", blocks: ["navbar", "image", "carousel", "testimonials", "contact", "footer"] },
  { name: "SaaS Product Page", blocks: ["navbar", "hero", "features", "pricing", "faq", "footer"] },
  { name: "Modern Blog", blocks: ["navbar", "card", "card", "card", "footer"] },
  { name: "Empty Layout", blocks: ["navbar", "footer"] },
];

export default function Sidebar({ addBlock, addBlocks, saveLayout, exportHTML }) {
  const [tab, setTab] = React.useState("blocks");

  return (
    <aside className="sidebar">
      <div style={{ display: "flex", borderBottom: "1px solid var(--border-color)", marginBottom: 20 }}>
        <button 
          onClick={() => setTab("blocks")} 
          style={{ flex: 1, padding: 10, cursor: "pointer", background: tab === "blocks" ? "var(--bg-app)" : "transparent", border: "none", borderBottom: tab === "blocks" ? "2px solid var(--primary)" : "none", fontWeight: "bold" }}
        >
          Blocks
        </button>
        <button 
          onClick={() => setTab("templates")} 
          style={{ flex: 1, padding: 10, cursor: "pointer", background: tab === "templates" ? "var(--bg-app)" : "transparent", border: "none", borderBottom: tab === "templates" ? "2px solid var(--primary)" : "none", fontWeight: "bold" }}
        >
          Templates
        </button>
      </div>

      {tab === "blocks" ? (
        <div className="sidebar-list">
          <div className="sidebar-category">Layout</div>
          {["navbar", "hero", "sidebar", "footer"].map((it) => (
            <button key={it} className="block-btn" onClick={() => addBlock(it)}>
              ➕ {it.toUpperCase()}
            </button>
          ))}

          <div className="sidebar-category">Content</div>
          {["card", "image", "video", "carousel", "tabs", "testimonials", "features", "pricing", "team", "faq"].map((it) => (
            <button key={it} className="block-btn" onClick={() => addBlock(it)}>
              ➕ {it.toUpperCase()}
            </button>
          ))}

          <div className="sidebar-category">Forms & UI</div>
          {["button", "input", "checkbox", "radio", "select", "contact"].map((it) => (
            <button key={it} className="block-btn" onClick={() => addBlock(it)}>
              ➕ {it.toUpperCase()}
            </button>
          ))}
        </div>
      ) : (
        <div className="sidebar-list">
           {templates.map((t, i) => (
             <button 
               key={i} 
               className="block-btn" 
               onClick={() => {
                 // Add all blocks in the template
                 t.blocks.forEach(b => addBlock(b));
               }}
             >
               📄 {t.name}
             </button>
           ))}
        </div>
      )}

      <div className="sidebar-actions">
        <button className="save-btn" onClick={saveLayout}>💾 Save Layout</button>
      </div>
    </aside>
  );
}
