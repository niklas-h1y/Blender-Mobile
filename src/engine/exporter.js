import * as THREE from "https://esm.sh/three@0.169.0";
import {GLTFExporter} from "https://esm.sh/three@0.169.0/examples/jsm/exporters/GLTFExporter.js";
import {OBJExporter} from "https://esm.sh/three@0.169.0/examples/jsm/exporters/OBJExporter.js";
import{toBufferGeometry}from"./meshData.js";
function buildObject(data){const g=toBufferGeometry(THREE,data),m=new THREE.MeshStandardMaterial({color:data.material?.color??"#8b9caf",metalness:data.material?.metallic??0,roughness:data.material?.roughness??.5});const o=new THREE.Mesh(g,m);o.name=data.name;o.position.fromArray(data.location??[0,0,0]);o.rotation.set(...(data.rotation??[0,0,0]));o.scale.fromArray(data.scale??[1,1,1]);return o;}
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export async function exportGLB(data){const scene=new THREE.Scene();scene.add(buildObject(data));const exporter=new GLTFExporter();const result=await exporter.parseAsync(scene,{binary:true});download(new Blob([result],{type:"model/gltf-binary"}),(data.name||"model")+".glb");}
export function exportOBJ(data){const object=buildObject(data);const text=new OBJExporter().parse(object);download(new Blob([text],{type:"text/plain"}),(data.name||"model")+".obj");}