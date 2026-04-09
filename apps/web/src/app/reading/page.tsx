"use client";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Sparkles, Loader2, CheckCircle, XCircle, RotateCcw, ChevronDown, BookOpen } from "lucide-react";

const LEVELS = ["A1","A2","B1","B2","C1","C2"] as const;
type Level = typeof LEVELS[number];
const LEVEL_META: Record<Level,{color:string;badge:string;label:string}> = {
  A1:{color:"hsl(var(--level-a1))",badge:"badge-a1",label:"Beginner"},
  A2:{color:"hsl(var(--level-a2))",badge:"badge-a2",label:"Elementary"},
  B1:{color:"hsl(var(--level-b1))",badge:"badge-b1",label:"Intermediate"},
  B2:{color:"hsl(var(--level-b2))",badge:"badge-b2",label:"Upper-Intermediate"},
  C1:{color:"hsl(var(--level-c1))",badge:"badge-c1",label:"Advanced"},
  C2:{color:"hsl(var(--level-c2))",badge:"badge-c2",label:"Mastery"},
};

interface VocabItem { word:string; definitionVi:string; example:string; }
interface Question { question:string; options:string[]; correctIndex:number; explanationVi:string; }
interface ReadingResult { title:string; topic:string; passage:string; vocabulary:VocabItem[]; questions:Question[]; }

