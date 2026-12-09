const lessons=[["01","AI小语，你好！","Chào bạn!","12 từ mới"],["02","我叫李文","Tôi tên là Lý Văn","15 từ mới"],["03","我是中国人","Tôi là người Trung Quốc","22 từ mới"],["04","我有两个孩子","Tôi có hai người con","21 từ mới"],["05","今天我休息","Hôm nay tôi nghỉ","—"],["06","你的手机号是多少？","Số điện thoại của bạn là bao nhiêu?","—"],["07","我晚上六点半下班","Tôi tan làm lúc 6:30 tối","—"],["08","我爸爸也在医院工作","Bố tôi cũng làm việc ở bệnh viện","—"],["09","我明天上午在学校学习","Sáng mai tôi học ở trường","—"],["10","这儿的苹果真便宜！","Táo ở đây thật rẻ!","—"],["11","我读大学呢","Tôi đang học đại học","—"],["12","昨天下雪了","Hôm qua tuyết rơi","—"],["13","请给我一杯茶","Cho tôi một cốc trà","—"],["14","我看了一个电影","Tôi đã xem một bộ phim","—"],["15","大兴机场见！","Hẹn gặp ở sân bay Đại Hưng!","—"]];
const topics={daily:{name:"Chào hỏi & làm quen",type:"Giao tiếp"},school:{name:"Trường học",type:"Đời sống"},time:{name:"Thời gian & lịch trình",type:"Hằng ngày"},food:{name:"Đồ ăn & gọi món",type:"Ăn uống"}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const valid=["home","learn","study","chat","listen","fill","practice","notes","guide","profile","policy","lesson"];
let selectedTopic="daily",selectedMode="vocab",selectedSource="lesson";
const speak=text=>{if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="zh-CN";u.rate=.85;window.speechSynthesis.speak(u)};
function renderLessons(){
 const u=currentUser(),p=getProfile()||{},progress=getProgress(),records=u?(progress[u.email]||{}):{};
 $("#lessonList").innerHTML='<div class="syllabus-head"><div><span class="section-label">CHƯƠNG TRÌNH HSK 3.0</span><h2>HSK 1 · 15 bài học</h2><p>Đi từ Bài 01 đến Bài 15 theo đúng thứ tự chương trình. Bài chưa học vẫn được nhìn thấy nhưng không mở nội dung ngoài phạm vi.</p></div><span class="syllabus-count">15 BÀI</span></div>'+lessons.map((l,i)=>{const r=records[l[0]]||{},status=r.status||"locked";return '<a class="lesson-row '+(i===0?"current ":"")+(status==="completed"?"completed ":"")+'" href="#lesson/'+l[0]+'/overview" data-lesson="'+l[0]+'"><span class="lesson-index">'+l[0]+'</span><div class="lesson-main"><b>'+l[1]+'</b><small>'+l[2]+' · '+l[3]+'</small></div><span class="lesson-status">'+(status==="completed"?"Đã hoàn thành":i===0?"Bắt đầu":"Bài "+l[0])+'</span><span class="lesson-open">→</span></a>';}).join("");
}

function renderLessonDetail(no){
 const l=lessons.find(function(x){return x[0]===no;})||lessons[0];
 const vocab=no==="01"?[
  ["你好","nǐ hǎo","xin chào","câu chào"],["好","hǎo","tốt, khỏe, hay","tính từ"],["您","nín","ngài, ông/bà","đại từ kính ngữ"],["你们","nǐ men","các bạn","đại từ"],["们","men","hậu tố số nhiều","hậu tố"],["大家","dà jiā","mọi người","đại từ"],["老师","lǎo shī","thầy giáo, cô giáo","danh từ"],["学生","xué sheng","học sinh, học viên","danh từ"],["同学","tóng xué","bạn học","danh từ"],["谢谢","xiè xie","cảm ơn","động từ"],["不客气","bú kè qi","không có gì","câu đáp"],["再见","zài jiàn","tạm biệt","động từ"]
 ]:[];
 const cards=vocab.map(function(v,i){
  return '<button class="vocab-card" type="button" data-vword="'+v[0]+'"><span class="vocab-num">'+String(i+1).padStart(2,"0")+'</span><strong>'+v[0]+'</strong><span>'+v[1]+'</span><small>'+v[2]+'</small><em>'+v[3]+'</em><i data-lucide="volume-2"></i></button>';
 }).join("");
 const texts=no==="01"?
 '<div class="text-list">'+
 '<article class="text-card"><div class="text-number">课文 1</div><div class="dialogue"><p><b>王一飞</b><span>AI小语，你好！</span></p><p><b>小语</b><span>王老师，你好！</span></p></div><button class="text-audio" data-speak="AI小语，你好！王老师，你好！"><i data-lucide="volume-2"></i> Nghe bài khóa</button></article>'+
 '<article class="text-card"><div class="text-number">课文 2</div><div class="dialogue"><p><b>王一飞</b><span>大家好！</span></p><p><b>学生们</b><span>老师，您好！</span></p><p><b>小语</b><span>你们好！</span></p><p><b>学生们</b><span>你好，小语！</span></p></div><button class="text-audio" data-speak="大家好！老师，您好！你们好！你好，小语！"><i data-lucide="volume-2"></i> Nghe bài khóa</button></article>'+
 '<article class="text-card"><div class="text-number">课文 3</div><div class="dialogue"><p><b>学生们</b><span>谢谢！</span></p><p><b>小语</b><span>不客气！</span></p><p><b>王一飞</b><span>同学们，再见！</span></p><p><b>学生们</b><span>老师，再见！</span></p></div><button class="text-audio" data-speak="谢谢！不客气！同学们，再见！老师，再见！"><i data-lucide="volume-2"></i> Nghe bài khóa</button></article>'+
 '</div>':'<div class="lesson-coming">Bài khóa của bài này sẽ được bổ sung theo đúng dữ liệu giáo trình đã kiểm chứng.</div>';
 $("#lessonDetailContent").innerHTML=
 '<div class="lesson-hero-head"><div><span class="eyebrow">HSK 1 · BÀI '+l[0]+'</span><h1>'+l[1]+'</h1><p>'+l[2]+'</p></div><div class="lesson-stamp"><span>'+l[0]+'</span><small>15 BÀI</small></div></div>'+
 '<div class="lesson-path"><a href="#learn">Bài học</a><span>›</span><b>Bài '+l[0]+'</b></div>'+
 '<div class="lesson-overview-grid"><section class="lesson-intro"><span class="section-label">MỤC TIÊU</span><h2>'+ (no==="01"?"Chào hỏi, cảm ơn và tạm biệt":"Lộ trình học theo từng phần") +'</h2><p>'+ (no==="01"?"Học cách chào một người, chào nhiều người, dùng 您 trong giao tiếp lịch sự, nói cảm ơn – đáp lời và tạm biệt.":"Mỗi bài được chia thành những chặng ngắn để học, luyện và kiểm tra mà không bị dồn nội dung.") +'</p><div class="lesson-route"><span><b>01</b> Từ vựng</span><span><b>02</b> Bài khóa</span><span><b>03</b> Ngữ pháp</span><span><b>04</b> Kỹ năng</span></div></section><aside class="lesson-progress-card"><span class="section-label">TIẾN ĐỘ BÀI</span><strong>0%</strong><div><i style="width:0%"></i></div><small>Chưa bắt đầu · '+l[3]+'</small><a class="btn btn-primary" href="#lesson/'+l[0]+'/vocab">Bắt đầu bài <i data-lucide="arrow-right"></i></a></aside></div>'+
 '<section class="lesson-section"><div class="lesson-section-head"><div><span class="section-label">01 · 生词</span><h2>Từ vựng bài học</h2></div><span>'+ (no==="01"?"12":"—") +' từ</span></div><div class="vocab-grid">'+cards+'</div></section>'+
 '<section class="lesson-section lesson-text-section"><div class="lesson-section-head"><div><span class="section-label">02 · 课文</span><h2>Bài khóa</h2></div><span>'+ (no==="01"?"3":"—") +' văn bản</span></div>'+texts+'</section>'+
 '<section class="lesson-section"><div class="lesson-section-head"><div><span class="section-label">03 · 学习路径</span><h2>Đi tiếp theo mạch bài</h2></div></div><div class="lesson-modules"><a href="#lesson/'+l[0]+'/grammar"><b>02</b><span><strong>Ngữ pháp</strong><small>Cấu trúc trọng tâm của bài</small></span><i data-lucide="arrow-up-right"></i></a><a href="#lesson/'+l[0]+'/listen"><b>03</b><span><strong>Nghe</strong><small>Nghe – chép – nhận diện</small></span><i data-lucide="arrow-up-right"></i></a><a href="#lesson/'+l[0]+'/speak"><b>04</b><span><strong>Nói</strong><small>Phản xạ bằng câu đã học</small></span><i data-lucide="arrow-up-right"></i></a><a href="#lesson/'+l[0]+'/test"><b>05</b><span><strong>Mini test</strong><small>Kiểm tra trước khi sang bài mới</small></span><i data-lucide="arrow-up-right"></i></a></div></section>';
 if(window.lucide)lucide.createIcons();
 $$("[data-vword]").forEach(function(b){b.onclick=function(){speak(b.dataset.vword);b.classList.toggle("seen");};});
 $$("[data-speak]").forEach(function(b){b.onclick=function(){speak(b.dataset.speak);};});
}

function addXP(amount,lessonNo){const p=getProfile()||{displayName:currentUser()?.name||"",avatar:"cat-bow",level:"HSK 1",xp:0,skills:{reading:0,listening:0,speaking:0,writing:0},vocabLearned:[]};p.xp=(p.xp||0)+amount;const progress=getProgress(),u=currentUser();if(u){progress[u.email]=progress[u.email]||{};progress[u.email][lessonNo]={status:lessonNo&&amount===30?"completed":"learning",xp:p.xp,updatedAt:new Date().toISOString()};localStorage.setItem(PROGRESS_KEY,JSON.stringify(progress))}setProfile(p);updateProfilePreview();showToast("+"+amount+" XP · Tiến độ đã lưu.")}

function renderLessonModule(no,part){
 const l=lessons.find(x=>x[0]===no)||lessons[0];
 const titles={overview:"Tổng quan",vocab:"Từ vựng",grammar:"Ngữ pháp",listen:"Luyện nghe",speak:"Luyện nói",test:"Mini test"};
 const words=no==="01"?[
  ["你好","nǐ hǎo","xin chào"],["好","hǎo","tốt, khỏe, hay"],["您","nín","ngài, ông/bà"],["你们","nǐ men","các bạn"],["们","men","hậu tố số nhiều"],["大家","dà jiā","mọi người"],["老师","lǎo shī","thầy giáo, cô giáo"],["学生","xué sheng","học sinh, học viên"],["同学","tóng xué","bạn học"],["谢谢","xiè xie","cảm ơn"],["不客气","bú kè qi","không có gì"],["再见","zài jiàn","tạm biệt"]
 ]:[];
 let body="";
 if(part==="vocab"){
  body='<div class="module-intro"><span class="section-label">HỌC TỪNG TỪ</span><h2>Nhìn chữ · nghe âm · nhớ nghĩa</h2><p>Nhấn vào từng từ để nghe phát âm. Sau khi nhớ, đánh dấu từ đã học.</p></div><div class="module-vocab-grid">'+(words.length?words.map((v,i)=>'<article class="module-word-card"><button class="module-word" type="button" data-mword="'+v[0]+'"><span>'+String(i+1).padStart(2,"0")+'</span><strong>'+v[0]+'</strong><small>'+v[1]+'</small><em>'+v[2]+'</em><i data-lucide="volume-2"></i></button><button class="word-learn" type="button" data-learn-word="'+v[0]+'">Tôi nhớ</button></article>').join(""):'<div class="lesson-data-state"><strong>Nội dung bài học đang được chuẩn hóa.</strong><p>Khung học đã sẵn sàng; dữ liệu chỉ được mở khi đã được đối chiếu với giáo trình.</p></div>')+'</div>';
 }else if(part==="grammar"){
  body='<div class="module-intro"><span class="section-label">NGỮ PHÁP</span><h2>Cấu trúc trọng tâm</h2></div>'+(no==="01"?'<div class="grammar-board"><article><span>01</span><h3>Chào hỏi</h3><b>你 / 您 / 你们 / 大家 + 好</b><p>你好！<br>老师，您好！<br>大家好！</p></article><article><span>02</span><h3>Hậu tố số nhiều</h3><b>Danh từ chỉ người + 们</b><p>学生 → 学生们<br>同学 → 同学们</p></article><article><span>03</span><h3>Cảm ơn & đáp lời</h3><b>谢谢 → 不客气</b><p>谢谢！<br>不客气！</p></article></div>':'<div class="lesson-data-state"><strong>Chưa mở nội dung ngoài phạm vi dữ liệu đã kiểm chứng.</strong><p>Bài này đã có trong chương trình HSK 1; phần ngữ pháp sẽ được đưa vào khi dữ liệu nguồn được đối chiếu.</p></div>');
 }else if(part==="listen"){
  body='<div class="exercise-workspace"><div class="exercise-prompt"><span class="section-label">NGHE · 01</span><h2>Nghe và chép lại</h2><p>Nghe câu mẫu, sau đó nhập đúng câu tiếng Trung.</p></div><div class="exercise-stage"><button class="audio-btn audio-large" id="modulePlay"><i data-lucide="volume-2"></i><span>Nghe câu</span></button><div class="listen-wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div><label class="exercise-field">Câu trả lời<input id="moduleListenAnswer" autocomplete="off" placeholder="Nhập câu tiếng Trung"></label><div class="exercise-actions"><button class="btn btn-primary" id="moduleListenCheck">Kiểm tra</button><span id="moduleListenResult" class="exercise-feedback"></span></div></div></div>';
 }else if(part==="speak"){
  body='<div class="exercise-workspace"><div class="exercise-prompt"><span class="section-label">NÓI · 01</span><h2>Phản xạ bằng câu đã học</h2><p>Tình huống: gặp giáo viên đầu buổi học.</p></div><div class="speech-stage"><div class="speech-target"><small>Hãy nói</small><strong>老师，您好！</strong><em>lǎo shī, nín hǎo</em></div><button class="voice-btn voice-large" id="moduleSpeak"><i data-lucide="mic-2"></i><span>Bắt đầu nói</span></button><p id="moduleSpeakResult" class="exercise-feedback"></p></div></div>';
 }else if(part==="test"){
  if(no==="01"){
   body='<div class="exercise-workspace test-workspace"><div class="test-top"><div><span class="section-label">MINI TEST · BÀI 01</span><h2>Kiểm tra trước khi sang bài mới</h2><p>5 câu · từ vựng và mẫu câu trong Bài 01.</p></div><strong id="lessonTestCount">01 / 05</strong></div><div id="lessonTestBody"></div><div class="exercise-actions"><span id="lessonTestFeedback" class="exercise-feedback"></span><button class="btn btn-primary" id="lessonTestNext">Kiểm tra</button></div></div>';
  }else{
   body='<div class="lesson-data-state"><span class="section-label">MINI TEST</span><strong>Chưa mở đề ngoài phạm vi dữ liệu đã kiểm chứng.</strong><p>Bài '+l[0]+' vẫn có đầy đủ cấu trúc học: từ vựng → bài khóa → ngữ pháp → nghe → nói → kiểm tra.</p></div>';
  }
 }else{
  body='<div class="module-overview"><div class="module-time"><span>THỜI LƯỢNG GỢI Ý</span><strong>20–30 phút</strong></div><div><span class="section-label">LỘ TRÌNH BÀI '+l[0]+'</span><h2>'+l[1]+'</h2><p>Đi theo đúng mạch: học nội dung → luyện từng kỹ năng → làm mini test → ghi nhận tiến độ.</p></div></div><div class="module-overview-list"><a href="#lesson/'+l[0]+'/vocab"><b>01</b><span><strong>Từ vựng</strong><small>Nhận diện · phát âm · nghĩa</small></span><i data-lucide="arrow-right"></i></a><a href="#lesson/'+l[0]+'/grammar"><b>02</b><span><strong>Ngữ pháp</strong><small>Cấu trúc trọng tâm</small></span><i data-lucide="arrow-right"></i></a><a href="#lesson/'+l[0]+'/listen"><b>03</b><span><strong>Luyện nghe</strong><small>Nghe · chép · kiểm tra</small></span><i data-lucide="arrow-right"></i></a><a href="#lesson/'+l[0]+'/speak"><b>04</b><span><strong>Luyện nói</strong><small>Phản xạ bằng câu đã học</small></span><i data-lucide="arrow-right"></i></a><a href="#lesson/'+l[0]+'/test"><b>05</b><span><strong>Mini test</strong><small>Kiểm tra trước khi sang bài</small></span><i data-lucide="arrow-right"></i></a></div>';
 }
 const step=part==="overview"?"00":({vocab:"01",grammar:"02",listen:"03",speak:"04",test:"05"}[part]);
 const next=part==="overview"?"vocab":part==="vocab"?"grammar":part==="grammar"?"listen":part==="listen"?"speak":part==="speak"?"test":null;
 const action=part==="test"?"Hoàn thành bài học":part==="overview"?"Vào từ vựng":"Sang "+titles[next].toLowerCase();
 $("#lessonDetailContent").innerHTML='<div class="lesson-module-head"><div><span class="eyebrow">HSK 1 · BÀI '+l[0]+' · '+titles[part]+'</span><h1>'+titles[part]+'</h1><p>'+l[1]+' · '+l[2]+'</p></div><div class="lesson-module-progress"><span>'+step+'</span><small>05</small></div></div><nav class="lesson-mini-nav" aria-label="Các phần của bài">'+Object.keys(titles).map(k=>'<a class="'+(k===part?"active":"")+'" href="#lesson/'+l[0]+'/'+k+'">'+titles[k]+'</a>').join("")+'</nav><section class="lesson-module-body">'+body+'</section><div class="lesson-step-footer"><button class="btn btn-primary" id="completeLessonStep">'+action+' <i data-lucide="arrow-right"></i></button><a class="btn btn-secondary" href="#learn">Danh sách bài</a></div>';
 if(window.lucide)lucide.createIcons();

 $$( "[data-mword]" ).forEach(b=>b.onclick=()=>speak(b.dataset.mword));
 $$("[data-learn-word]").forEach(b=>b.onclick=()=>{markVocabLearned(b.dataset.learnWord);b.textContent="Đã ghi nhớ";b.disabled=true;});
 if($("#modulePlay"))$("#modulePlay").onclick=()=>speak("大家好！老师，您好！");
 if($("#moduleListenCheck"))$("#moduleListenCheck").onclick=()=>{
   const v=$("#moduleListenAnswer").value.trim().replace(/\\s+/g," ");
   const ok=v==="大家好！老师，您好！";
   $("#moduleListenResult").textContent=ok?"Chính xác · +1 nghe +1 viết":"Chưa khớp · hãy nghe lại";
   if(ok){updateSkill("listening",1);updateSkill("writing",1);}
 };
 if($("#moduleSpeak"))$("#moduleSpeak").onclick=()=>{
   const R=window.SpeechRecognition||window.webkitSpeechRecognition;
   if(!R){$("#moduleSpeakResult").textContent="Trình duyệt chưa hỗ trợ nhận diện giọng nói.";return;}
   const r=new R();r.lang="zh-CN";r.interimResults=false;
   r.onresult=e=>{$("#moduleSpeakResult").textContent="Bạn nói: "+e.results[0][0].transcript;updateSkill("speaking",1);};
   r.onerror=()=>$("#moduleSpeakResult").textContent="Chưa nghe rõ · thử lại";
   r.start();$("#moduleSpeakResult").textContent="Đang nghe…";
 };

 if($("#lessonTestBody")){
   const qs=[
    ["“你好” có nghĩa là gì?",["Cảm ơn","Xin chào","Tạm biệt","Không có gì"],1],
    ["Cách gọi lịch sự “ngài / ông / bà” trong Bài 01 là:",["你","您","你们","们"],1],
    ["“谢谢！” đáp lại tự nhiên là:",["再见！","你好！","不客气！","大家好！"],2],
    ["Danh từ chỉ người + “们” tạo dạng số nhiều. “同学” thành:",["同学好","同学们","同学您","同学不"],1],
    ["Câu “老师，再见！” dùng để:",["Chào giáo viên","Cảm ơn giáo viên","Tạm biệt giáo viên","Giới thiệu giáo viên"],2]
   ];
   let ti=0,score=0,answered=false;
   const draw=()=>{
    const q=qs[ti];$("#lessonTestCount").textContent=String(ti+1).padStart(2,"0")+" / 05";
    $("#lessonTestBody").innerHTML='<div class="test-question"><span>CÂU '+String(ti+1).padStart(2,"0")+'</span><h3>'+q[0]+'</h3><div class="test-options">'+q[1].map((o,i)=>'<button type="button" data-test-answer="'+i+'">'+String.fromCharCode(65+i)+'<span>'+o+'</span></button>').join("")+'</div></div>';
    answered=false;$("#lessonTestFeedback").textContent="";$("#lessonTestNext").textContent="Kiểm tra";
    $$("[data-test-answer]").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=+b.dataset.testAnswer===q[2];if(ok)score++;b.classList.add(ok?"correct":"wrong");$("#lessonTestFeedback").textContent=ok?"Chính xác.":"Chưa đúng. Đáp án đúng: "+q[1][q[2]];$$("[data-test-answer]").forEach(x=>{if(+x.dataset.testAnswer===q[2])x.classList.add("correct")});$("#lessonTestNext").textContent=ti<qs.length-1?"Câu tiếp theo":"Xem kết quả";});
   };
   draw();
   $("#lessonTestNext").onclick=()=>{
     if(!answered){$("#lessonTestFeedback").textContent="Hãy chọn một đáp án.";return;}
     if(ti<qs.length-1){ti++;draw();}else{
       $("#lessonTestBody").innerHTML='<div class="test-result"><span class="section-label">KẾT QUẢ</span><strong>'+score+' / 5</strong><p>'+(score>=4?"Rất tốt. Bạn có thể sang bài tiếp theo.":"Hãy ôn lại phần từ vựng và bài khóa rồi thử lại.")+'</p></div>';
       $("#lessonTestFeedback").textContent="";$("#lessonTestNext").textContent="Hoàn tất";
       $("#lessonTestNext").onclick=()=>{if(score>=4){addXP(30,no);const following=lessons.find(x=>x[0]===String(Number(no)+1).padStart(2,"0"));location.hash=following?"#lesson/"+following[0]+"/overview":"#home";}else{$("#lessonTestFeedback").textContent="Cần đạt ít nhất 4/5 để hoàn thành bài.";}}; 
     }
   };
 }
 if($("#completeLessonStep"))$("#completeLessonStep").onclick=()=>{
   if(part==="overview"){location.hash="#lesson/"+l[0]+"/vocab";return;}
   if(part==="test"){$("#lessonTestNext")?.click();return;}
   addXP(10,l[0]);
   if(next)location.hash="#lesson/"+l[0]+"/"+next;
 };
}

