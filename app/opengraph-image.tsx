import { ImageResponse } from "next/og";
import { name } from "./site";

export const size = { width: 1200, height: 630 };
export const alt = "Bambra Deli is now Fresh & Familiar DELI in Caulfield South";

export default function Image() {
  return new ImageResponse(<div style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", width:"100%", height:"100%", background:"#003927", color:"#fff4dc", border:"10px solid #f5cb76", fontSize:50}}>
    <div>Bambra Deli is now</div>
    <div style={{fontSize:95, color:"#f5cb76", margin:"36px 0"}}>{name}</div>
    <div style={{fontSize:38}}>241 Bambra Road, Caulfield South</div>
  </div>, size);
}
