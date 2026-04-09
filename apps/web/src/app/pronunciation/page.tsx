"use client";
import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Mic, MicOff, Volume2, RotateCcw, ChevronRight, Sparkles, Loader2, CheckCircle, XCircle, Star } from "lucide-react";

const LEVELS = ["A1","A2","B1","B2","C1","C2"] as const;
type Level = typeof LEVELS[number];
const LEVEL_META: Record<Level,{color:string;badge:string}> = {
  A1:{color:"hsl(var(--level-a1))",badge:"badge-a1"},A2:{color:"hsl(var(--level-a2))",badge:"badge-a2"},
  B1:{color:"hsl(var(--level-b1))",badge:"badge-b1"},B2:{color:"hsl(var(--level-b2))",badge:"badge-b2"},
  C1:{color:"hsl(var(--level-c1))",badge:"badge-c1"},C2:{color:"hsl(var(--level-c2))",badge:"badge-c2"},
};

interface PronResult { accuracy:number; grade:string; correct:string[]; missed:string[]; feedbackVi:string; tips:string[]; ipaPronunciation:string; }

export default function PronunciationPage() {
  const getCookie=(n:string)=>typeof document!=="undefined"?decodeURIComponent(document.cookie.split("; ").find(r=>r.startsWith(n+"="))?.split("=")[1]??""):"";
  const cookieLevel=(getCookie("user_level")||"A1") as Level;
  const navUser=getCookie("user_name")?{name:getCookie("user_name"),email:"",currentLevel:cookieLevel}:null;

  const [level,setLevel]=useState<Level>(cookieLevel);
  const [sentence,setSentence]=useState("");
  const [loadingSentence,setLoadingSentence]=useState(false);
  const [recording,setRecording]=useState(false);
  const [transcript,setTranscript]=useState("");
  const [result,setResult]=useState<PronResult|null>(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [practiced,setPracticed]=useState(0);
  const recognitionRef=useRef<any>(null);

  const fetchSentence=async(lvl:Level)=>{
    setLoadingSentence(true); setResult(null); setTranscript(""); setError("");
    const res=await fetch(`/api/pronunciation-check?level=${lvl}`);
    const d=await res.json();
    setSentence(d.sentence||"");
    setLoadingSentence(false);
  };

  useEffect(()=>{ fetchSentence(level); },[level]);

  const speak=(txt:string)=>{
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(txt);
    u.lang="en-US"; u.rate=0.85;
    const v=window.speechSynthesis.getVoices().find(v=>v.lang.startsWith("en")&&v.name.includes("Google"))||window.speechSynthesis.getVoices().find(v=>v.lang.startsWith("en"));
    if(v)u.voice=v;
    window.speechSynthesis.speak(u);
  };

  const toggleRecording=()=>{
    const SpeechRecognition=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition;
    if(!SpeechRecognition){setError("Trình duyệt không hỗ trợ ghi âm. Dùng Chrome."); return;}
    if(recording){
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const rec=new SpeechRecognition();
    rec.lang="en-US"; rec.continuous=false; rec.interimResults=false;
    rec.onresult=(e:any)=>{ setTranscript(e.results[0][0].transcript); setRecording(false); };
    rec.onerror=(e:any)=>{ setError("Lỗi mic: "+e.error); setRecording(false); };
    rec.onend=()=>setRecording(false);
    recognitionRef.current=rec;
    rec.start();
    setRecording(true);
    setTranscript(""); setResult(null);
  };

  const checkPronunciation=async()=>{
    if(!transcript){setError("Hãy ghi âm trước!"); return;}
    setLoading(true); setError("");
    try{
      const res=await fetch("/api/pronunciation-check",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({original:sentence,transcript,level}),
      });
      const d=await res.json();
      if(!d.ok)throw new Error(d.error);
      setResult(d.result);
      setPracticed(p=>p+1);
    }catch(e:any){setError(e.message);}
    finally{setLoading(false);}
  };

  const lm=LEVEL_META[level];
  const scoreColor=(a:number)=>a>=80?"hsl(var(--accent))":a>=60?"hsl(var(--level-b1))":a>=40?"hsl(var(--level-b2))":"hsl(var(--error))";

  return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{maxWidth:"700px",margin:"0 auto",padding:"2rem 1.5rem"}}>

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:"2rem"}}>
          <div style={{fontSize:"2.75rem",marginBottom:"0.625rem"}}>🎤</div>
          <h1 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.375rem"}}>Luyện Phát Âm</h1>
          <p style={{color:"hsl(var(--text-muted))",fontSize:"0.88rem"}}>Đọc câu → AI chấm điểm phát âm của bạn</p>
          {practiced>0&&<div style={{marginTop:"0.5rem",fontSize:"0.78rem",color:"hsl(var(--accent))"}}>✨ Đã luyện {practiced} câu hôm nay</div>}
        </div>

        {/* Level selector */}
        <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1rem 1.25rem",marginBottom:"1.25rem"}}>
          <div style={{fontSize:"0.78rem",fontWeight:700,color:"hsl(var(--text-muted))",marginBottom:"0.5rem"}}>📊 Cấp độ:</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:"0.4rem"}}>
            {LEVELS.map(lvl=>{const m=LEVEL_META[lvl];const sel=level===lvl;return(
              <button key={lvl} onClick={()=>setLevel(lvl)} style={{padding:"0.375rem 0.25rem",borderRadius:"var(--radius-sm)",border:`2px solid ${sel?m.color:"hsl(var(--border))"}`,background:sel?`${m.color}18`:"transparent",cursor:"pointer",transition:"all 0.15s"}}>
                <span className={m.badge} style={{display:"block",fontSize:"0.78rem",fontWeight:800}}>{lvl}</span>
              </button>
            );})}
          </div>
        </div>

        {/* Sentence card */}
        <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.5rem",marginBottom:"1.25rem",textAlign:"center"}}>
          <div style={{fontSize:"0.75rem",fontWeight:700,color:"hsl(var(--text-muted))",marginBottom:"1rem",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.35rem"}}>
            <Volume2 size={13}/> Câu cần đọc — nhấn 🔊 để nghe mẫu
          </div>
          {loadingSentence?(
            <div style={{display:"flex",justifyContent:"center",padding:"1rem"}}><Loader2 size={22} style={{animation:"spin 1s linear infinite",color:"hsl(var(--primary))"}}/></div>
          ):(
            <div style={{fontSize:"1.15rem",fontWeight:700,lineHeight:1.6,marginBottom:"1.25rem",color:"hsl(var(--text))"}}>{sentence}</div>
          )}
          <div style={{display:"flex",gap:"0.75rem",justifyContent:"center"}}>
            <button onClick={()=>speak(sentence)} className="btn-ghost" style={{padding:"0.5rem 1.25rem",fontSize:"0.85rem",display:"flex",alignItems:"center",gap:"0.4rem"}}>
              <Volume2 size={15}/> Nghe mẫu
            </button>
            <button onClick={()=>fetchSentence(level)} className="btn-ghost" style={{padding:"0.5rem 1rem"}}>
              <RotateCcw size={15}/>
            </button>
          </div>
        </div>

        {/* Record button */}
        <div style={{textAlign:"center",marginBottom:"1.25rem"}}>
          <button
            onClick={toggleRecording}
            style={{
              width:"88px",height:"88px",borderRadius:"50%",border:"none",cursor:"pointer",
              background:recording?"hsl(var(--error))":"linear-gradient(135deg,hsl(var(--primary)),hsl(var(--secondary)))",
              color:"white",display:"inline-flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.25rem",
              boxShadow:recording?"0 0 0 8px hsl(var(--error)/0.25),0 0 40px hsl(var(--error)/0.3)":"var(--shadow-primary)",
              transition:"all 0.2s",fontSize:"0.68rem",fontWeight:700,
              animation:recording?"pulse-ring 1.5s ease-in-out infinite":"none",
            }}
          >
            {recording?<><MicOff size={26}/> Dừng</>:<><Mic size={26}/> Ghi âm</>}
          </button>
          <div style={{marginTop:"0.75rem",fontSize:"0.78rem",color:"hsl(var(--text-muted))"}}>
            {recording?"🔴 Đang ghi âm... Nói to và rõ ràng":"Nhấn để bắt đầu ghi âm"}
          </div>
        </div>

        {/* Transcript */}
        {transcript&&(
          <div className="glass" style={{borderRadius:"var(--radius)",padding:"1rem 1.25rem",marginBottom:"1rem",textAlign:"center"}}>
            <div style={{fontSize:"0.72rem",fontWeight:700,color:"hsl(var(--text-muted))",marginBottom:"0.5rem"}}>🗣️ AI nghe được:</div>
            <div style={{fontSize:"0.95rem",fontStyle:"italic",color:"hsl(var(--text))"}}>&ldquo;{transcript}&rdquo;</div>
            <button onClick={checkPronunciation} disabled={loading} className="btn-primary" style={{marginTop:"0.875rem",padding:"0.6rem 1.75rem",fontSize:"0.875rem"}}>
              {loading?<><Loader2 size={15} style={{animation:"spin 1s linear infinite"}}/> Đang chấm...</>:<><Sparkles size={15}/> Chấm điểm phát âm</>}
            </button>
          </div>
        )}

        {error&&<div style={{color:"hsl(var(--error))",fontSize:"0.82rem",marginBottom:"0.875rem",textAlign:"center"}}>{error}</div>}

        {/* Result */}
        {result&&(
          <div style={{display:"flex",flexDirection:"column",gap:"0.875rem"}}>

            {/* Score */}
            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.5rem",display:"flex",alignItems:"center",gap:"1.5rem"}}>
              <div style={{textAlign:"center",flexShrink:0}}>
                <div style={{width:"80px",height:"80px",borderRadius:"50%",border:`4px solid ${scoreColor(result.accuracy)}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:`0 0 24px ${scoreColor(result.accuracy)}40`}}>
                  <div style={{fontSize:"1.5rem",fontWeight:900,color:scoreColor(result.accuracy),lineHeight:1}}>{result.accuracy}</div>
                  <div style={{fontSize:"0.58rem",color:"hsl(var(--text-muted))"}}>%</div>
                </div>
                <div style={{fontSize:"0.7rem",marginTop:"0.3rem",color:scoreColor(result.accuracy),fontWeight:700}}>{result.grade}</div>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:"0.84rem",lineHeight:1.65,color:"hsl(var(--text-muted))",marginBottom:"0.625rem"}}>{result.feedbackVi}</div>
                {result.ipaPronunciation&&<div style={{fontSize:"0.78rem",color:"hsl(var(--primary))",fontFamily:"monospace"}}>/{result.ipaPronunciation}/</div>}
              </div>
            </div>

            {/* Correct/Missed words */}
            {(result.correct.length>0||result.missed.length>0)&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.75rem"}}>
                {result.correct.length>0&&(
                  <div className="glass" style={{borderRadius:"var(--radius)",padding:"0.875rem"}}>
                    <div style={{fontSize:"0.72rem",fontWeight:700,color:"hsl(var(--accent))",marginBottom:"0.5rem",display:"flex",alignItems:"center",gap:"0.25rem"}}><CheckCircle size={12}/> Đọc đúng</div>
                    {result.correct.map((w,i)=><span key={i} style={{display:"inline-block",margin:"0.15rem",padding:"0.15rem 0.5rem",background:"hsl(var(--accent)/0.15)",border:"1px solid hsl(var(--accent)/0.3)",borderRadius:"9999px",fontSize:"0.78rem",color:"hsl(var(--accent))"}}>{w}</span>)}
                  </div>
                )}
                {result.missed.length>0&&(
                  <div className="glass" style={{borderRadius:"var(--radius)",padding:"0.875rem"}}>
                    <div style={{fontSize:"0.72rem",fontWeight:700,color:"hsl(var(--error))",marginBottom:"0.5rem",display:"flex",alignItems:"center",gap:"0.25rem"}}><XCircle size={12}/> Cần luyện</div>
                    {result.missed.map((w,i)=><span key={i} style={{display:"inline-block",margin:"0.15rem",padding:"0.15rem 0.5rem",background:"hsl(var(--error)/0.15)",border:"1px solid hsl(var(--error)/0.3)",borderRadius:"9999px",fontSize:"0.78rem",color:"hsl(var(--error))"}}>{w}</span>)}
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            {result.tips.length>0&&(
              <div className="glass" style={{borderRadius:"var(--radius)",padding:"0.875rem 1.125rem"}}>
                <div style={{fontSize:"0.75rem",fontWeight:700,color:"hsl(var(--primary))",marginBottom:"0.5rem"}}>💡 Mẹo phát âm</div>
                {result.tips.map((t,i)=>(
                  <div key={i} style={{fontSize:"0.8rem",color:"hsl(var(--text-muted))",display:"flex",gap:"0.375rem",marginBottom:"0.3rem"}}>
                    <span style={{color:"hsl(var(--primary))",flexShrink:0}}>→</span>{t}
                  </div>
                ))}
              </div>
            )}

            {/* Try again */}
            <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",paddingBottom:"1rem"}}>
              <button onClick={()=>{setResult(null);setTranscript("");}} className="btn-primary" style={{padding:"0.625rem 1.5rem"}}><Mic size={15}/> Đọc lại</button>
              <button onClick={()=>{fetchSentence(level);setResult(null);setTranscript("");}} className="btn-ghost" style={{padding:"0.625rem 1.25rem"}}><ChevronRight size={15}/> Câu mới</button>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse-ring{0%,100%{box-shadow:0 0 0 4px hsl(var(--error)/0.3)}50%{box-shadow:0 0 0 12px hsl(var(--error)/0.1)}}
      `}</style>
    </div>
  );
}