function updateSkill(skill,amount=1){const p=getProfile()||{displayName:currentUser()?.name||"",avatar:"cat-bow",level:"HSK 1",xp:0,skills:{reading:0,listening:0,speaking:0,writing:0},vocabLearned:[]};p.skills=p.skills||{reading:0,listening:0,speaking:0,writing:0};p.skills[skill]=(p.skills[skill]||0)+amount;setProfile(p);updateProfilePreview()}
function markVocabLearned(word){const p=getProfile()||{displayName:currentUser()?.name||"",avatar:"cat-bow",level:"HSK 1",xp:0,skills:{reading:0,listening:0,speaking:0,writing:0},vocabLearned:[]};p.vocabLearned=Array.isArray(p.vocabLearned)?p.vocabLearned:[];if(!p.vocabLearned.includes(word)){p.vocabLearned.push(word);setProfile(p);updateSkill("reading",1)}updateProfilePreview()}
function renderStudy(){
 const c=$("#practiceContext");let title,desc;
 if(selectedSource==="lesson"){title="Bài 01 · AI小语，你好！";desc="12 từ mới · HSK 1"}
 if(selectedSource==="topic"){title=topics[selectedTopic].name;desc=topics[selectedTopic].type}
 if(selectedSource==="learned"){title="Từ đã học";desc="Ôn lại những từ đã gặp"}
 c.innerHTML=`<span class="section-label">${selectedSource==="lesson"?"Bài học":selectedSource==="topic"?"Chủ đề":"Ôn tập"}</span><h2>${title}</h2><p>${desc}</p>`;
 if(selectedSource==="topic")c.innerHTML+=`<div class="topic-select">${Object.entries(topics).map(([k,v])=>`<button class="${k===selectedTopic?"active":""}" data-tpick="${k}">${v.name}</button>`).join("")}</div>`;
 $(".practice-source").forEach(b=>{b.classList.toggle("active",b.dataset.source===selectedSource);b.onclick=()=>{selectedSource=b.dataset.source;renderStudy()}});
 $(".mode-item").forEach(b=>{b.classList.toggle("active",b.dataset.mode===selectedMode);b.onclick=()=>{selectedMode=b.dataset.mode;renderStudy()}});
 $("[data-tpick]").forEach(b=>b.onclick=()=>{selectedTopic=b.dataset.tpick;renderStudy()});
 const p=$("#studyPanel");
 if(selectedMode==="vocab")p.innerHTML=`<div class="session-top"><div><span class="eyebrow">01 · TỪ VỰNG</span><h2>你好</h2><p>nǐ hǎo · xin chào</p></div><button class="audio-btn" id="vocabAudio" aria-label="Phát âm"><i data-lucide="volume-2"></i></button></div><div class="example"><span>Ví dụ</span><b>你好！我叫李文。</b><small>Xin chào! Tôi tên là Lý Văn.</small></div><div class="session-actions"><button class="btn btn-primary" id="knowBtn">Tôi nhớ</button><button class="btn btn-secondary" id="reviewBtn">Cần ôn lại</button><span id="sessionResult"></span></div>`;
 if(selectedMode==="listen")p.innerHTML=`<div class="session-top"><div><span class="eyebrow">02 · NGHE</span><h2>Nghe và chép</h2><p>Nghe câu tiếng Trung rồi viết lại.</p></div><button class="audio-btn" id="playBtn"><i data-lucide="play"></i></button></div><input class="study-input" id="listenAnswer" placeholder="Nhập câu tiếng Trung"><div class="session-actions"><button class="btn btn-primary" id="checkListen">Kiểm tra</button><span id="listenResult"></span></div>`;
 if(selectedMode==="fill")p.innerHTML=`<div class="session-top"><div><span class="eyebrow">03 · NGỮ CẢNH</span><h2>我 ___ 中国人。</h2><p>Chọn từ phù hợp.</p></div></div><div class="answer-grid"><button data-fill="是">是</button><button data-fill="有">有</button><button data-fill="在">在</button></div><div class="session-result" id="fillResult"></div>`;
 if(selectedMode==="speak")p.innerHTML=`<div class="session-top"><div><span class="eyebrow">04 · NÓI</span><h2>你叫什么名字？</h2><p>Trả lời bằng câu đã học.</p></div><button class="voice-btn" id="speakBtn"><i data-lucide="mic-2"></i> Bắt đầu</button></div><div class="speak-tip">Gợi ý: <b>我叫 + tên.</b></div><div class="session-result" id="panelResult"></div>`;
 if($("#vocabAudio"))$("#vocabAudio").onclick=()=>speak("你好");
 if($("#knowBtn"))$("#knowBtn").onclick=()=>{markVocabLearned("你好");addXP(5,"01");$("#sessionResult").textContent="Đã ghi nhận.";};
 if($("#reviewBtn"))$("#reviewBtn").onclick=()=>$("#sessionResult").textContent="Đã thêm vào lượt ôn.";
 if($("#playBtn"))$("#playBtn").onclick=()=>speak("我是中国人。");
 if($("#checkListen"))$("#checkListen").onclick=()=>{const ok=$("#listenAnswer").value.trim()==="我是中国人。";$("#listenResult").textContent=ok?"Chính xác.":"Chưa khớp. Hãy nghe lại.";if(ok){updateSkill("listening",1);updateSkill("writing",1)}};
 $("[data-fill]").forEach(b=>b.onclick=()=>$("#fillResult").textContent=b.dataset.fill==="是"?"Chính xác.":"Chưa đúng.");
 if($("#speakBtn"))$("#speakBtn").onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){$("#panelResult").textContent="Trình duyệt chưa hỗ trợ nhận diện giọng nói.";return}const r=new R();r.lang="zh-CN";r.onresult=e=>{$("#panelResult").textContent="Bạn nói: "+e.results[0][0].transcript;updateSkill("speaking",1)};r.onerror=()=>$("#panelResult").textContent="Chưa nghe rõ.";r.start();$("#panelResult").textContent="Đang nghe…"};
 if(window.lucide)lucide.createIcons();
}
const quizzes=[["“你好” nghĩa là gì?",["Cảm ơn","Xin chào","Tạm biệt","Xin lỗi"],1],["“我” có nghĩa là gì?",["Bạn","Anh ấy","Tôi","Chúng tôi"],2],["“Tôi là người Trung Quốc.”",["我是中国人。","我有中国人。","我在中国人。","我是学生。"],0]];let qi=0,qa=false;
function renderQuiz(){const q=quizzes[qi];$("#quizCount").textContent=`Câu ${qi+1} / 3`;$("#quizBody").innerHTML=`<h2>${q[0]}</h2><div class="quiz-options">${q[1].map((o,i)=>`<button data-answer="${i}">${String.fromCharCode(65+i)} · ${o}</button>`).join("")}</div>`;qa=false;$("#quizResult").textContent="";$("#nextQuiz").textContent="Chọn đáp án";$("[data-answer]").forEach(b=>b.onclick=()=>{if(qa)return;qa=true;$("#quizResult").textContent=+b.dataset.answer===q[2]?"Chính xác.":"Chưa đúng.";$("#nextQuiz").textContent=qi<2?"Câu tiếp theo":"Làm lại"})}
const VK="qionghanzigo_vocab_notes_v1",GK="qionghanzigo_grammar_notes_v1";const load=k=>JSON.parse(localStorage.getItem(k)||"[]"),save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
let noteTab="vocab";
function renderNotes(){const v=load(VK),g=load(GK),a=noteTab==="vocab"?v.map((x,i)=>`<article class="note-entry"><div class="note-head"><div><span>Từ vựng</span><h3>${esc(x.word)}</h3></div><button data-vdel="${i}" aria-label="Xóa"><i data-lucide="trash-2"></i></button></div><dl><div><dt>Nghĩa</dt><dd>${esc(x.meaning)}</dd></div><div><dt>Pinyin</dt><dd>${esc(x.pinyin)}</dd></div><div><dt>Ví dụ</dt><dd>${esc(x.example)||"—"}</dd></div><div><dt>Cách dùng</dt><dd>${esc(x.usage)||"—"}</dd></div><div><dt>Bộ thủ</dt><dd>${esc(x.radical)||"—"}</dd></div></dl></article>`).join(""):g.map((x,i)=>`<article class="note-entry"><div class="note-head"><div><span>Ngữ pháp</span><h3>${esc(x.title)}</h3></div><button data-gdel="${i}" aria-label="Xóa"><i data-lucide="trash-2"></i></button></div><dl><div><dt>Công thức</dt><dd>${esc(x.chinese)||"—"}</dd></div><div><dt>Pinyin</dt><dd>${esc(x.pinyin)||"—"}</dd></div><div><dt>Ý nghĩa</dt><dd>${esc(x.meaning)}</dd></div><div><dt>Cách dùng</dt><dd>${esc(x.usage)}</dd></div><div><dt>Ví dụ</dt><dd>${esc(x.example)||"—"}</dd></div></dl></article>`).join("");$("#structuredNotesList").innerHTML=a||`<div class="empty-note">Chưa có dữ liệu.</div>`;$("[data-vdel]").forEach(b=>b.onclick=()=>{const x=load(VK);x.splice(+b.dataset.vdel,1);save(VK,x);renderNotes()});$("[data-gdel]").forEach(b=>b.onclick=()=>{const x=load(GK);x.splice(+b.dataset.gdel,1);save(GK,x);renderNotes()});if(window.lucide)lucide.createIcons()}

