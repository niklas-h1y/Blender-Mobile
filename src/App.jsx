import React, {useCallback, useMemo, useState} from "https://esm.sh/react@18.3.1";
import {html} from "./main.jsx";
import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Outliner from "./components/Outliner.jsx";
import PropertiesPanel from "./components/PropertiesPanel.jsx";
import Viewport from "./engine/Viewport.jsx";
import {createPrimitive} from "./engine/meshData.js";
import {exportGLB, exportOBJ} from "./engine/exporter.js";

export default function App(){
 const [objects,setObjects]=useState(()=>[{...createPrimitive("Cube"),id:"object-1",name:"Cube",location:[0,0,0],rotation:[0,0,0],scale:[1,1,1],material:{color:"#8b9caf",metallic:0.12,roughness:0.42,emission:0}}]);
 const [activeId,setActiveId]=useState("object-1"),[mode,setMode]=useState("OBJECT"),[subMode,setSubMode]=useState("VERTEX"),[tool,setTool]=useState("SELECT"),[panels,setPanels]=useState({outliner:true,properties:true});
 const active=objects.find(o=>o.id===activeId)??objects[0];
 const update=(id,patch)=>setObjects(prev=>prev.map(o=>o.id===id?{...o,...patch}:o));
 const addMesh=type=>{const obj={...createPrimitive(type),id:"object-"+Date.now(),name:type[0]+type.slice(1).toLowerCase(),location:[0,0,0],rotation:[0,0,0],scale:[1,1,1],material:{color:"#8b9caf",metallic:0.1,roughness:0.45,emission:0}};setObjects(p=>[...p,obj]);setActiveId(obj.id);setMode("OBJECT");};
 const remove=id=>{setObjects(p=>p.filter(o=>o.id!==id));if(activeId===id)setActiveId(objects.find(o=>o.id!==id)?.id??null);};
 const togglePanel=k=>setPanels(p=>({...p,[k]:!p[k]}));
 const doExport=async type=>{if(!active)return;try{if(type==="glb")await exportGLB(active);else exportOBJ(active);}catch(e){alert("Export failed: "+e.message);}};
 return html`<main className="app-shell">
  <Header mode=${mode} setMode=${setMode} addMesh=${addMesh} onExport=${doExport}/>
  <section className="workspace">
   <Toolbar tool=${tool} setTool=${setTool} mode=${mode} subMode=${subMode} setSubMode=${setSubMode}/>
   <Viewport objects=${objects} activeId=${activeId} setActiveId=${setActiveId} mode=${mode} subMode=${subMode} tool=${tool} updateObject=${update}/>
   <div className="right-dock">
    <button className="dock-tab" onClick={()=>togglePanel("outliner")}>☷ <span>Scene</span></button>
    ${panels.outliner&&html`<Outliner objects=${objects} activeId=${activeId} setActiveId=${setActiveId} removeObject=${remove}/>`}
    <button className="dock-tab" onClick={()=>togglePanel("properties")}>⚙ <span>Properties</span></button>
    ${panels.properties&&active&&html`<PropertiesPanel object=${active} updateObject=${update}/>`}
   </div>
  </section>
  <footer className="status-bar"><span>● Ready</span><span>${objects.length} object(s)</span><span>${mode==="EDIT"?"Edit Mode · "+subMode:"Object Mode"}</span></footer>
 </main>`;
}