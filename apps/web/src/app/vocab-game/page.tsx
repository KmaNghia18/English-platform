"use client";
import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Gamepad2, Clock, Star, RotateCcw, ChevronRight, Trophy, Zap } from "lucide-react";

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

type GameMode = "speed" | "fillblank" | "match";
interface Word { word:string; meaning:string; exampleSentence?:string; }

// Static word pools per level for offline play
const WORD_POOLS: Record<Level, Word[]> = {
  A1: [
    {word:"apple",meaning:"quả táo",exampleSentence:"I eat an ___ every day."},
    {word:"book",meaning:"quyển sách",exampleSentence:"She reads a ___ at night."},
    {word:"cat",meaning:"con mèo",exampleSentence:"The ___ is sleeping."},
    {word:"dog",meaning:"con chó",exampleSentence:"My ___ is very friendly."},
    {word:"house",meaning:"ngôi nhà",exampleSentence:"We live in a big ___."},
    {word:"water",meaning:"nước",exampleSentence:"Drink more ___ every day."},
    {word:"happy",meaning:"vui vẻ",exampleSentence:"She feels ___ today."},
    {word:"school",meaning:"trường học",exampleSentence:"He goes to ___ by bus."},
    {word:"friend",meaning:"bạn bè",exampleSentence:"She is my best ___."},
    {word:"food",meaning:"thức ăn",exampleSentence:"This ___ smells delicious."},
  ],
  A2: [
    {word:"travel",meaning:"du lịch",exampleSentence:"I love to ___ on weekends."},
    {word:"weather",meaning:"thời tiết",exampleSentence:"The ___ is cold today."},
    {word:"market",meaning:"chợ",exampleSentence:"We buy vegetables at the ___."},
    {word:"hobby",meaning:"sở thích",exampleSentence:"Reading is my favourite ___."},
    {word:"neighbour",meaning:"hàng xóm",exampleSentence:"My ___ is very kind."},
    {word:"busy",meaning:"bận rộn",exampleSentence:"She is very ___ at work."},
    {word:"early",meaning:"sớm",exampleSentence:"He wakes up ___ every morning."},
    {word:"healthy",meaning:"khỏe mạnh",exampleSentence:"Eating vegetables keeps you ___."},
    {word:"careful",meaning:"cẩn thận",exampleSentence:"Be ___ when you cross the road."},
    {word:"message",meaning:"tin nhắn",exampleSentence:"She sent me a ___ yesterday."},
  ],
  B1: [
    {word:"opportunity",meaning:"cơ hội",exampleSentence:"This job is a great ___."},
    {word:"environment",meaning:"môi trường",exampleSentence:"We must protect the ___."},
    {word:"experience",meaning:"kinh nghiệm",exampleSentence:"He has a lot of work ___."},
    {word:"research",meaning:"nghiên cứu",exampleSentence:"Scientists conduct ___ on this topic."},
    {word:"government",meaning:"chính phủ",exampleSentence:"The ___ passed a new law."},
    {word:"technology",meaning:"công nghệ",exampleSentence:"___ changes our lives every day."},
    {word:"improve",meaning:"cải thiện",exampleSentence:"You need to ___ your grammar."},
    {word:"suggest",meaning:"gợi ý",exampleSentence:"I ___ you study every day."},
    {word:"although",meaning:"mặc dù",exampleSentence:"___ it was raining, they went out."},
    {word:"however",meaning:"tuy nhiên",exampleSentence:"It's expensive; ___, it's worth it."},
  ],
  B2: [
    {word:"consequence",meaning:"hậu quả",exampleSentence:"Pollution has serious ___s."},
    {word:"sustainable",meaning:"bền vững",exampleSentence:"We need ___ development."},
    {word:"infrastructure",meaning:"cơ sở hạ tầng",exampleSentence:"The city needs better ___."},
    {word:"negotiate",meaning:"đàm phán",exampleSentence:"They had to ___ a deal."},
    {word:"implement",meaning:"thực hiện",exampleSentence:"The plan was hard to ___."},
    {word:"controversial",meaning:"gây tranh cãi",exampleSentence:"This is a very ___ topic."},
    {word:"perspectives",meaning:"quan điểm",exampleSentence:"There are many ___ on this issue."},
    {word:"significant",meaning:"đáng kể",exampleSentence:"She made a ___ contribution."},
    {word:"nevertheless",meaning:"tuy vậy",exampleSentence:"It was hard; ___, she succeeded."},
    {word:"whereas",meaning:"trong khi đó",exampleSentence:"He likes tea, ___ she prefers coffee."},
  ],
  C1: [
    {word:"paradigm",meaning:"mô hình tư duy",exampleSentence:"This discovery shifted the scientific ___."},
    {word:"nuance",meaning:"sắc thái",exampleSentence:"Her argument lacked ___."},
    {word:"rhetoric",meaning:"thuật hùng biện",exampleSentence:"Political ___ can mislead voters."},
    {word:"ambiguous",meaning:"mơ hồ",exampleSentence:"The contract language was ___."},
    {word:"coherent",meaning:"mạch lạc",exampleSentence:"Her essay was well-structured and ___."},
    {word:"proliferate",meaning:"phát triển nhanh chóng",exampleSentence:"Fake news tends to ___ online."},
    {word:"meticulous",meaning:"tỉ mỉ, cẩn thận",exampleSentence:"She was ___ in her research."},
    {word:"inherent",meaning:"vốn có, cố hữu",exampleSentence:"There are ___ risks in every business."},
    {word:"undermine",meaning:"làm suy yếu",exampleSentence:"Corruption can ___ public trust."},
    {word:"culminate",meaning:"đạt đỉnh điểm",exampleSentence:"Years of work ___ in this discovery."},
  ],
  C2: [
    {word:"epistemology",meaning:"nhận thức luận",exampleSentence:"___ studies the nature of knowledge."},
    {word:"hegemony",meaning:"bá quyền",exampleSentence:"Cultural ___ shapes global media."},
    {word:"juxtapose",meaning:"đặt cạnh nhau để so sánh",exampleSentence:"The artist ___ old and new images."},
    {word:"ostensibly",meaning:"bề ngoài có vẻ",exampleSentence:"The law was ___ for public safety."},
    {word:"propitious",meaning:"thuận lợi",exampleSentence:"The timing was ___ for reform."},
    {word:"equivocate",meaning:"nói nước đôi",exampleSentence:"Politicians often ___ on key issues."},
    {word:"verisimilitude",meaning:"vẻ thật, sự chân thực",exampleSentence:"The novel's ___ impressed critics."},
    {word:"ameliorate",meaning:"làm cho tốt hơn",exampleSentence:"Aid can ___ poverty in the region."},
    {word:"recalcitrant",meaning:"ngoan cố, không chịu nghe",exampleSentence:"The ___ student refused to comply."},
    {word:"perspicacious",meaning:"tinh tế, sâu sắc",exampleSentence:"A ___ leader sees problems early."},
  ],
};