let chatScenario="teacher";
const chatScripts={
 teacher:{npc:"老师",line:"你好！",choices:[["老师，您好！","Rất tự nhiên. Bạn đang dùng cách chào lịch sự với giáo viên."],["谢谢！","Đúng mẫu câu nhưng chưa phù hợp ngữ cảnh."],["再见！","Đây là câu tạm biệt; thử chào lại nhé."]]},
 classmate:{npc:"同学",line:"你好！",choices:[["你好！","Chính xác. Đây là cách đáp lại tự nhiên."],["谢谢！","Cảm ơn chưa phù hợp với lời chào này."],["老师，您好！","Câu này dành cho giáo viên, không phải bạn học."]]},
 goodbye:{npc:"老师",line:"同学们，再见！",choices:[["老师，再见！","Chính xác. Bạn đang đáp lại lời tạm biệt."],["大家好！","Đây là lời chào, không phải lời tạm biệt."],["谢谢！","Câu này là cảm ơn."]]}
};
function renderChat(){
 const s=chatScripts[chatScenario];
 const c=$("#conversation"),choices=$("#chatChoices"),prompt=$("#chatPrompt"),result=$("#chatResult");
 if(!c||!choices)return;
 c.querySelector(".conversation-meta").textContent="TÌNH HUỐNG · "+(chatScenario==="teacher"?"01":chatScenario==="classmate"?"02":"03");
 const npc=c.querySelector(".bubble.npc"); if(npc) npc.innerHTML="<span>"+s.npc+"</span><p>"+s.line+"</p>";
 if(prompt)prompt.textContent="Chọn câu trả lời bên dưới.";
 choices.innerHTML=s.choices.map(x=>'<button data-chat-answer="'+esc(x[0])+'">'+x[0]+'</button>').join("");
 $("#chatChoices [data-chat-answer]").forEach(b=>b.onclick=()=>{const found=s.choices.find(x=>x[0]===b.dataset.chatAnswer);if(prompt)prompt.textContent=b.dataset.chatAnswer;if(result)result.textContent=found?found[1]:"";updateSkill("speaking",1);});
 if(window.lucide)lucide.createIcons();
}
function startStandaloneSpeech(targetId,resultId){
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;
 const result=$(resultId);
 if(!R){if(result)result.textContent="Trình duyệt này chưa hỗ trợ nhận diện giọng nói.";return;}
 const r=new R();r.lang="zh-CN";r.interimResults=false;r.maxAlternatives=1;
 r.onstart=()=>{if(result)result.textContent="Đang nghe…";};
 r.onresult=e=>{const text=e.results[0][0].transcript;if(result)result.textContent="Bạn nói: "+text;updateSkill("speaking",1);};
 r.onerror=()=>{if(result)result.textContent="Chưa nghe rõ. Hãy thử lại.";};
 r.start();
}
function setupLearningTools(){
 if($("#chatChoices"))renderChat();
 $("[data-chat-scenario]").forEach(b=>b.onclick=()=>{chatScenario=b.dataset.chatScenario;$("[data-chat-scenario]").forEach(x=>x.classList.toggle("active",x===b));renderChat();});
 const lp=$("#standaloneListenPlay"); if(lp)lp.onclick=()=>speak("大家好！老师，您好！");
 const lc=$("#standaloneListenCheck"); if(lc)lc.onclick=()=>{const ok=($("#standaloneListenAnswer")?.value||"").trim()==="大家好！老师，您好！";const out=$("#standaloneListenResult");if(out)out.textContent=ok?"Chính xác — bạn đã nghe và chép đúng.":"Chưa khớp. Hãy nghe lại rồi thử lần nữa.";if(ok){updateSkill("listening",1);updateSkill("writing",1);}};
 $("[data-standalone-fill]").forEach(b=>b.onclick=()=>{const out=$("#standaloneFillResult");const ok=b.dataset.standaloneFill==="是";if(out)out.textContent=ok?"Chính xác: 我是中国人。":"Chưa đúng. Câu này cần 是.";if(ok)updateSkill("writing",1);});
 const chatSpeak=$("#chatSpeak"); if(chatSpeak)chatSpeak.onclick=()=>startStandaloneSpeech("#chatPrompt","#chatResult");
}