export default function ReadingPage() {
  const getCookie=(n:string)=>typeof document!=="undefined"?decodeURIComponent(document.cookie.split("; ").find(r=>r.startsWith(n+"="))?.split("=")[1]??""):"";
  const cookieLevel=(getCookie("user_level")||"A1") as Level;
  const navUser=getCookie("user_name")?{name:getCookie("user_name"),email:"",currentLevel:cookieLevel}:null;

  const [level,setLevel]=useState<Level>(cookieLevel);
  const [reading,setReading]=useState<ReadingResult|null>(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [submitted,setSubmitted]=useState(false);
  const [vocabOpen,setVocabOpen]=useState(false);

  const lm=LEVEL_META[level];

  const generate=async()=>{
    setLoading(true);setError("");setReading(null);setAnswers({});setSubmitted(false);setVocabOpen(false);
    try{
      const res=await fetch("/api/reading-generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({level})});
      const d=await res.json();
      if(!d.ok)throw new Error(d.error);
      setReading(d.result);
    }catch(e:any){setError(e.message);}
    finally{setLoading(false);}
  };

  const score=submitted?Object.entries(answers).filter(([qi,ai])=>reading?.questions[+qi]?.correctIndex===ai).length:0;
  const total=reading?.questions.length||5;
  const pct=Math.round((score/total)*100);
  const sc=(p:number)=>p>=80?"hsl(var(--accent))":p>=60?"hsl(var(--level-b1))":p>=40?"hsl(var(--level-b2))":"hsl(var(--error))";

  if(loading) return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"70vh",gap:"1rem"}}>
        <Loader2 size={42} style={{animation:"spin 1s linear infinite",color:"hsl(var(--primary))"}}/>
        <div style={{fontWeight:700}}>AI đang tạo bài đọc cấp {level}...</div>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{maxWidth:"820px",margin:"0 auto",padding:"2rem 1.5rem"}}>
        <div style={{textAlign:"center",marginBottom:"2rem"}}>
          <div style={{fontSize:"2.75rem",marginBottom:"0.5rem"}}>📖</div>
          <h1 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.375rem"}}>Đọc Hiểu Tiếng Anh</h1>
          <p style={{fontSize:"0.88rem",color:"hsl(var(--text-muted))"}}>AI tạo bài đọc theo cấp + 5 câu hỏi trắc nghiệm, giải thích tiếng Việt</p>
        </div>

        {!reading&&(
          <>
            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.125rem 1.5rem",marginBottom:"1.25rem"}}>
              <div style={{fontSize:"0.78rem",fontWeight:700,color:"hsl(var(--text-muted))",marginBottom:"0.5rem"}}>📊 Cấp độ:</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:"0.4rem"}}>
                {LEVELS.map(lvl=>{const m=LEVEL_META[lvl];const sel=level===lvl;return(
                  <button key={lvl} onClick={()=>setLevel(lvl)} style={{padding:"0.375rem 0.25rem",borderRadius:"var(--radius-sm)",border:`2px solid ${sel?m.color:"hsl(var(--border))"}`,background:sel?`${m.color}18`:"transparent",cursor:"pointer",transition:"all 0.15s"}}>
                    <span className={m.badge} style={{display:"block",fontSize:"0.78rem",fontWeight:800}}>{lvl}</span>
                    <div style={{fontSize:"0.58rem",color:"hsl(var(--text-muted))",marginTop:"0.15rem"}}>{m.label.split("-")[0]}</div>
                  </button>
                );})}
              </div>
            </div>
            <div style={{textAlign:"center"}}>
              <button onClick={generate} className="btn-primary" style={{padding:"0.875rem 2.5rem",fontSize:"1rem"}}>
                <Sparkles size={18}/> Tạo bài đọc cấp {level}
              </button>
              {error&&<div style={{marginTop:"0.75rem",color:"hsl(var(--error))",fontSize:"0.82rem"}}>{error}</div>}
            </div>
          </>
        )}

        {reading&&(
          <div style={{display:"flex",flexDirection:"column",gap:"1.125rem"}}>
            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.5rem"}}>
              <div style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"1rem"}}>
                <span className={lm.badge} style={{padding:"0.15rem 0.5rem",borderRadius:"9999px",fontSize:"0.7rem",fontWeight:800}}>{level}</span>
                <h2 style={{fontSize:"1.1rem",fontWeight:800}}>{reading.title}</h2>
              </div>
              <p style={{fontSize:"0.9rem",lineHeight:1.85,color:"hsl(var(--text))",whiteSpace:"pre-wrap"}}>{reading.passage}</p>
            </div>

            {reading.vocabulary.length>0&&(
              <div className="glass" style={{borderRadius:"var(--radius-lg)",overflow:"hidden"}}>
                <button onClick={()=>setVocabOpen(v=>!v)} style={{width:"100%",padding:"0.875rem 1.25rem",background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",color:"hsl(var(--text))"}}>
                  <span style={{fontWeight:700,fontSize:"0.85rem",display:"flex",alignItems:"center",gap:"0.4rem"}}><BookOpen size={14}/> Từ vựng quan trọng ({reading.vocabulary.length})</span>
                  <ChevronDown size={16} style={{transition:"all 0.2s",transform:vocabOpen?"rotate(180deg)":"none"}}/>
                </button>
                {vocabOpen&&<div style={{padding:"0 1.25rem 1rem",display:"flex",flexDirection:"column",gap:"0.4rem"}}>
                  {reading.vocabulary.map((v,i)=>(
                    <div key={i} style={{padding:"0.5rem 0.75rem",background:"hsl(var(--bg-hover))",borderRadius:"var(--radius-sm)",display:"flex",gap:"1rem"}}>
                      <span style={{fontWeight:800,color:"hsl(var(--primary))",minWidth:"100px",flexShrink:0,fontSize:"0.85rem"}}>{v.word}</span>
                      <div>
                        <div style={{fontSize:"0.78rem",color:"hsl(var(--text-muted))"}}>{v.definitionVi}</div>
                        <div style={{fontSize:"0.72rem",color:"hsl(var(--text-dim))",fontStyle:"italic"}}>"{v.example}"</div>
                      </div>
                    </div>
                  ))}
                </div>}
              </div>
            )}

            {submitted&&(
              <div style={{borderRadius:"var(--radius-lg)",padding:"1.25rem",background:`${sc(pct)}18`,border:`1px solid ${sc(pct)}40`,display:"flex",alignItems:"center",gap:"1.25rem"}}>
                <div style={{textAlign:"center",flexShrink:0}}>
                  <div style={{fontSize:"1.8rem",fontWeight:900,color:sc(pct)}}>{score}/{total}</div>
                  <div style={{fontSize:"0.65rem",color:"hsl(var(--text-muted))"}}>câu đúng</div>
                </div>
                <div>
                  <div style={{fontWeight:700,color:sc(pct)}}>{pct>=80?"Xuất sắc! 🏆":pct>=60?"Tốt lắm! 👍":pct>=40?"Cần ôn lại 📚":"Đọc lại bài nhé 💪"}</div>
                  <div style={{fontSize:"0.8rem",color:"hsl(var(--text-muted))"}}>{pct}% — Cấp {level}</div>
                </div>
              </div>
            )}

            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.25rem 1.5rem"}}>
              <div style={{fontWeight:700,fontSize:"0.88rem",marginBottom:"1rem"}}>❓ Câu hỏi ({total} câu)</div>
              <div style={{display:"flex",flexDirection:"column",gap:"1.125rem"}}>
                {reading.questions.map((q,qi)=>{
                  const chosen=answers[qi];
                  const isCorrect=submitted&&chosen===q.correctIndex;
                  return(
                    <div key={qi}>
                      <div style={{fontWeight:600,fontSize:"0.875rem",marginBottom:"0.5rem",display:"flex",gap:"0.5rem"}}>
                        <span style={{color:"hsl(var(--primary))",flexShrink:0}}>{qi+1}.</span>{q.question}
                      </div>
                      <div style={{display:"flex",flexDirection:"column",gap:"0.3rem"}}>
                        {q.options.map((opt,oi)=>{
                          const isChosen=chosen===oi;
                          const isCorrectOpt=submitted&&oi===q.correctIndex;
                          const isWrongChosen=submitted&&isChosen&&oi!==q.correctIndex;
                          return(
                            <button key={oi} onClick={()=>{if(!submitted)setAnswers(a=>({...a,[qi]:oi}));}}
                              style={{padding:"0.5rem 0.875rem",borderRadius:"var(--radius-sm)",textAlign:"left",cursor:submitted?"default":"pointer",fontSize:"0.83rem",transition:"all 0.15s",
                                border:`1px solid ${isCorrectOpt?"hsl(var(--accent))":isWrongChosen?"hsl(var(--error))":isChosen?"hsl(var(--primary))":"hsl(var(--border))"}`,
                                background:isCorrectOpt?"hsl(var(--accent)/0.15)":isWrongChosen?"hsl(var(--error)/0.12)":isChosen?"hsl(var(--primary)/0.12)":"transparent",
                                color:isCorrectOpt?"hsl(var(--accent))":isWrongChosen?"hsl(var(--error))":isChosen?"hsl(var(--primary))":"hsl(var(--text))",
                                fontWeight:(isChosen||isCorrectOpt)?700:400,
                              }}>{opt}</button>
                          );
                        })}
                      </div>
                      {submitted&&<div style={{marginTop:"0.4rem",padding:"0.4rem 0.7rem",borderRadius:"var(--radius-sm)",background:isCorrect?"hsl(var(--accent)/0.1)":"hsl(var(--error)/0.1)",border:`1px solid ${isCorrect?"hsl(var(--accent)/0.3)":"hsl(var(--error)/0.3)"}`,fontSize:"0.76rem",color:"hsl(var(--text-muted))",display:"flex",gap:"0.35rem"}}>
                        {isCorrect?<CheckCircle size={12} style={{color:"hsl(var(--accent))",flexShrink:0}}/>:<XCircle size={12} style={{color:"hsl(var(--error))",flexShrink:0}}/>}
                        {q.explanationVi}
                      </div>}
                    </div>
                  );
                })}
              </div>
              <div style={{display:"flex",gap:"0.75rem",marginTop:"1.25rem",justifyContent:"center"}}>
                {!submitted?(
                  <button onClick={()=>setSubmitted(true)} disabled={Object.keys(answers).length<total} className="btn-primary" style={{padding:"0.75rem 2rem"}}>
                    <CheckCircle size={15}/> Nộp bài ({Object.keys(answers).length}/{total})
                  </button>
                ):(
                  <>
                    <button onClick={generate} className="btn-primary" style={{padding:"0.625rem 1.5rem"}}><Sparkles size={15}/> Bài mới</button>
                    <button onClick={()=>{setSubmitted(false);setAnswers({});}} className="btn-ghost" style={{padding:"0.625rem 1.25rem"}}><RotateCcw size={14}/> Làm lại</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
