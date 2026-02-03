// import React from "react";

// export default function PropertyEditor({ selected, update }) {
//   if (!selected) return <aside className="editor">Select any component</aside>;

//   const p = selected.props;

//   return (
//     <aside className="editor">
//       <h3>Edit Component</h3>

//       <label>Text</label>
//       <input value={p.text} onChange={(e) => update("text", e.target.value)} />

//       <label>Font Family</label>
//       <select value={p.font} onChange={(e) => update("font", e.target.value)}>
//         <option value="Arial">Arial</option>
//         <option value="Georgia">Georgia</option>
//         <option value="Tahoma">Tahoma</option>
//         <option value="Poppins">Poppins</option>
//         <option value="Courier New">Courier</option>
//       </select>

//       <label>Font Size (px)</label>
//       <input type="number" value={p.size} onChange={(e) => update("size", Number(e.target.value))} />

//       <label>Text Color</label>
//       <input type="color" value={p.color} onChange={(e) => update("color", e.target.value)} />

//       <label>Background</label>
//       <input type="color" value={p.bg} onChange={(e) => update("bg", e.target.value)} />

//       <label>Alignment</label>
//       <select value={p.align} onChange={(e) => update("align", e.target.value)}>
//         <option value="left">Left</option>
//         <option value="center">Center</option>
//         <option value="right">Right</option>
//       </select>

//       <label>Padding (px)</label>
//       <input type="number" value={p.padding} onChange={(e) => update("padding", Number(e.target.value))} />

//       <label>Border Radius (px)</label>
//       <input type="number" value={p.radius} onChange={(e) => update("radius", Number(e.target.value))} />

//       <label>Box Shadow</label>
//       <select value={p.shadow ? "on" : "off"} onChange={(e) => update("shadow", e.target.value === "on")}>
//         <option value="off">Off</option>
//         <option value="on">Soft Shadow</option>
//       </select>

//       {selected.type === "image" && (
//         <>
//           <label>Image Upload</label>
//           <input type="file" onChange={(e) => update("src", URL.createObjectURL(e.target.files[0]))} />
//         </>
//       )}
//     </aside>
//   );
// }


import React from "react";