const miniQuestions={
 matching:{title:"Nối từ",html:'<div class="mini-prompt"><b>你好</b><span>Nối với nghĩa đúng</span></div><div class="mini-options"><button data-mini-answer="Xin chào">Xin chào</button><button data-mini-answer="Cảm ơn">Cảm ơn</button><button data-mini-answer="Tạm biệt">Tạm biệt</button></div>',answer:"Xin chào"},
 cloze:{title:"Đục lỗ",html:'<div class="mini-prompt"><b>我 ___ 中国人。</b><span>Chọn từ còn thiếu</span></div><div class="mini-options"><button data-mini-answer="是">是</button><button data-mini-answer="有">有</button><button data-mini-answer="在">在</button></div>',answer:"是"},
 drag:{title:"Kéo chữ",html:'<div class="mini-prompt"><b>Kéo từ vào ô trống</b><span>我 ___ 中国人。</span></div><div class="drag-line"><div class="drop-zone" data-drop-zone>THẢ VÀO ĐÂY</div><button draggable="true" data-drag-word="是">是</button><button draggable="true" data-drag-word="有">有</button></div>',answer:"是"},
 order:{title:"Xếp chữ",html:'<div class="mini-prompt"><b>Sắp xếp thành câu đúng</b><span>Chọn theo thứ tự</span></div><div class="order-options"><button data-order-word="好">好</button><button data-order-word="你">你</button><button data-order-word="！">！</button></div><div class="order-answer" id="orderAnswer"></div>',answer:"你好！"},
 listen:{title:"Nghe chọn",html:'<div class="mini-prompt"><b>Nghe câu rồi chọn</b><span>Nghe và nhận diện</span></div><button class="audio-btn mini-audio" id="miniListen"><span>◉</span> Nghe câu</button><div class="mini-options"><button data-mini-answer="大家好！">大家好！</button><button data-mini-answer="谢谢！">谢谢！</button><button data-mini-answer="再见！">再见！</button></div>',answer:"大家好！"},
 meaning:{title:"Hán tự · nghĩa",html:'<div class="mini-prompt"><b>谢谢</b><span>Chọn nghĩa</span></div><div class="mini-options"><button data-mini-answer="Cảm ơn">Cảm ơn</button><button data-mini-answer="Không có gì">Không có gì</button><button data-mini-answer="Xin chào">Xin chào</button></div>',answer:"Cảm ơn"}
};
function renderMiniType(type){
 const q=miniQuestions[type]||miniQuestions.matching, box=$("#miniWorkspace");
 if(!box)return;
 box.innerHTML='<div class="mini-question-head"><span class="section-label">'+q.title+'</span><span>HSK 1 · trong phạm vi đã học</span></div>'+q.html+'<p class="mini-feedback" id="miniFeedback"></p>';
 $("[data-mini-answer]").forEach(b=>b.onclick=()=>{const ok=b.dataset.miniAnswer===q.answer;$("#miniFeedback").textContent=ok?"Chính xác — tiếp tục nhé.":"Chưa đúng — thử lại từ nội dung bài đã học.";if(ok)updateSkill("reading",1);});
 $("[data-order-word]").forEach(b=>b.onclick=()=>{const out=$("#orderAnswer");out.textContent=(out.textContent+" "+b.dataset.orderWord).trim();if(out.textContent==="你好！"){$("#miniFeedback").textContent="Chính xác — câu đã được xếp đúng.";updateSkill("writing",1);}});
 const audio=$("#miniListen");if(audio)audio.onclick=()=>speak("大家好！");
 $("[data-drag-word]").forEach(b=>{b.ondragstart=e=>e.dataTransfer.setData("text/plain",b.dataset.dragWord);});
 const dz=$("[data-drop-zone]");if(dz){dz.ondragover=e=>e.preventDefault();dz.ondrop=e=>{e.preventDefault();const w=e.dataTransfer.getData("text/plain");dz.textContent=w;if(w===q.answer){$("#miniFeedback").textContent="Chính xác.";updateSkill("writing",1)}else $("#miniFeedback").textContent="Chưa đúng — thử lại.";};}
}
function setupMiniTests(){
 const cats=$$("[data-mini-category]"),label=$("#miniCategoryLabel"),grid=$("#miniTypeGrid"),workspace=$("#miniWorkspace");
 const typeMarkup=`<button data-mini-type="matching"><span>01</span><b>Nối từ</b><small>Nối Hán tự với nghĩa</small></button><button data-mini-type="cloze"><span>02</span><b>Đục lỗ</b><small>Chọn từ còn thiếu</small></button><button data-mini-type="drag"><span>03</span><b>Kéo chữ</b><small>Kéo từ vào vị trí đúng</small></button><button data-mini-type="order"><span>04</span><b>Xếp chữ</b><small>Sắp xếp thành câu</small></button><button data-mini-type="listen"><span>05</span><b>Nghe chọn</b><small>Nghe rồi chọn đáp án</small></button><button data-mini-type="meaning"><span>06</span><b>Hán tự · nghĩa</b><small>Nhận diện nhanh</small></button>`;
 const mockMarkup=`<div class="mock-overview"><span class="section-label">ĐỀ THỬ HSK 1</span><h3>Đề tổng hợp · phạm vi đã học</h3><p>Đề sẽ chỉ lấy từ vựng, mẫu câu và kỹ năng mà bạn đã mở. Khi dữ liệu HSK 1 hoàn thiện, đề sẽ mở rộng theo cấu trúc đầy đủ.</p><div class="mock-parts"><span><b>01</b> Từ vựng</span><span><b>02</b> Ngữ pháp</span><span><b>03</b> Đọc · nghe</span></div><button class="btn btn-primary" id="startMock">Bắt đầu đề thử</button></div>`;
 function bindTypes(){ $$("[data-mini-type]").forEach(b=>b.onclick=()=>{$$("[data-mini-type]").forEach(x=>x.classList.toggle("active",x===b));renderMiniType(b.dataset.miniType);}); }
 cats.forEach(b=>b.onclick=()=>{
   cats.forEach(x=>x.classList.toggle("active",x===b));
   const category=b.dataset.miniCategory;
   if(category==="mock"){
     if(label)label.textContent="Luyện đề thi thử";
     if(grid)grid.innerHTML=mockMarkup;
     if(workspace){workspace.innerHTML='<div class="mini-question-head"><span class="section-label">SẴN SÀNG</span><span>HSK 1 · theo phạm vi đã học</span></div><div class="mini-question"><div class="mini-prompt"><b>Đề thử HSK 1</b><span>Chọn Bắt đầu đề thử để vào bài.</span></div></div>';}
     if($("#startMock"))$("#startMock").onclick=()=>{if(grid)grid.innerHTML=typeMarkup;bindTypes();if(label)label.textContent="Các dạng trong đề";renderMiniType("matching");};
   }else{
     if(label)label.textContent=category==="types"?"Các dạng bài tập":"Ôn theo bài";
     if(grid)grid.innerHTML=typeMarkup;
     bindTypes();
     renderMiniType("matching");
   }
 });
 if(cats[0])cats[0].click();
}
function route(){
  const raw=(location.hash||"#home").slice(1);
  const parts=raw.split("/").filter(Boolean);
  const name=parts[0]||"home";
  const u=currentUser();

  $$("main .page").forEach(p=>p.classList.remove("active"));
  const detail=$("#lessonDetail");
  if(detail) detail.classList.remove("active");

  if(name==="lesson"){
    const no=lessons.some(x=>x[0]===parts[1])?parts[1]:"01";
    const part=["overview","vocab","grammar","listen","speak","test"].includes(parts[2])?parts[2]:"overview";
    if(detail){
      detail.classList.add("active");
      if(part==="overview") renderLessonDetail(no);
      else renderLessonModule(no,part);
    }
  }else{
    const page=$("#"+(valid.includes(name)?name:"home"));
    if(page) page.classList.add("active");
    if(name==="home") renderHomeDashboard();
     if(["chat","listen","fill"].includes(name)) setupLearningTools();
    if(name==="learn" && $("#lessonList")) renderLessons();
    if(name==="profile" && $("#profileForm")) renderProfile();
    if(name==="notes" && $("#structuredNotesList")) renderNotes();
    if(name==="study" && $("#studyPanel")) renderStudy();
    if(name==="practice" && $("#quizBody")) renderQuiz();
    if(name==="practice") setupMiniTests();
  }

  $$("[data-route]").forEach(a=>a.classList.toggle("active",a.dataset.route===name));
  if(window.lucide) lucide.createIcons();
  window.scrollTo({top:0,behavior:"instant"});
  const nav=$("#mainNav");
  if(nav) nav.classList.remove("open");
}