type GameState = "select"|"playing"|"result";
type Phase = "speed"|"fillblank"|"match";

function shuffle<T>(arr:T[]):T[]{return [...arr].sort(()=>Math.random()-0.5);}

export default function VocabGamePage() {
  const getCookie=(n:string)=>typeof document!=="undefined"?decodeURIComponent(document.cookie.split("; ").find(r=>r.startsWith(n+"="))?.split("=")[1]??""):"";
  const cookieLevel=(getCookie("user_level")||"A1") as Level;
  const navUser=getCookie("user_name")?{name:getCookie("user_name"),email:"",currentLevel:cookieLevel}:null;

  const [level,setLevel]=useState<Level>(cookieLevel);
  const [gameState,setGameState]=useState<GameState>("select");
  const [phase,setPhase]=useState<Phase>("speed");
  const [words,setWords]=useState<Word[]>([]);
  const [qi,setQi]=useState(0);
  const [score,setScore]=useState(0);
  const [timer,setTimer]=useState(0);
  const [chosen,setChosen]=useState<string|null>(null);
  const [feedback,setFeedback]=useState<"correct"|"wrong"|null>(null);
  const [fillInput,setFillInput]=useState("");
  const [matchPairs,setMatchPairs]=useState<{left:string;right:string;matched:boolean}[]>([]);
  const [matchSel,setMatchSel]=useState<{side:"left"|"right";val:string}|null>(null);
  const [matchError,setMatchError]=useState<string|null>(null);
  const timerRef=useRef<any>(null);

  const lm=LEVEL_META[level];

  const startGame=()=>{
    const pool=shuffle(WORD_POOLS[level]).slice(0,10);
    setWords(pool);setQi(0);setScore(0);setPhase("speed");setGameState("playing");setChosen(null);setFeedback(null);setFillInput("");
    startTimer(10);
  };

  const startTimer=(secs:number)=>{
    clearInterval(timerRef.current);
    setTimer(secs);
    timerRef.current=setInterval(()=>{
      setTimer(t=>{
        if(t<=1){clearInterval(timerRef.current);handleTimeUp();return 0;}
        return t-1;
      });
    },1000);
  };

  useEffect(()=>()=>clearInterval(timerRef.current),[]);

  const handleTimeUp=()=>{
    setFeedback("wrong");
    setTimeout(()=>nextQuestion(),900);
  };

  const nextQuestion=()=>{
    clearInterval(timerRef.current);
    setChosen(null);setFeedback(null);setFillInput("");
    const nextQi=qi+1;
    if(nextQi>=words.length){
      if(phase==="speed") startPhase("fillblank");
      else if(phase==="fillblank") startPhase("match");
      else setGameState("result");
      return;
    }
    setQi(nextQi);
    const t=phase==="speed"?10:phase==="fillblank"?20:0;
    if(t>0) startTimer(t);
  };

  const startPhase=(p:Phase)=>{
    setPhase(p);setQi(0);setChosen(null);setFeedback(null);setFillInput("");
    if(p==="match"){
      const pool=shuffle(words).slice(0,6);
      const left=shuffle(pool.map(w=>w.word));
      const right=shuffle(pool.map(w=>w.meaning));
      setMatchPairs(pool.map((w,i)=>({left:left[i],right:right[i],matched:false})));
      setMatchSel(null);setMatchError(null);
    } else {
      startTimer(p==="speed"?10:20);
    }
  };

  const answerSpeed=(opt:string)=>{
    if(feedback)return;
    clearInterval(timerRef.current);
    const correct=words[qi].meaning===opt;
    setChosen(opt);setFeedback(correct?"correct":"wrong");
    if(correct)setScore(s=>s+1);
    setTimeout(nextQuestion,800);
  };

  const submitFill=()=>{
    if(feedback)return;
    clearInterval(timerRef.current);
    const correct=fillInput.trim().toLowerCase()===words[qi].word.toLowerCase();
    setFeedback(correct?"correct":"wrong");
    if(correct)setScore(s=>s+1);
    setTimeout(nextQuestion,900);
  };

  const handleMatch=(side:"left"|"right",val:string)=>{
    if(matchPairs.find(p=>side==="left"?p.left===val:p.right===val)?.matched)return;
    if(!matchSel){setMatchSel({side,val});}
    else{
      if(matchSel.side===side){setMatchSel({side,val});return;}
      const wordSide=matchSel.side==="left"?matchSel.val:val;
      const meanSide=matchSel.side==="right"?matchSel.val:val;
      const isMatch=words.some(w=>w.word===wordSide&&w.meaning===meanSide);
      if(isMatch){
        setMatchPairs(p=>p.map(pair=>pair.left===wordSide||pair.right===meanSide?{...pair,matched:true}:pair));
        setScore(s=>s+1);setMatchError(null);setMatchSel(null);
        const allDone=matchPairs.filter(p=>!p.matched).length<=1;
        if(allDone) setTimeout(()=>setGameState("result"),500);
      } else {
        setMatchError(`${wordSide} ≠ ${meanSide}`);
        setTimeout(()=>{setMatchError(null);setMatchSel(null);},800);
      }
    }
  };

  const totalQuestions=phase==="match"?words.slice(0,6).length:(words.length*2+words.slice(0,6).length);
  const maxScore=words.length+words.length+words.slice(0,6).length;
  const pct=Math.round((score/maxScore)*100);
  const sc=(p:number)=>p>=80?"hsl(var(--accent))":p>=60?"hsl(var(--level-b1))":p>=40?"hsl(var(--level-b2))":"hsl(var(--error))";

  if(gameState==="select") return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{maxWidth:"680px",margin:"0 auto",padding:"2rem 1.5rem",textAlign:"center"}}>
        <div style={{fontSize:"2.75rem",marginBottom:"0.625rem"}}>🎮</div>
        <h1 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.375rem"}}>Vocabulary Game</h1>
        <p style={{color:"hsl(var(--text-muted))",fontSize:"0.88rem",marginBottom:"2rem"}}>3 vòng: Speed Quiz → Điền từ → Matching — Ghi điểm cao nhất!</p>

        <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.125rem 1.5rem",marginBottom:"1.5rem"}}>
          <div style={{fontSize:"0.78rem",fontWeight:700,color:"hsl(var(--text-muted))",marginBottom:"0.5rem"}}>📊 Cấp độ:</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:"0.4rem"}}>
            {LEVELS.map(lvl=>{const m=LEVEL_META[lvl];const sel=level===lvl;return(
              <button key={lvl} onClick={()=>setLevel(lvl)} style={{padding:"0.375rem 0.25rem",borderRadius:"var(--radius-sm)",border:`2px solid ${sel?m.color:"hsl(var(--border))"}`,background:sel?`${m.color}18`:"transparent",cursor:"pointer",transition:"all 0.15s"}}>
                <span className={m.badge} style={{display:"block",fontSize:"0.78rem",fontWeight:800}}>{lvl}</span>
              </button>
            );})}
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0.875rem",marginBottom:"1.75rem"}}>
          {[{icon:"⚡",name:"Speed Quiz",desc:"4 lựa chọn, 10 giây mỗi câu"},
            {icon:"✏️",name:"Điền từ",desc:"Điền từ tiếng Anh vào chỗ trống"},
            {icon:"🔗",name:"Matching",desc:"Nối từ với nghĩa đúng"},
          ].map(g=>(
            <div key={g.name} className="glass" style={{borderRadius:"var(--radius)",padding:"0.875rem",textAlign:"center"}}>
              <div style={{fontSize:"1.5rem",marginBottom:"0.25rem"}}>{g.icon}</div>
              <div style={{fontWeight:700,fontSize:"0.8rem",marginBottom:"0.25rem"}}>{g.name}</div>
              <div style={{fontSize:"0.68rem",color:"hsl(var(--text-muted))"}}>{g.desc}</div>
            </div>
          ))}
        </div>

        <button onClick={startGame} className="btn-primary" style={{padding:"0.875rem 2.5rem",fontSize:"1rem"}}>
          <Gamepad2 size={18}/> Bắt đầu chơi — {level}
        </button>
      </div>
    </div>
  );

  if(gameState==="result") return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{maxWidth:"600px",margin:"0 auto",padding:"2rem 1.5rem",textAlign:"center"}}>
        <div style={{fontSize:"3rem",marginBottom:"0.5rem"}}>🏆</div>
        <h1 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.5rem"}}>Kết quả</h1>
        <div style={{marginBottom:"2rem"}}>
          <div style={{width:"110px",height:"110px",borderRadius:"50%",border:`5px solid ${sc(pct)}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",margin:"0 auto 1rem",boxShadow:`0 0 32px ${sc(pct)}40`}}>
            <div style={{fontSize:"2rem",fontWeight:900,color:sc(pct)}}>{pct}%</div>
          </div>
          <div style={{fontWeight:700,fontSize:"1.1rem",color:sc(pct)}}>{pct>=80?"Xuất sắc! 🏆":pct>=60?"Tốt lắm! 👍":pct>=40?"Khá ổn 💪":"Cần luyện thêm 📚"}</div>
          <div style={{color:"hsl(var(--text-muted))",fontSize:"0.85rem",marginTop:"0.25rem"}}>Điểm: {score}/{maxScore} — Cấp {level}</div>
        </div>
        <div style={{display:"flex",gap:"0.75rem",justifyContent:"center"}}>
          <button onClick={startGame} className="btn-primary" style={{padding:"0.75rem 1.75rem"}}><RotateCcw size={15}/> Chơi lại</button>
          <button onClick={()=>setGameState("select")} className="btn-ghost" style={{padding:"0.75rem 1.5rem"}}>Đổi cấp</button>
        </div>
      </div>
    </div>
  );

  const currentWord=words[qi];
  const PHASE_LABELS:Record<Phase,string>={"speed":"⚡ Speed Quiz","fillblank":"✏️ Điền từ","match":"🔗 Matching"};

  return(
    <div style={{minHeight:"100vh"}}>
      <Navbar user={navUser}/>
      <div style={{maxWidth:"640px",margin:"0 auto",padding:"2rem 1.5rem"}}>

        {/* HUD */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem"}}>
          <div style={{display:"flex",gap:"0.5rem",alignItems:"center"}}>
            <span className={lm.badge} style={{padding:"0.15rem 0.5rem",borderRadius:"9999px",fontSize:"0.7rem",fontWeight:800}}>{level}</span>
            <span style={{fontSize:"0.8rem",fontWeight:700}}>{PHASE_LABELS[phase]}</span>
          </div>
          <div style={{display:"flex",gap:"0.875rem",alignItems:"center"}}>
            <div style={{display:"flex",alignItems:"center",gap:"0.3rem",color:"hsl(var(--accent))",fontWeight:700}}>
              <Star size={14}/>{score}
            </div>
            {phase!=="match"&&<div style={{display:"flex",alignItems:"center",gap:"0.3rem",color:timer<=3?"hsl(var(--error))":"hsl(var(--text-muted))",fontWeight:700,fontSize:"0.9rem"}}>
              <Clock size={14}/>{timer}s
            </div>}
          </div>
        </div>

        {/* Timer bar */}
        {phase!=="match"&&<div style={{height:"4px",background:"hsl(var(--bg-hover))",borderRadius:"9999px",marginBottom:"1.5rem",overflow:"hidden"}}>
          <div style={{height:"100%",background:timer<=3?"hsl(var(--error))":"hsl(var(--accent))",width:`${(timer/(phase==="speed"?10:20))*100}%`,transition:"width 1s linear",borderRadius:"9999px"}}/>
        </div>}

        {/* Progress */}
        {phase!=="match"&&<div style={{fontSize:"0.72rem",color:"hsl(var(--text-muted))",marginBottom:"1rem",textAlign:"center"}}>
          Câu {qi+1} / {words.length}
        </div>}

        {/* PHASE: Speed */}
        {phase==="speed"&&currentWord&&(
          <div>
            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.75rem",textAlign:"center",marginBottom:"1rem"}}>
              <div style={{fontSize:"0.72rem",color:"hsl(var(--text-muted))",marginBottom:"0.5rem"}}>Nghĩa của từ:</div>
              <div style={{fontSize:"1.4rem",fontWeight:800}}>{currentWord.meaning}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.625rem"}}>
              {shuffle([currentWord.word,...shuffle(words.filter((_,i)=>i!==qi)).slice(0,3).map(w=>w.word)]).map(opt=>{
                const isRight=opt===currentWord.word;
                const isChosen=chosen===opt;
                return(
                  <button key={opt} onClick={()=>answerSpeed(opt)}
                    style={{padding:"0.875rem",borderRadius:"var(--radius)",fontWeight:700,fontSize:"0.9rem",cursor:feedback?"default":"pointer",transition:"all 0.15s",
                      border:`2px solid ${feedback&&isRight?"hsl(var(--accent))":feedback&&isChosen&&!isRight?"hsl(var(--error))":isChosen?"hsl(var(--primary))":"hsl(var(--border))"}`,
                      background:feedback&&isRight?"hsl(var(--accent)/0.15)":feedback&&isChosen&&!isRight?"hsl(var(--error)/0.12)":"hsl(var(--bg-card))",
                      color:feedback&&isRight?"hsl(var(--accent))":feedback&&isChosen&&!isRight?"hsl(var(--error))":"hsl(var(--text))",
                    }}>{opt}</button>
                );
              })}
            </div>
          </div>
        )}

        {/* PHASE: Fill blank */}
        {phase==="fillblank"&&currentWord&&(
          <div>
            <div className="glass" style={{borderRadius:"var(--radius-lg)",padding:"1.75rem",textAlign:"center",marginBottom:"1rem"}}>
              <div style={{fontSize:"0.72rem",color:"hsl(var(--text-muted))",marginBottom:"0.625rem"}}>Điền từ tiếng Anh:</div>
              <div style={{fontSize:"1rem",lineHeight:1.7,marginBottom:"1rem"}}>{currentWord.exampleSentence||`The word meaning "${currentWord.meaning}" is: ___`}</div>
              <div style={{fontSize:"0.78rem",color:"hsl(var(--text-muted))"}}>Nghĩa: <strong>{currentWord.meaning}</strong></div>
            </div>
            <div style={{display:"flex",gap:"0.625rem"}}>
              <input value={fillInput} onChange={e=>setFillInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")submitFill();}} placeholder="Nhập từ tiếng Anh..." disabled={!!feedback}
                className="input-field" style={{flex:1,padding:"0.75rem 1rem",borderColor:feedback==="correct"?"hsl(var(--accent))":feedback==="wrong"?"hsl(var(--error))":undefined}}/>
              <button onClick={submitFill} disabled={!fillInput.trim()||!!feedback} className="btn-primary" style={{padding:"0.75rem 1.25rem"}}>OK</button>
            </div>
            {feedback&&<div style={{marginTop:"0.5rem",textAlign:"center",fontWeight:700,color:feedback==="correct"?"hsl(var(--accent))":"hsl(var(--error))"}}>
              {feedback==="correct"?"✅ Đúng!":"❌ Sai! Đáp án: "+currentWord.word}
            </div>}
          </div>
        )}

        {/* PHASE: Match */}
        {phase==="match"&&(
          <div>
            <div style={{fontSize:"0.82rem",color:"hsl(var(--text-muted))",textAlign:"center",marginBottom:"1rem"}}>Nối từ tiếng Anh với nghĩa tiếng Việt</div>
            {matchError&&<div style={{textAlign:"center",color:"hsl(var(--error))",fontWeight:700,marginBottom:"0.625rem",fontSize:"0.82rem"}}>❌ {matchError}</div>}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.625rem"}}>
              <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
                {matchPairs.map((p,i)=>{
                  const isSel=matchSel?.side==="left"&&matchSel.val===p.left;
                  return(
                    <button key={i} onClick={()=>handleMatch("left",p.left)} disabled={p.matched}
                      style={{padding:"0.625rem 0.875rem",borderRadius:"var(--radius)",fontWeight:700,fontSize:"0.85rem",cursor:p.matched?"default":"pointer",transition:"all 0.15s",
                        border:`2px solid ${p.matched?"hsl(var(--accent))":isSel?"hsl(var(--primary))":"hsl(var(--border))"}`,
                        background:p.matched?"hsl(var(--accent)/0.15)":isSel?"hsl(var(--primary)/0.15)":"hsl(var(--bg-card))",
                        color:p.matched?"hsl(var(--accent))":isSel?"hsl(var(--primary))":"hsl(var(--text))",
                        opacity:p.matched?0.6:1,
                      }}>{p.left}</button>
                  );
                })}
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:"0.5rem"}}>
                {matchPairs.map((p,i)=>{
                  const isSel=matchSel?.side==="right"&&matchSel.val===p.right;
                  const isDone=words.some(w=>w.meaning===p.right&&matchPairs.find(mp=>mp.left===w.word)?.matched);
                  return(
                    <button key={i} onClick={()=>handleMatch("right",p.right)} disabled={isDone}
                      style={{padding:"0.625rem 0.875rem",borderRadius:"var(--radius)",fontSize:"0.82rem",cursor:isDone?"default":"pointer",transition:"all 0.15s",
                        border:`2px solid ${isDone?"hsl(var(--accent))":isSel?"hsl(var(--secondary))":"hsl(var(--border))"}`,
                        background:isDone?"hsl(var(--accent)/0.12)":isSel?"hsl(var(--secondary)/0.15)":"hsl(var(--bg-card))",
                        color:isDone?"hsl(var(--accent))":isSel?"hsl(var(--secondary))":"hsl(var(--text-muted))",
                        opacity:isDone?0.6:1,
                      }}>{p.right}</button>
                  );
                })}
              </div>
            </div>
            <div style={{textAlign:"center",marginTop:"1rem",fontSize:"0.8rem",color:"hsl(var(--text-muted))"}}>
              {matchPairs.filter(p=>p.matched).length}/{matchPairs.length} cặp đã nối
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
