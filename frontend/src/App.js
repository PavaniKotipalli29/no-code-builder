// import React, { useState, useEffect } from "react";
// import Sidebar from "./components/Sidebar";
// import Canvas from "./components/Canvas";
// import PropertyEditor from "./components/PropertyEditor";
// import ExportModal from "./components/ExportModal";
// import "./styles.css";

// export default function App() {
//   const [blocks, setBlocks] = useState([]);
//   const [selectedIndex, setSelectedIndex] = useState(null);
//   const [showExport, setShowExport] = useState(false);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("layout"));
//     if (saved) setBlocks(saved);
//   }, []);

//   const addBlock = (type) => {
//     const baseProps = {
//       text: type.toUpperCase(),
//       bg: "#ffffff",
//       color: "#111",
//       size: 20,
//       align: "center",
//       font: "Arial",
//       padding: 20,
//       radius: 8,
//       shadow: false,
//       src: "",
//     };
//     const newBlock = { id: Date.now(), type, props: baseProps };
//     setBlocks((s) => [...s, newBlock]);
//     setSelectedIndex(blocks.length);
//   };

//   const updateBlock = (key, value) => {
//     if (selectedIndex === null) return;
//     setBlocks((prev) =>
//       prev.map((b, i) =>
//         i === selectedIndex ? { ...b, props: { ...b.props, [key]: value } } : b
//       )
//     );
//   };

//   const removeBlock = (index) => {
//     setBlocks((prev) => prev.filter((_, i) => i !== index));
//     setSelectedIndex(null);
//   };

//   const saveLayout = () => {
//     localStorage.setItem("layout", JSON.stringify(blocks));
//     alert("✅ Layout saved to localStorage");
//   };

//   return (
//     <div className="builder-root">
//       <Sidebar addBlock={addBlock} saveLayout={saveLayout} exportHTML={() => setShowExport(true)} />

//       <Canvas
//         blocks={blocks}
//         select={(i) => setSelectedIndex(i)}
//         remove={removeBlock}
//         selectedIndex={selectedIndex}
//       />

//       <PropertyEditor selected={blocks[selectedIndex]} update={updateBlock} />

//       <ExportModal show={showExport} onClose={() => setShowExport(false)} components={blocks} />
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Canvas from "./components/Canvas";
import PropertyEditor from "./components/PropertyEditor";
import ExportModal from "./components/ExportModal";
import LandingPage from "./components/LandingPage";
import "./styles.css";

