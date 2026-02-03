// import React from "react";
// import { generateExportHTML, generateCSS } from "../utils/exportGenerator";

// export default function ExportModal({ show, onClose, components }) {
//   if (!show) return null;
//   const html = generateExportHTML(components);
//   const css = generateCSS();

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text);
//     alert("Copied to clipboard");
//   };

//   const downloadFile = () => {
//     const blob = new Blob([html], { type: "text/html" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "website.html";
//     a.click();
//   };

//   return (
//     <div className="modal">
//       <div className="modal-box">
//         <h2>Export Code</h2>

//         <h4>HTML</h4>
//         <textarea readOnly value={html} />
//         <div className="modal-actions">
//           <button onClick={() => copyToClipboard(html)}>📋 Copy HTML</button>
//           <button onClick={downloadFile}>⬇ Download HTML</button>
//         </div>

//         <h4>CSS</h4>
//         <textarea readOnly value={css} />
//         <div className="modal-actions">
//           <button onClick={() => copyToClipboard(css)}>🎨 Copy CSS</button>
//           <button onClick={onClose}>Close</button>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { generateExportHTML, generateCSS } from "../utils/exportGenerator";

export default function ExportModal({ show, onClose, components }) {
  if (!show) return null;

  const html = generateExportHTML(components);
  const css = generateCSS();

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard");
  };

  const downloadFile = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "website.html";
    a.click();
  };

  return (
    <div className="modal">
      <div className="modal-box">
        <div className="modal-header">
           <h2 style={{ margin: 0 }}>Export Website Code</h2>
           <button className="btn-ghost" style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", padding: 0 }} onClick={onClose}>✕</button>
        </div>

        <div className="modal-content">
          {/* HTML COLUMN */}
          <div className="code-block">
            <label>HTML Structure</label>
            <textarea readOnly value={html} />
            <div className="modal-actions">
               <button className="action-btn btn-primary" onClick={() => copyToClipboard(html)}>Copy HTML</button>
               <button className="action-btn btn-accent" onClick={downloadFile}>Download File</button>
            </div>
          </div>
          
          {/* CSS COLUMN */}
          <div className="code-block">
             <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <label>CSS Styles</label>
                <textarea readOnly value={css} style={{ flex: 1 }} />
                <div className="modal-actions">
                   <button className="action-btn btn-primary" onClick={() => copyToClipboard(css)}>Copy CSS</button>
                </div>
             </div>
            
             <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 20 }}>
                <label>JavaScript (Logic)</label>
                <textarea 
                  readOnly 
                  value={require("../utils/exportGenerator").generateJS(components)} 
                  style={{ flex: 1 }} 
                />
                <div className="modal-actions">
                   <button className="action-btn btn-primary" onClick={() => copyToClipboard(require("../utils/exportGenerator").generateJS(components))}>Copy JS</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
