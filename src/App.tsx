
    
            import { useState } from "react";

            const fmt = (n: number) => isNaN(n) || !isFinite(n) ? "—" : n.toFixed(2);
            
            export default function MarginCalc() {
              const [boxCost, setBoxCost] = useState("");
              const [units, setUnits] = useState("");
              const [margin, setMargin] = useState("");
              const [buyPrice, setBuyPrice] = useState("");
              const [sellPrice, setSellPrice] = useState("");
            
              const costPerUnit = parseFloat(boxCost) / parseFloat(units);
              const salePrice = costPerUnit / (1 - parseFloat(margin) / 100);
              const profit = parseFloat(sellPrice) - parseFloat(buyPrice);
              const profitPct = (profit / parseFloat(buyPrice)) * 100;
            
              return (
                <div style={{minHeight:"100vh",background:"#0a0a0f",fontFamily:"'Courier New',monospace",color:"#e8e0d0",padding:"40px 20px",display:"flex",flexDirection:"column",alignItems:"center"}}>
                  <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono&display=swap');
                    *{box-sizing:border-box}
                    .card{background:#13131a;border:1px solid #2a2a3a;border-radius:2px;padding:32px;width:100%;max-width:520px;margin-bottom:24px;position:relative;overflow:hidden}
                    .card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#ff6b35,#f7c59f)}
                    .card-b::before{background:linear-gradient(90deg,#4ecdc4,#45b7d1)}
                    .lbl{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#666;margin-bottom:6px;font-family:'Space Mono',monospace}
                    .row{display:flex;gap:12px;margin-bottom:20px}
                    .wrap{flex:1}
                    input{width:100%;background:#0d0d14;border:1px solid #2a2a3a;color:#e8e0d0;padding:12px 14px;font-size:16px;font-family:'Space Mono',monospace;outline:none;border-radius:1px}
                    input:focus{border-color:#ff6b35}
                    .rbox{background:#0d0d14;border:1px solid #2a2a3a;padding:20px 24px;margin-top:20px}
                    .rrow{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
                    .rrow:last-child{margin-bottom:0;border-top:1px solid #1e1e2e;padding-top:12px;margin-top:4px}
                    .rlbl{font-size:11px;letter-spacing:2px;color:#666;text-transform:uppercase}
                    .rval{font-size:22px;font-family:'Bebas Neue',sans-serif;color:#ff6b35}
                    .rval-b{font-size:22px;font-family:'Bebas Neue',sans-serif;color:#4ecdc4}
                    .badge{display:inline-block;font-size:9px;letter-spacing:3px;padding:4px 8px;border:1px solid #2a2a3a;color:#444;margin-bottom:20px;text-transform:uppercase}
                    .pos{color:#4ecdc4!important}
                    .neg{color:#ff4757!important}
                    @media(max-width:480px){.row{flex-direction:column}}
                  `}</style>
            
                  <div style={{textAlign:"center",marginBottom:40}}>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,letterSpacing:6,color:"#444"}}>Herramienta</div>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:36,letterSpacing:3,lineHeight:1}}>Calculadora de<br/>Margen</div>
                    <div style={{width:40,height:2,background:"#ff6b35",margin:"16px auto 0"}}/>
                  </div>
            
                  <div className="card" style={{maxWidth:520,width:"100%"}}>
                    <div className="badge">Módulo 01 — Precio por unidad</div>
                    <div className="row">
                      <div className="wrap">
                        <div className="lbl">Costo de la caja (USD)</div>
                        <input type="number" placeholder="ej. 40" value={boxCost} onChange={e=>setBoxCost(e.target.value)}/>
                      </div>
                      <div className="wrap">
                        <div className="lbl">Unidades en la caja</div>
                        <input type="number" placeholder="ej. 10" value={units} onChange={e=>setUnits(e.target.value)}/>
                      </div>
                    </div>
                    <div className="lbl">¿Qué % de ganancia deseas?</div>
                    <input type="number" placeholder="ej. 40" value={margin} onChange={e=>setMargin(e.target.value)}/>
                    <div className="rbox">
                      <div className="rrow">
                        <span className="rlbl">Costo por unidad</span>
                        <span className="rval">{boxCost&&units?`$${fmt(costPerUnit)}`:"—"}</span>
                      </div>
                      <div className="rrow">
                        <span className="rlbl">Precio de venta sugerido</span>
                        <span className="rval" style={{fontSize:28}}>{boxCost&&units&&margin?`$${fmt(salePrice)}`:"—"}</span>
                      </div>
                    </div>
                  </div>
            
                  <div className="card card-b" style={{maxWidth:520,width:"100%"}}>
                    <div className="badge" style={{borderColor:"#1e3a3a",color:"#2a7a7a"}}>Módulo 02 — % de beneficio obtenido</div>
                    <div className="row">
                      <div className="wrap">
                        <div className="lbl">Precio de compra (USD)</div>
                        <input type="number" placeholder="ej. 5" value={buyPrice} onChange={e=>setBuyPrice(e.target.value)}/>
                      </div>
                      <div className="wrap">
                        <div className="lbl">Precio de venta (USD)</div>
                        <input type="number" placeholder="ej. 7" value={sellPrice} onChange={e=>setSellPrice(e.target.value)}/>
                      </div>
                    </div>
                    <div className="rbox">
                      <div className="rrow">
                        <span className="rlbl">Ganancia neta</span>
                        <span className={`rval-b ${buyPrice&&sellPrice?(profit>=0?"pos":"neg"):""}`}>{buyPrice&&sellPrice?`$${fmt(profit)}`:"—"}</span>
                      </div>
                      <div className="rrow">
                        <span className={`rval-b ${buyPrice&&sellPrice?(profitPct>=0?"pos":"neg"):""}`} style={{fontSize:28}}>{buyPrice&&sellPrice?`${fmt(profitPct)}%`:"—"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            