export default function PropertyEditor({ selected, update }) {
  if (!selected) return <aside className="editor">Select any component</aside>;

  const p = selected.props;

  return (
    <aside className="editor">
      <h3>Edit Component</h3>

      {/* TEXT */}
      <label>Main Text</label>
      <input value={p.text} onChange={(e) => update("text", e.target.value)} />

      {/* HERO FIELDS */}
      {selected.type === "hero" && (
        <>
          <label>Subtitle</label>
          <input value={p.subtitle} onChange={(e) => update("subtitle", e.target.value)} />

          <label>Button Text</label>
          <input value={p.buttonText} onChange={(e) => update("buttonText", e.target.value)} />
        </>
      )}

      {/* CARD DESCRIPTION */}
      {selected.type === "card" && (
        <>
          <label>Description</label>
          <input value={p.subtitle} onChange={(e) => update("subtitle", e.target.value)} />
        </>
      )}

      {/* NAVBAR */}
      {selected.type === "navbar" && (
        <>
           <label>Brand/Logo Text</label>
           <input value={p.text} onChange={(e) => update("text", e.target.value)} />
           <label>Links (one per line)</label>
           <textarea 
             value={p.links?.join("\n")} 
             onChange={(e) => update("links", e.target.value.split("\n"))}
             rows={4}
           />
        </>
      )}

      {/* FOOTER LINKS */}
      {selected.type === "footer" && (
        <>
          <label>Footer Links (one per line)</label>
          <textarea
            value={p.links.join("\n")}
            onChange={(e) => update("links", e.target.value.split("\n"))}
          />
        </>
      )}

      {/* SELECT DROPDOWN OPTIONS */}
      {selected.type === "select" && (
        <>
          <label>Select Options (one per line)</label>
          <textarea
            value={p.options ? p.options.join("\n") : ""}
            onChange={(e) => update("options", e.target.value.split("\n"))}
          />
        </>
      )}

      {/* VIDEO */}
      {selected.type === "video" && (
         <>
           <label>Video URL (YouTube/MP4)</label>
           <input value={p.videoSrc} onChange={(e) => update("videoSrc", e.target.value)} />
         </>
      )}

      {/* TABS */}
      {selected.type === "tabs" && (
         <>
           <label>Tab Names (one per line)</label>
           <textarea
             value={p.tabs ? p.tabs.join("\n") : "Tab 1\nTab 2\nTab 3"}
             onChange={(e) => update("tabs", e.target.value.split("\n"))}
           />
         </>
      )}

      {/* CAROUSEL */}
      {selected.type === "carousel" && (
        <>
          <label>Slide Captions (one per line)</label>
          <textarea
             value={p.slides ? p.slides.join("\n") : "Slide 1\nSlide 2\nSlide 3"}
             onChange={(e) => update("slides", e.target.value.split("\n"))}
           />
        </>
      )}

      {/* TESTIMONIALS */}
      {selected.type === "testimonials" && (
        <>
          <hr/>
          <label>Testimonial 1</label>
          <textarea value={p.testimonial1} onChange={(e) => update("testimonial1", e.target.value)} />
          <input value={p.author1} onChange={(e) => update("author1", e.target.value)} placeholder="Author 1" />
          
          <label>Testimonial 2</label>
          <textarea value={p.testimonial2} onChange={(e) => update("testimonial2", e.target.value)} />
          <input value={p.author2} onChange={(e) => update("author2", e.target.value)} placeholder="Author 2" />
        </>
      )}

      {/* PRICING */}
      {selected.type === "pricing" && (
        <>
          <hr/>
          {[1,2,3].map(n => (
            <div key={n} style={{ marginBottom: 10 }}>
              <label>Plan {n}</label>
              <input value={p[`priceTitle${n}`]} onChange={(e) => update(`priceTitle${n}`, e.target.value)} placeholder="Title" />
              <input value={p[`priceCost${n}`]} onChange={(e) => update(`priceCost${n}`, e.target.value)} placeholder="Price" />
            </div>
          ))}
        </>
      )}

      {/* CONTACT */}
      {selected.type === "contact" && (
        <>
          <label>Form Title</label>
           <input value={p.contactTitle} onChange={(e) => update("contactTitle", e.target.value)} />
           <label>Button Text</label>
           <input value={p.contactBtn} onChange={(e) => update("contactBtn", e.target.value)} />
        </>
      )}
      
      {/* FAQ */}
      {selected.type === "faq" && (
        <>
          <label>Questions (one per line)</label>
          <textarea
            value={p.faqQuestions?.join("\n")}
            onChange={(e) => update("faqQuestions", e.target.value.split("\n"))}
            style={{ height: 100 }}
          />
          <label>Answers (one per line)</label>
          <textarea
            value={p.faqAnswers?.join("\n")}
            onChange={(e) => update("faqAnswers", e.target.value.split("\n"))}
            style={{ height: 100 }}
          />
        </>
      )}

      {/* FEATURES */}
      {selected.type === "features" && (
        <>
           {[1,2,3].map(n => (
            <div key={n} style={{ marginBottom: 10 }}>
              <label>Feature {n}</label>
              <input value={p[`featureTitle${n}`]} onChange={(e) => update(`featureTitle${n}`, e.target.value)} placeholder="Title" />
              <textarea value={p[`featureDesc${n}`]} onChange={(e) => update(`featureDesc${n}`, e.target.value)} placeholder="Description" />
            </div>
          ))}
        </>
      )}

      {/* TEAM */}
      {selected.type === "team" && (
        <>
           {[1,2,3].map(n => (
            <div key={n} style={{ marginBottom: 10 }}>
              <label>Member {n}</label>
              <input value={p[`teamName${n}`]} onChange={(e) => update(`teamName${n}`, e.target.value)} placeholder="Name" />
              <input value={p[`teamRole${n}`]} onChange={(e) => update(`teamRole${n}`, e.target.value)} placeholder="Role" />
            </div>
          ))}
        </>
      )}

      {/* LAYOUT CONTROLS */}
      <h3>Layout</h3>
      <label>Width</label>
      <select value={p.width || "100%"} onChange={(e) => update("width", e.target.value)}>
        <option value="100%">100% (Full Row)</option>
        <option value="50%">50% (Half Width)</option>
        <option value="33.33%">33% (Three Columns)</option>
        <option value="25%">25% (Four Columns)</option>
      </select>
      
      <h3>Styling</h3>

      <label>Font Family</label>
      <select value={p.font} onChange={(e) => update("font", e.target.value)}>
        <option value="Arial">Arial</option>
        <option value="Georgia">Georgia</option>
        <option value="Tahoma">Tahoma</option>
        <option value="Poppins">Poppins</option>
        <option value="Courier New">Courier</option>
      </select>

      <label>Font Size</label>
      <input type="number" value={p.size} onChange={(e) => update("size", Number(e.target.value))} />

      <label>Text Color</label>
      <input type="color" value={p.color} onChange={(e) => update("color", e.target.value)} />

      <label>Background Color</label>
      <input type="color" value={p.bg} onChange={(e) => update("bg", e.target.value)} />

      <label>Alignment</label>
      <select value={p.align} onChange={(e) => update("align", e.target.value)}>
        <option value="left">Left</option>
        <option value="center">Center</option>
        <option value="right">Right</option>
      </select>

      <label>Padding</label>
      <input type="number" value={p.padding} onChange={(e) => update("padding", Number(e.target.value))} />

      <label>Border Radius</label>
      <input type="number" value={p.radius} onChange={(e) => update("radius", Number(e.target.value))} />

      <label>Shadow</label>
      <select value={p.shadow ? "on" : "off"} onChange={(e) => update("shadow", e.target.value === "on")}>
        <option value="off">Off</option>
        <option value="on">Soft Shadow</option>
      </select>

      {/* IMAGE UPLOAD */}
      {selected.type === "image" && (
        <>
          <label>Image Upload</label>
          <input type="file" onChange={(e) => update("src", URL.createObjectURL(e.target.files[0]))} />
        </>
      )}
    </aside>
  );
}