export default function App() {
  const [blocks, setBlocks] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const [theme, setTheme] = useState("light"); // 'light' or 'dark'

  const [history, setHistory] = useState([]);

  const [preview, setPreview] = useState(false);
  const [view, setView] = useState("landing"); // 'landing' or 'builder'

  useEffect(() => {
    const saved = localStorage.getItem("layout");
    if (saved) {
      try {
        setBlocks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load layout", e);
      }
    }
  }, []);

  // Handle body overflow based on view
  useEffect(() => {
    if (view === "landing") {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  }, [view]);

  // Autosave whenever blocks change
  useEffect(() => {
    if (blocks.length > 0) {
      localStorage.setItem("layout", JSON.stringify(blocks));
    }
  }, [blocks]);

  // History Helper
  const addToHistory = () => {
    setHistory(prev => [...prev, blocks]);
  };

  const undo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setBlocks(previous);
    setHistory(prev => prev.slice(0, -1));
    setSelectedIndex(null);
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all components?")) {
      addToHistory();
      setBlocks([]);
      setSelectedIndex(null);
    }
  };

  const getBaseProps = (type) => ({
    text: type.toUpperCase(),
    subtitle: "",
    buttonText: "Click",
    links: ["Home", "About", "Contact"],
    options: ["Option 1", "Option 2"],
    width: "100%", // Default full width
    
    // Video
    videoSrc: "https://www.w3schools.com/html/mov_bbb.mp4",
    
    // Testimonials
    testimonial1: "This service is amazing! Highly recommended.",
    author1: "Happy Customer",
    testimonial2: "Best experience I have ever had.",
    author2: "Loyal Client",
    
    // Pricing
    priceTitle1: "Basic",
    priceCost1: "$29",
    priceTitle2: "Pro",
    priceCost2: "$59",
    priceTitle3: "Enterprise",
    priceCost3: "$99",
    
    // Contact
    contactTitle: "Contact Us",
    contactBtn: "Send Message",
    
    // FAQ
    faqQuestions: ["How do I sign up?", "Is it free?"],
    faqAnswers: ["Click the sign up button.", "Yes, there is a free tier."],
    
    // Features
    featureTitle1: "Fast",
    featureDesc1: "Lightning fast performance.",
    featureTitle2: "Secure",
    featureDesc2: "Top notch security.",
    featureTitle3: "Reliable",
    featureDesc3: "99.9% Uptime.",
    
    // Team
    teamName1: "Alice",
    teamRole1: "CEO",
    teamName2: "Bob",
    teamRole2: "CTO",
    teamName3: "Charlie",
    teamRole3: "Designer",

    bg: "#ffffff",
    color: "#111111",
    size: 20,
    align: "center",
    font: "Arial",
    padding: 20,
    radius: 8,
    shadow: false,
    src: "",
    images: [],
  });

  const generateBlock = (type) => ({
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    props: getBaseProps(type)
  });

  const addBlock = (type) => {
    addToHistory();
    const newBlock = generateBlock(type);
    setBlocks((s) => [...s, newBlock]);
    setSelectedIndex(blocks.length);
  };

  const addBlocks = (types) => {
    addToHistory();
    const newItems = types.map(type => generateBlock(type));
    setBlocks(prev => [...prev, ...newItems]);
    setSelectedIndex(blocks.length); // Select first of new if wanted, or null
  };

  const updateBlock = (key, value) => {
    if (selectedIndex === null) return;
    setBlocks((prev) =>
      prev.map((b, i) =>
        i === selectedIndex ? { ...b, props: { ...b.props, [key]: value } } : b
      )
    );
  };

  const removeBlock = (index) => {
    addToHistory();
    setBlocks((prev) => prev.filter((_, i) => i !== index));
    setSelectedIndex(null);
  };

  const saveLayout = () => {
    localStorage.setItem("layout", JSON.stringify(blocks));
    alert("Saved");
  };

  const moveBlock = (index, direction) => {
    if (index < 0 || index >= blocks.length) return;
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= blocks.length) return;

    addToHistory();
    const newBlocks = [...blocks];
    const temp = newBlocks[index];
    newBlocks[index] = newBlocks[newIndex];
    newBlocks[newIndex] = temp;
    
    setBlocks(newBlocks);
    setSelectedIndex(newIndex);
  };

  const reorderBlock = (fromIndex, toIndex) => {
    if (fromIndex === toIndex) return;
    addToHistory();
    const newBlocks = [...blocks];
    const [moved] = newBlocks.splice(fromIndex, 1);
    newBlocks.splice(toIndex, 0, moved);
    setBlocks(newBlocks);
    setSelectedIndex(toIndex);
  };

  if (view === "landing") {
    return <LandingPage onStart={() => setView("builder")} />;
  }

  return (
    <div className="builder-root" data-theme={theme}>
      {/* Top Header */}
      <div className="top-bar">
        <div className="brand" onClick={() => setView("landing")} style={{ cursor: "pointer" }} title="Go back to Landing Page">
          ⚡ NO-CODE BUILDER
        </div>
        
        <div style={{ display: "flex", gap: 10 }}>
           <button 
             className="action-btn btn-ghost"
             onClick={() => setView("landing")}
           >
             🏠 Home
           </button>
           <button 
             className="action-btn btn-ghost"
             onClick={() => setTheme(theme === "light" ? "dark" : "light")}
           >
             {theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
           </button>
           <button className="action-btn btn-ghost" onClick={() => setPreview(!preview)}>
             {preview ? "👁 Exit Preview" : "👁 Preview"}
           </button>
           {!preview && (
             <button className="action-btn btn-primary" onClick={() => setShowExport(true)}>
               🚀 Export Code
             </button>
           )}
        </div>
      </div>

      <div className="workspace">
         {!preview && <Sidebar addBlock={addBlock} addBlocks={addBlocks} saveLayout={saveLayout} />}

         <Canvas
           blocks={blocks}
           select={(i) => !preview && setSelectedIndex(i)}
           remove={removeBlock}
           moveBlock={moveBlock}
           reorderBlock={reorderBlock}
           selectedIndex={selectedIndex}
           undo={undo}
           clearAll={clearAll}
           canUndo={history.length > 0}
           preview={preview}
         />

         {!preview && <PropertyEditor selected={blocks[selectedIndex]} update={updateBlock} />}
      </div>



      <ExportModal show={showExport} onClose={() => setShowExport(false)} components={blocks} />
    </div>
  );
}