document.addEventListener("click",e=>{const topicLink=e.target.closest("a[data-topic]");if(topicLink){selectedTopic=topicLink.dataset.topic||selectedTopic;}
  const link=e.target.closest("a[data-route]");
  if(!link) return;
  const href=link.getAttribute("href")||"";
  if(href.startsWith("#")){
    e.preventDefault();
    if(location.hash!==href) location.hash=href;
    else route();
  }
});
window.addEventListener("hashchange",route);
$("#menuBtn").onclick=()=>$("#mainNav").classList.toggle("open");
$("#nextQuiz").onclick=()=>{if(!qa){$("#quizResult").textContent="Chọn một đáp án.";return}qi=qi<2?qi+1:0;renderQuiz()};
$("[data-note-tab]").forEach(b=>b.onclick=()=>{noteTab=b.dataset.noteTab;$("[data-note-tab]").forEach(x=>x.classList.toggle("active",x===b));$("#vocabForm").classList.toggle("hidden",noteTab!=="vocab");$("#grammarForm").classList.toggle("hidden",noteTab!=="grammar");renderNotes()});
$("#vocabForm").onsubmit=e=>{e.preventDefault();const x=load(VK);x.unshift({word:$("#vocabWord").value.trim(),pinyin:$("#vocabPinyin").value.trim(),meaning:$("#vocabMeaning").value.trim(),example:$("#vocabExample").value.trim(),usage:$("#vocabUsage").value.trim(),radical:$("#vocabRadical").value.trim()});save(VK,x);e.target.reset();renderNotes()};
$("#grammarForm").onsubmit=e=>{e.preventDefault();const x=load(GK);x.unshift({title:$("#grammarTitle").value.trim(),pinyin:$("#grammarPinyin").value.trim(),chinese:$("#grammarChinese").value.trim(),meaning:$("#grammarMeaning").value.trim(),usage:$("#grammarUsage").value.trim(),example:$("#grammarExample").value.trim()});save(GK,x);e.target.reset();renderNotes()};
const AUTH_KEY="qionghanzigo_accounts_v1";
const SESSION_KEY="qionghanzigo_session_v1";
const PROGRESS_KEY="qionghanzigo_progress_v1";
const PROFILE_KEY="qionghanzigo_profile_v1";
const authLoad=()=>JSON.parse(localStorage.getItem(AUTH_KEY)||"[]");
const getSession=()=>JSON.parse(localStorage.getItem(SESSION_KEY)||"null");
const setSession=u=>localStorage.setItem(SESSION_KEY,JSON.stringify({email:u.email,name:u.name}));
const getProgress=()=>JSON.parse(localStorage.getItem(PROGRESS_KEY)||"{}");
const currentUser=()=>getSession();
const profileKey=()=>{const u=currentUser();return u?PROFILE_KEY+"_"+u.email:PROFILE_KEY};
const getProfile=()=>JSON.parse(localStorage.getItem(profileKey())||"null");
const setProfile=p=>localStorage.setItem(profileKey(),JSON.stringify(p));
function renderHomeDashboard(){
 const u=currentUser(),p=getProfile()||{},progress=getProgress();
 const email=u?.email, records=email?(progress[email]||{}):{};
 const done=Object.values(records).filter(x=>x.status==="completed").length;
 const xp=p.xp||0,level=Math.floor(xp/100)+1,pct=Math.round((done/15)*100);
 const levelEl=$("#homeLevel"),rankEl=$("#homeRank"),xpEl=$("#homeXp"),doneEl=$("#homeLessonsDone"),pctEl=$("#homeProgressText"),bar=$("#homeProgressBar");
 if(levelEl)levelEl.textContent=p.level||"HSK 1";
 if(rankEl)rankEl.textContent=level;
 if(xpEl)xpEl.textContent=xp+" XP";
 if(doneEl)doneEl.textContent=done+" / 15";
 if(pctEl)pctEl.textContent=pct+"%";
 if(bar)bar.style.width=pct+"%";
 const todayText=$("#todayLessonProgressText"),todayBar=$("#todayLessonProgressBar");
 if(todayText)todayText.textContent=done>0?"Đã học":"0%";
 if(todayBar)todayBar.style.width=done>0?"100%":"0%";
 const learnCount=$("#learnProgressCount"),learnBar=$("#learnProgressBar");
 if(learnCount)learnCount.textContent=done+" / 15";
 if(learnBar)learnBar.style.width=pct+"%";
}
function showToast(message,type="success"){const old=$("#qToast");if(old)old.remove();const t=document.createElement("div");t.id="qToast";t.className="q-toast "+type;t.innerHTML='<i data-lucide="'+(type==="error"?"circle-alert":"check")+'"></i><span>'+esc(message)+"</span>";document.body.appendChild(t);if(window.lucide)lucide.createIcons();setTimeout(()=>t.classList.add("show"),20);setTimeout(()=>t.remove(),2600)}

