const lessons=[
["01","AI小语，你好！","Chào bạn!","12 từ mới"],
["02","我叫李文","Tôi tên là Lý Văn","15 từ mới"],
["03","我是中国人","Tôi là người Trung Quốc","22 từ mới"],
["04","我有两个孩子","Tôi có hai người con","21 từ mới"],
["05","今天我休息","Hôm nay tôi nghỉ","—"],
["06","你的手机号是多少？","Số điện thoại của bạn là bao nhiêu?","—"],
["07","我晚上六点半下班","Tôi tan làm lúc 6:30 tối","—"],
["08","我爸爸也在医院工作","Bố tôi cũng làm việc ở bệnh viện","—"],
["09","我明天上午在学校学习","Sáng mai tôi học ở trường","—"],
["10","这儿的苹果真便宜！","Táo ở đây thật rẻ!","—"],
["11","我读大学呢","Tôi đang học đại học","—"],
["12","昨天下雪了","Hôm qua tuyết rơi","—"],
["13","请给我一杯茶","Cho tôi một cốc trà","—"],
["14","我看了一个电影","Tôi đã xem một bộ phim","—"],
["15","大兴机场见！","Hẹn gặp ở sân bay Đại Hưng!","—"]
];
const quizzes=[
["“你好” nghĩa là gì?",["Cảm ơn","Xin chào","Tạm biệt","Xin lỗi"],1],
["“我” có nghĩa là gì?",["Bạn","Anh ấy","Tôi","Chúng tôi"],2],
["Chọn câu đúng với “Tôi là người Trung Quốc.”",["我是中国人。","我有中国人。","我在中国人。","我是学生。"],0]
];
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

function route(){
  const key=location.hash.slice(1)||"home";
  const valid=["home","learn","practice","speak","listen","fill","notes","about"];
  const id=valid.includes(key)?key:"home";
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===id));
  $$("[data-route]").forEach(a=>a.classList.toggle("active",a.dataset.route===id));
  $(".main-nav")?.classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
window.addEventListener("hashchange",route);
$$("[data-route]").forEach(el=>el.addEventListener("click",e=>{
  const target=el.dataset.route;
  if(target){location.hash=target}
}));

const lessonList=$("#lessonList");
lessonList.innerHTML=lessons.map((l,i)=>`<a class="lesson-item" href="#learn"><span class="lesson-number">${l[0]}</span><div><h3>${l[1]}</h3><p>${l[2]} · ${l[3]}</p></div><span class="lesson-arrow">${i===0?"→":"·"}</span></a>`).join("");

const today=new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date());
$("#todayLabel").textContent=today;

let quizIndex=0,quizAnswered=false;
function renderQuiz(){
  const q=quizzes[quizIndex];
  $("#quizCount").textContent=`Câu ${quizIndex+1} / ${quizzes.length}`;
  $("#quizBody").innerHTML=`<h2 class="quiz-question">${q[0]}</h2><div class="quiz-options">${q[1].map((o,i)=>`<button data-answer="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div>`;
  $("#quizResult").textContent="";
  $("#nextQuiz").textContent="Chọn đáp án";
  quizAnswered=false;
  $$("#quizBody button").forEach(b=>b.onclick=()=>answerQuiz(Number(b.dataset.answer)));
}
function answerQuiz(choice){
  if(quizAnswered)return;
  quizAnswered=true;
  const correct=quizzes[quizIndex][2];
  $("#quizResult").textContent=choice===correct?"✓ Chính xác!":"→ Chưa đúng, thử nhớ lại nhé.";
  $("#nextQuiz").textContent=quizIndex<quizzes.length-1?"Câu tiếp theo":"Làm lại";
}
$("#nextQuiz").onclick=()=>{
  if(!quizAnswered){$("#quizResult").textContent="Chọn một đáp án trước nhé.";return}
  quizIndex=quizIndex<quizzes.length-1?quizIndex+1:0;
  renderQuiz();
};
renderQuiz();

function speak(text,rate=.8){
  if(!("speechSynthesis" in window)){alert("Trình duyệt này chưa hỗ trợ phát âm.");return}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang="zh-CN";u.rate=rate;u.pitch=1;
  const voices=speechSynthesis.getVoices();
  u.voice=voices.find(v=>/^zh-CN/i.test(v.lang))||voices.find(v=>/^zh/i.test(v.lang))||null;
  speechSynthesis.speak(u);
}
$$("[data-speak]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.speak,Number($("#rate")?.value||.8))));

const speakBtn=$("#speakBtn");
const speechStatus=$("#speechStatus");
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SpeechRecognition){
  const recognition=new SpeechRecognition();
  recognition.lang="zh-CN";recognition.interimResults=false;recognition.maxAlternatives=1;
  speakBtn.onclick=()=>{recognition.start();speakBtn.classList.add("listening");speechStatus.textContent="Đang nghe… hãy nói tiếng Trung.";};
  recognition.onresult=e=>{
    const text=e.results[0][0].transcript;
    $("#chatWindow").insertAdjacentHTML("beforeend",`<div class="bubble"><strong>Bạn</strong><p>${text}</p></div>`);
    speechStatus.textContent="Đã nhận: "+text;
  };
  recognition.onerror=()=>speechStatus.textContent="Chưa nghe rõ. Thử nói chậm hơn nhé.";
  recognition.onend=()=>speakBtn.classList.remove("listening");
}else{
  speakBtn.disabled=true;speechStatus.textContent="Trình duyệt chưa hỗ trợ nhận diện giọng nói.";
}

$$(".fill-options button").forEach(b=>b.onclick=()=>{
  $("#fillResult").textContent=b.textContent==="是"?"✓ Đúng rồi! “我是学生。”":"→ Chưa đúng. Câu đúng là “我是学生。”";
});

const NOTE_KEY="qionghanzigo_notes_v1";
function loadNotes(){try{return JSON.parse(localStorage.getItem(NOTE_KEY)||"[]")}catch{return[]}}
function saveNotes(notes){localStorage.setItem(NOTE_KEY,JSON.stringify(notes))}
function renderNotes(){
  const notes=loadNotes();
  $("#notesList").innerHTML=notes.length?notes.map((n,i)=>`<article class="note"><div class="note-top"><div><span class="tag">Ghi chú</span><h3>${escapeHtml(n.title)}</h3></div><button class="delete-note" data-delete="${i}">Xóa</button></div><p>${escapeHtml(n.content)}</p><time>${n.date}</time></article>`).join(""):`<div class="note"><h3>Chưa có ghi chú nào.</h3><p>Viết xuống điều đầu tiên bạn muốn nhớ hôm nay nhé.</p></div>`;
  $$("[data-delete]").forEach(b=>b.onclick=()=>{const n=loadNotes();n.splice(Number(b.dataset.delete),1);saveNotes(n);renderNotes()});
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
$("#noteForm").addEventListener("submit",e=>{
  e.preventDefault();
  const notes=loadNotes();
  notes.unshift({title:$("#noteTitle").value.trim(),content:$("#noteContent").value.trim(),date:new Intl.DateTimeFormat("vi-VN",{dateStyle:"medium",timeStyle:"short"}).format(new Date())});
  saveNotes(notes);e.target.reset();renderNotes();
});
renderNotes();

$("#menuBtn").onclick=()=>$(".main-nav").classList.toggle("open");
route();