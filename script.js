// غيّر كلمة المرور هنا قبل النشر
const SITE_PASSWORD = '18/4/2009';
const gate = document.getElementById('gate');
const site = document.getElementById('site');
const pass = document.getElementById('pass');
function unlock(){
  if(pass.value === SITE_PASSWORD){gate.classList.add('hidden');site.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
  else {document.getElementById('passHint').textContent='جربي تاني يا قمر ❤️';pass.value='';}
}
document.getElementById('unlock').addEventListener('click',unlock);
pass.addEventListener('keydown',e=>{if(e.key==='Enter')unlock()});
document.querySelectorAll('[data-scroll]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.scroll).scrollIntoView({behavior:'smooth'})));
const modal=document.getElementById('modal');
document.querySelectorAll('.gift').forEach(b=>b.addEventListener('click',()=>{document.getElementById('modalText').textContent=b.dataset.gift;modal.classList.remove('hidden')}));
document.getElementById('closeModal').addEventListener('click',()=>modal.classList.add('hidden'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.add('hidden')});
// إرسال أمنية نونو إلى البريد الإلكتروني عبر Web3Forms.
const wishForm=document.getElementById('wishForm');
const wishInput=document.getElementById('wishInput');
const wishFeedback=document.getElementById('wishFeedback');
const wishButton=document.getElementById('wishSave');

if(wishForm){
  wishForm.addEventListener('submit',async(event)=>{
    event.preventDefault();
    const wish=wishInput.value.trim();

    if(!wish){
      wishFeedback.textContent='اكتبي أمنيتك الأول يا نونو ❤️';
      wishInput.focus();
      return;
    }

    wishButton.disabled=true;
    wishButton.textContent='جاري إرسال أمنيتك...';
    wishFeedback.textContent='';

    try{
      const response=await fetch('https://api.web3forms.com/submit',{
        method:'POST',
        body:new FormData(wishForm)
      });
      const result=await response.json();

      if(response.ok && result.success){
        wishFeedback.textContent='وصلت أمنيتك بنجاح ❤️';
        wishForm.reset();
      }else{
        wishFeedback.textContent=result.message || 'حصلت مشكلة في الإرسال. حاولي تاني.';
      }
    }catch(error){
      wishFeedback.textContent='تعذر الإرسال. اتأكدي من اتصال الإنترنت وحاولي تاني.';
    }finally{
      wishButton.disabled=false;
      wishButton.textContent='ابعتي أمنيتك ❤️';
    }
  });
}
const audio=document.getElementById('song');
const musicBtn=document.getElementById('musicBtn');
const playIcon=document.getElementById('playIcon');
const progress=document.getElementById('trackProgress');
const currentTimeEl=document.getElementById('currentTime');
const durationEl=document.getElementById('duration');
const formatTime=value=>{if(!Number.isFinite(value))return '0:00';const m=Math.floor(value/60),s=Math.floor(value%60);return `${m}:${String(s).padStart(2,'0')}`;};
async function toggleMusic(){
  if(audio.paused){try{await audio.play();}catch(e){currentTimeEl.textContent='ضيفي song.mp3';}}
  else audio.pause();
}
musicBtn.addEventListener('click',toggleMusic);
audio.addEventListener('play',()=>{playIcon.textContent='Ⅱ';musicBtn.classList.add('is-playing');musicBtn.setAttribute('aria-label','إيقاف الأغنية');});
audio.addEventListener('pause',()=>{playIcon.textContent='▶';musicBtn.classList.remove('is-playing');musicBtn.setAttribute('aria-label','تشغيل الأغنية');});
audio.addEventListener('loadedmetadata',()=>{durationEl.textContent=formatTime(audio.duration);});
audio.addEventListener('timeupdate',()=>{if(Number.isFinite(audio.duration)){progress.value=(audio.currentTime/audio.duration)*100;currentTimeEl.textContent=formatTime(audio.currentTime);durationEl.textContent=formatTime(audio.duration);}});
progress.addEventListener('input',()=>{if(Number.isFinite(audio.duration))audio.currentTime=(Number(progress.value)/100)*audio.duration;});
document.getElementById('backBtn').addEventListener('click',()=>{audio.currentTime=Math.max(0,audio.currentTime-10);});
document.getElementById('forwardBtn').addEventListener('click',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,audio.currentTime+10);});


// كل كرة زينة تفتح صورة معلّقة على فرع الشجرة.
document.querySelectorAll('.tree-ball').forEach(ball=>{
  ball.addEventListener('click',()=>{
    const photo=document.getElementById(ball.dataset.photo);
    if(!photo) return;
    const opening=!photo.classList.contains('show');
    photo.classList.toggle('show',opening);
    ball.classList.toggle('opened',opening);
    ball.setAttribute('aria-pressed',String(opening));
  });
});

// إظهار تنبيه واضح لو ملف فيديو غير موجود أو لا يمكن تشغيله.
document.querySelectorAll('.video-grid video').forEach((video)=>{
  video.addEventListener('error',()=>{
    let note=video.parentElement.querySelector('.video-error');
    if(!note){
      note=document.createElement('p');
      note.className='video-error';
      note.textContent='الفيديو ده مش ظاهر: راجعي اسم الملف ومكانه داخل assets/videos/';
      video.insertAdjacentElement('afterend',note);
    }
  });
});