function updateAccountUI(){
 const u=currentUser(),actions=$(".account-actions"),greeting=$("#homeGreeting");
 if(greeting)greeting.textContent=u?"XIN CHÀO, "+u.name.toUpperCase()+" · HSK 3.0":"HSK 3.0 · HSK 1";
 if(!actions)return;
 actions.innerHTML=u
 ?("<a class=\"user-name\" href=\"#profile\" data-route=\"profile\"><i data-lucide=\"user-round\"></i>"+esc(u.name)+"</a><button class=\"account-btn account-primary\" id=\"logoutBtn\">Đăng xuất</button>")
 :("<a class=\"account-btn\" href=\"./login.html\">Đăng nhập</a><a class=\"account-btn account-primary\" href=\"./register.html\">Đăng ký</a>");
 if($("#logoutBtn"))$("#logoutBtn").onclick=()=>{localStorage.removeItem(SESSION_KEY);showToast("Đã đăng xuất.");location.hash="home";updateAccountUI();};
 if(window.lucide)lucide.createIcons();
}

const avatarSets={
"cat-bow":["Mèo","cat","#E9A34F","#F7D9B7","#C87944","bow"],"dog-cap":["Cún","dog","#C99068","#F2D4B7","#A9694C","cap"],"rabbit-flower":["Thỏ","rabbit","#F2E6DD","#FFF6E9","#D69BA0","flower"],"fox-fan":["Cáo","fox","#E58C50","#F5D4A6","#B95D3B","fan"],"bear-cap":["Gấu","bear","#A87955","#E9CBAA","#7A4C35","cap"],"panda-bun":["Gấu trúc","panda","#F7F1E5","#FFFFFF","#30302E","bun"],"hamster-dango":["Hamster","hamster","#DFA879","#F4D7B7","#A96F49","dango"],"chick-flower":["Gà con","chick","#F3D86A","#FFF0A9","#C58B38","flower"],"koala-bell":["Koala","koala","#9AA89D","#E7E1D6","#68766C","bell"],"otter-scarf":["Rái cá","otter","#9B765D","#EAD0AE","#6F4A3A","scarf"],"squirrel-bow":["Sóc","squirrel","#B97C4C","#E9C39A","#824C2D","bow"],"tiger-lotus":["Hổ","tiger","#E7A24C","#F8D59D","#9A542E","lotus"],"cow-rice":["Bò","cow","#E7E0D2","#FFFFFF","#6D6256","rice"],"pig-mooncake":["Heo","pig","#E9A6A1","#FFE1D8","#A95D61","mooncake"],"frog-leaf":["Ếch","frog","#8FB87A","#D9E8BF","#4E7450","leaf"],"cat-lucky":["Mèo may mắn","cat","#E9A34F","#F7D9B7","#C87944","lucky"],"dog-leaf":["Cún","dog","#C99068","#F2D4B7","#A9694C","leaf"],"rabbit-lotus":["Thỏ sen","rabbit","#F2E6DD","#FFF6E9","#D69BA0","lotus"],"fox-bell":["Cáo","fox","#E58C50","#F5D4A6","#B95D3B","bell"],"bear-tea":["Gấu trà","bear","#A87955","#E9CBAA","#7A4C35","tea"]};
function avatarSVG(id){const d=avatarSets[id]||avatarSets["cat-bow"],[name,species,body,face,accent,accessory]=d;
const ears={cat:`<path d="M27 34L31 17L43 27" fill="${body}"/><path d="M69 34L65 17L53 27" fill="${body}"/>`,dog:`<path d="M27 31Q16 18 23 14Q35 18 39 29" fill="${body}"/><path d="M69 31Q80 18 73 14Q61 18 57 29" fill="${body}"/>`,rabbit:`<path d="M29 31Q21 4 29 4Q40 10 39 31" fill="${body}"/><path d="M67 31Q75 4 67 4Q56 10 57 31" fill="${body}"/>`,fox:`<path d="M26 31L27 12L42 25" fill="${body}"/><path d="M70 31L69 12L54 25" fill="${body}"/>`,tiger:`<path d="M27 34L29 14L43 26" fill="${body}"/><path d="M69 34L67 14L53 26" fill="${body}"/>`}[species]||`<circle cx="29" cy="25" r="12" fill="${body}"/><circle cx="67" cy="25" r="12" fill="${body}"/>`;
const acc={bow:`<path d="M32 18Q20 7 18 19Q20 27 33 21M40 18Q52 7 54 19Q52 27 39 21" fill="#D77C84" stroke="#7A4C35" stroke-width="1.5"/>`,cap:`<path d="M27 19Q48 7 70 19L72 24H26Z" fill="${accent}"/><path d="M48 10V5" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>`,flower:`<circle cx="48" cy="14" r="5" fill="#E69AA7"/><circle cx="42" cy="11" r="5" fill="#F0B2B9"/><circle cx="54" cy="11" r="5" fill="#F0B2B9"/><circle cx="48" cy="8" r="4" fill="#F0B2B9"/><circle cx="48" cy="14" r="2" fill="#D39A42"/>`,fan:`<path d="M40 20Q50 6 61 18Q51 24 40 20Z" fill="#C96F77"/><path d="M43 19L58 17M46 20L60 14M49 20L61 11" stroke="#F4D9B7" stroke-width="1"/>`,bun:`<ellipse cx="48" cy="10" rx="10" ry="5" fill="#F1D5A4"/><path d="M40 10Q48 3 56 10" fill="none" stroke="#C48D52" stroke-width="2"/>`,dango:`<circle cx="56" cy="10" r="4" fill="#E7A5A6"/><circle cx="56" cy="17" r="4" fill="#F0C68A"/><path d="M56 6V27" stroke="#8A684A" stroke-width="1.5"/>`,bell:`<path d="M51 9Q59 11 57 21H45Q43 11 51 9Z" fill="#D8A64D"/><path d="M48 23H54" stroke="#8A684A" stroke-width="2"/>`,scarf:`<path d="M29 70Q48 78 67 70L64 79Q48 84 32 79Z" fill="#C77B71"/>`,lotus:`<path d="M48 22Q38 17 40 10Q48 14 48 22Q48 14 56 10Q58 17 48 22Z" fill="#D78994"/>`,rice:`<path d="M43 12Q48 6 53 12" fill="none" stroke="#7E9A55" stroke-width="3"/><path d="M48 11V22" stroke="#7E9A55" stroke-width="2"/>`,mooncake:`<circle cx="48" cy="15" r="8" fill="#D9A05E"/><path d="M43 15H53M48 10V20" stroke="#FFF0D0" stroke-width="1.5"/>`,leaf:`<path d="M47 21Q39 12 48 8Q56 14 47 21Z" fill="#739C62"/><path d="M47 21V9" stroke="#55744B" stroke-width="1.5"/>`,lucky:`<rect x="40" y="8" width="16" height="13" rx="2" fill="#C54F4F"/><text x="48" y="18" text-anchor="middle" font-size="9" fill="#FFE7A5">福</text>`,tea:`<path d="M40 14H56V22Q48 27 40 22Z" fill="#D6A15E"/><path d="M44 10Q42 5 45 3M51 10Q49 5 52 3" stroke="#C8A67C" stroke-width="1.5" fill="none"/>`}[accessory]||"";
return `<svg class="avatar-art" viewBox="0 0 96 96" aria-label="${name}" role="img">${ears}<circle cx="48" cy="48" r="31" fill="${face}" stroke="${accent}" stroke-width="2"/><ellipse cx="36" cy="49" rx="5.5" ry="7" fill="#4A382E"/><ellipse cx="60" cy="49" rx="5.5" ry="7" fill="#4A382E"/><circle cx="38" cy="47" r="2" fill="#FFFDF5"/><circle cx="62" cy="47" r="2" fill="#FFFDF5"/><ellipse cx="29" cy="59" rx="6" ry="3" fill="#E89DA5" opacity=".7"/><ellipse cx="67" cy="59" rx="6" ry="3" fill="#E89DA5" opacity=".7"/><path d="M44 61Q48 65 52 61" fill="none" stroke="#8B5B52" stroke-width="2" stroke-linecap="round"/>${acc}</svg>`;}

