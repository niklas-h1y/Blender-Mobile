export function moveVertex(mesh,index,position){const vertices=mesh.vertices.map(v=>[...v]);vertices[index]=position.map(Number);return{...mesh,vertices};}
export function moveVertices(mesh,indices,delta){const selected=new Set(indices);return{...mesh,vertices:mesh.vertices.map((v,i)=>selected.has(i)?v.map((n,a)=>n+delta[a]):v)};}
export function faceCenter(mesh,face){return face.reduce((p,i)=>p.map((n,a)=>n+mesh.vertices[i][a]/face.length),[0,0,0]);}
export function edgeCenter(mesh,edge){return edge.map((v,i)=>v.map((n,a)=>(n+mesh.vertices[edge[1-i]][a])/2));}