let selectedAvatar="cat-bow",selectedLevel="HSK 1";
function hydrateAvatarChoices(){ $(".avatar-choices button").forEach(b=>{const box=b.querySelector(".avatar-choice-art");if(box)box.innerHTML=avatarSVG(b.dataset.avatar);}); }
function renderProfile(){
 const p=getProfile(),u=currentUser();
 if(!u){
   selectedAvatar="cat-bow"; selectedLevel="HSK 1";
   hydrateAvatarChoices();
   if($("#profileDisplayName")) $("#profileDisplayName").value="";
   if($("#profileMessage")) $("#profileMessage").innerHTML='Bạn cần <a href="./login.html?next=%23profile">đăng nhập</a> hoặc <a href="./register.html">đăng ký</a> để lưu hồ sơ.';
   updateProfilePreview();
   return;
 }
 selectedAvatar=(p?.avatar&&avatarSets[p.avatar])?p.avatar:"cat-bow"; selectedLevel=p?.level||"HSK 1";
 hydrateAvatarChoices();
 $("#profileDisplayName").value=p?.displayName||u.name||"";
 $$(".avatar-choices button").forEach(b=>b.classList.toggle("selected",b.dataset.avatar===selectedAvatar));
 $$(".level-choice button").forEach(b=>b.classList.toggle("selected",b.dataset.level===selectedLevel));
 updateProfilePreview();
}
function updateProfilePreview(){
 const p=getProfile()||{}, name=$("#profileDisplayName")?.value.trim()||p.displayName||currentUser()?.name||"Bạn";
 const avatar=$("#profileAvatarPreview"),nameEl=$("#profileNamePreview"),levelEl=$("#profileLevelPreview"),xpEl=$("#profileXp"),rankEl=$("#profileRank"),bar=$("#profileXpBar");
 if(!avatar)return;
 avatar.innerHTML=avatarSVG(selectedAvatar);nameEl.textContent=name;
 levelEl.textContent=selectedLevel+" · Người mới bắt đầu";
 const xp=p.xp||0,level=Math.floor(xp/100)+1,inside=xp%100;
 xpEl.textContent=xp+" XP";rankEl.textContent="Level "+level;bar.style.width=inside+"%";
 const vocabCount=Array.isArray(p.vocabLearned)?p.vocabLearned.length:0, skills=p.skills||{};
 const setSkill=(key,countId,barId)=>{const value=Math.min(100,Math.round((skills[key]||0)/15*100));const el=$(countId),b=$(barId);if(el)el.textContent=value+"%";if(b)b.style.width=value+"%"};
 const vc=$("#profileVocabCount");if(vc)vc.textContent=vocabCount+" / 500";
 setSkill("reading","#skillReading","#skillReadingBar");setSkill("listening","#skillListening","#skillListeningBar");setSkill("speaking","#skillSpeaking","#skillSpeakingBar");setSkill("writing","#skillWriting","#skillWritingBar");
}
$(".avatar-choices button").forEach(b=>b.onclick=()=>{selectedAvatar=b.dataset.avatar;$$(".avatar-choices button").forEach(x=>x.classList.toggle("selected",x===b));updateProfilePreview()});
$(".level-choice button").forEach(b=>{b.onclick=()=>{if(b.dataset.level!=="HSK 1"){showToast("HSK 2 và HSK 3 đang được hoàn thiện.","error");return}selectedLevel=b.dataset.level;$(".level-choice button").forEach(x=>x.classList.toggle("selected",x===b));updateProfilePreview()}});
if($("#profileDisplayName"))$("#profileDisplayName").oninput=updateProfilePreview;
if($("#profileForm"))$("#profileForm").onsubmit=e=>{e.preventDefault();const u=currentUser();if(!u)return;const old=getProfile()||{};setProfile({displayName:$("#profileDisplayName").value.trim(),avatar:selectedAvatar,level:selectedLevel,xp:old.xp||0,skills:old.skills||{reading:0,listening:0,speaking:0,writing:0},vocabLearned:old.vocabLearned||[],createdAt:old.createdAt||new Date().toISOString()});const a=authLoad(),i=a.findIndex(x=>x.email===u.email);if(i>=0){a[i].name=$("#profileDisplayName").value.trim();localStorage.setItem(AUTH_KEY,JSON.stringify(a));setSession(a[i])}updateAccountUI();showToast("Hồ sơ đã được lưu.");location.hash="profile"};

window.addEventListener("hashchange",route);
if($("#lessonList"))renderLessons();
if($("#quizBody"))renderQuiz();
if($("#structuredNotesList"))renderNotes();
if($("#studyPanel"))renderStudy();
updateAccountUI();
if($("#profileForm")){hydrateAvatarChoices();renderProfile();}
route();
if(window.lucide)lucide.createIcons();