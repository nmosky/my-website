'use strict';
const formatData={
 diagnostic:{output:'A written diagnosis and ranked priorities.',description:'Evidence, gaps and recommended next steps in one product review.',cta:'Discuss a diagnostic',service:'Product diagnostic',preview:`<div class="preview-sheet"><div class="sheet-heading"><span class="sheet-title">Product review</span><span class="sample-label">Sample output</span></div><div class="review-table"><div class="table-row table-head"><span>Question</span><span>Evidence to review</span></div><div class="table-row"><span>Activation</span><span>First-session funnel</span></div><div class="table-row"><span>Retention</span><span>Return-use cohorts</span></div><div class="table-row"><span>Monetization</span><span>Paid-user journey</span></div></div><div class="sheet-conclusion"><span class="sheet-dot"></span><strong>Priorities + open questions</strong></div></div>`},
 validation:{output:'Priorities, test briefs and decision criteria.',description:'A plan for what to test next, with a prototype where it helps resolve uncertainty.',cta:'Discuss strategy & validation',service:'Strategy & validation',preview:`<div class="preview-sheet"><div class="sheet-heading"><span class="sheet-title">Validation plan</span><span class="sample-label">Sample output</span></div><div class="validation-path"><div><span class="step-dot"></span><strong>Hypothesis</strong><p>What needs to be true?</p></div><div><span class="step-dot"></span><strong>Smallest test</strong><p>How can we check it?</p></div><div><span class="step-dot lime-dot"></span><strong>Decision</strong><p>Continue, change or stop.</p></div></div><div class="sheet-conclusion"><span class="sheet-dot"></span><strong>Success and stop criteria, agreed first</strong></div></div>`},
 embedded:{output:'Product priorities with clear ownership.',description:'An operating product plan, decision owners and a rhythm for reviewing experiments.',cta:'Discuss embedded leadership',service:'Embedded leadership',preview:`<div class="preview-sheet"><div class="sheet-heading"><span class="sheet-title">Decision board</span><span class="sample-label">Sample output</span></div><div class="decision-board"><div><span class="board-label">Prioritize</span><strong>Product direction</strong><span class="board-owner">Product + founder</span></div><div><span class="board-label">Prepare</span><strong>Experiment launch</strong><span class="board-owner">Product + engineering</span></div><div><span class="board-label">Review</span><strong>Evidence &amp; next step</strong><span class="board-owner">Product + data</span></div></div><div class="sheet-conclusion"><span class="sheet-dot"></span><strong>Decisions, owners and next checks</strong></div></div>`}
};
const caseData={
  marketplace:{image:'assets/marketplace-photo-v5.webp',context:'Venture-backed B2B wholesale marketplace',title:'Self-service ordering for a wholesale marketplace.',body:`<h3>The work</h3><p>An embedded product-lead engagement covering a self-service store portal, an AI selling assistant for field representatives and photo-based shelf verification.</p><h3>Observed result</h3><p class="case-highlight">Within four months of launch, the store portal accounted for roughly 30% of marketplace GMV.</p><p>The figure measures the portal’s share of GMV. It does not measure incremental growth in total marketplace GMV.</p><h3>Client perspective</h3><blockquote>“…synthesizing the needs of three distinct marketplace participants — brands, sales representatives, and retailers — into a unified product strategy that improves efficiency across the entire wholesale ecosystem.”</blockquote><figcaption>Co-Founder and CTO, B2B wholesale marketplace</figcaption>`},
  ai:{image:'assets/consumer-ai-photo-v14.webp',context:'Consumer generative-AI photo app',title:'A six-month product strategy for a consumer AI app.',body:`<h3>Context</h3><p>A consumer generative-AI photo app with $50M+ ARR at the time of the engagement. This describes the company’s scale, not revenue attributed to the work.</p><h3>The work</h3><p>An audit of retention, monetization and positioning, followed by a six-month product strategy.</p><h3>Outcome of the advisory work</h3><p class="case-highlight">A six-month product roadmap focused on day-30 retention of new paid users.</p><p>Recommendations included trending content on the home screen.</p><h3>Client perspective</h3><blockquote>“Few product managers I have worked with understand a business as quickly and deliver results as fast.”</blockquote><figcaption>Founder and CEO, consumer generative-AI company</figcaption>`}
};
const tabs=[...document.querySelectorAll('[data-format]')];
const formatPanel=document.querySelector('#format-panel');
const formatChoices=document.querySelector('.format-choices');
const mobileFormats=window.matchMedia('(max-width:700px)');
let activeFormat='diagnostic';
function selectFormat(key,focus=false){
 const mobile=mobileFormats.matches;
 if(!key&&!mobile)key='diagnostic';
 activeFormat=key;
 tabs.forEach(tab=>{const selected=tab.dataset.format===key;
   if(mobile){tab.removeAttribute('role');tab.removeAttribute('aria-selected');tab.setAttribute('aria-expanded',String(selected));tab.tabIndex=0;}
   else{tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(selected));tab.removeAttribute('aria-expanded');tab.tabIndex=selected?0:-1;}
   tab.querySelector('.format-tab-symbol').textContent=selected?'−':'+';
   if(selected&&focus)tab.focus();
 });
 if(mobile){formatChoices.removeAttribute('role');formatChoices.removeAttribute('aria-orientation');formatPanel.setAttribute('role','region');}
 else{formatChoices.setAttribute('role','tablist');formatChoices.setAttribute('aria-orientation','vertical');formatPanel.setAttribute('role','tabpanel');}
 formatPanel.hidden=!key;
 if(!key)return;
 const data=formatData[key];
 formatPanel.setAttribute('aria-labelledby','tab-'+key);
 (mobile?document.querySelector('[data-format-item="'+key+'"]'):document.querySelector('.format-layout')).append(formatPanel);
 document.querySelector('#output-preview').innerHTML=data.preview;
 document.querySelector('#format-output').textContent=data.output;
 document.querySelector('#format-description').textContent=data.description;
 const cta=document.querySelector('#format-cta');cta.dataset.service=data.service;cta.textContent=data.cta;
}
tabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>selectFormat(mobileFormats.matches&&activeFormat===tab.dataset.format?null:tab.dataset.format));
 tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectFormat(tabs[next].dataset.format,true)});
});
mobileFormats.addEventListener('change',()=>selectFormat(activeFormat));
selectFormat(activeFormat);

const caseDialog=document.querySelector('#case-dialog');
const enquiryDialog=document.querySelector('#enquiry-dialog');
let activeCaseTrigger=null;
function syncBodyLock(){document.body.classList.toggle('modal-open',Boolean(document.querySelector('dialog[open]')))}
let enquiryReturnFocus=null;
function openEnquiry(service='Not sure yet'){enquiryReturnFocus=document.activeElement;document.querySelector('#service').value=service;document.querySelector('#form-status').textContent='';if(!enquiryDialog.open)enquiryDialog.showModal();syncBodyLock()}
document.querySelectorAll('[data-enquire]').forEach(button=>button.addEventListener('click',()=>openEnquiry(button.dataset.service||'Not sure yet')));
document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{const c=caseData[button.dataset.case];if(!c)return;activeCaseTrigger=button;document.querySelector('#case-dialog-context').textContent=c.context;document.querySelector('#case-dialog-title').textContent=c.title;document.querySelector('#case-dialog-body').innerHTML=c.body;const img=document.querySelector('#case-dialog-image');img.src=c.image;img.alt=button.dataset.case==='marketplace'?'Illustrative scenario of a shop owner placing a wholesale order':'Illustrative photo of a person exploring portrait treatments in a mobile photo app';caseDialog.showModal();caseDialog.scrollTop=0;syncBodyLock()}));
document.querySelector('#case-enquire').addEventListener('click',()=>{caseDialog.close();openEnquiry()});
for(const dialog of document.querySelectorAll('dialog')){dialog.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('close',()=>{syncBodyLock();if(dialog===enquiryDialog&&enquiryReturnFocus?.isConnected)enquiryReturnFocus.focus();if(dialog===caseDialog&&activeCaseTrigger&&!enquiryDialog.open)activeCaseTrigger.focus()});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()})}

const form=document.querySelector('#enquiry-form');
const errors={name:'Please enter your name.',email:'Enter an email address we can reply to.',decision:'Please describe the product decision you need help with.'};
function validateField(input){const invalid=!input.value.trim()||!input.validity.valid;input.setAttribute('aria-invalid',String(invalid));document.querySelector('#'+input.id+'-error').textContent=invalid?errors[input.id]:'';return !invalid}
for(const id of Object.keys(errors)){const input=document.getElementById(id);input.addEventListener('blur',()=>{if(input.value||input.getAttribute('aria-invalid')==='true')validateField(input)});input.addEventListener('input',()=>{if(input.getAttribute('aria-invalid')==='true')validateField(input)})}
form.addEventListener('submit',e=>{e.preventDefault();let firstInvalid=null;for(const id of Object.keys(errors)){const input=document.getElementById(id);if(!validateField(input)&&!firstInvalid)firstInvalid=input;}if(firstInvalid){firstInvalid.focus();return;}const subject='PT Advisory — '+document.querySelector('#service').value;const body='Name: '+document.querySelector('#name').value.trim()+'\nWork email: '+document.querySelector('#email').value.trim()+'\nHow can we help: '+document.querySelector('#service').value+'\n\n'+document.querySelector('#decision').value.trim();window.location.href='mailto:info@producttrends.io?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);document.querySelector('#form-status').textContent='Review the draft in your email app and send it to info@producttrends.io. You can also book a call above.'});


// Two-slide carousel. Explicit state keeps the selected case stable during resize.
const caseViewport=document.querySelector('#case-viewport');
const caseSlides=[...document.querySelectorAll('.case-slide')];
const casePrev=document.querySelector('#case-prev');
const caseNext=document.querySelector('#case-next');
const caseDots=[...document.querySelectorAll('[data-slide]')];
let visibleCase=0;
function updateCasePosition(){
 const left=caseSlides[visibleCase].offsetLeft-caseSlides[0].offsetLeft;
 caseViewport.style.setProperty('--case-x',-left+'px');
 casePrev.disabled=visibleCase===0;caseNext.disabled=visibleCase===caseSlides.length-1;
 caseDots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===visibleCase)));
 caseSlides.forEach((slide,i)=>{slide.setAttribute('aria-hidden',String(i!==visibleCase));slide.querySelector('[data-case]').tabIndex=i===visibleCase?0:-1;});
 document.querySelector('#case-announcement').textContent='Case '+(visibleCase+1)+' of '+caseSlides.length+': '+(visibleCase===0?'B2B marketplace.':'Consumer AI.');
}
function goToCase(index){visibleCase=Math.max(0,Math.min(caseSlides.length-1,index));updateCasePosition();}
casePrev.addEventListener('click',()=>goToCase(visibleCase-1));caseNext.addEventListener('click',()=>goToCase(visibleCase+1));
caseDots.forEach(dot=>dot.addEventListener('click',()=>goToCase(Number(dot.dataset.slide))));
caseViewport.addEventListener('keydown',e=>{if(e.target!==caseViewport)return;if(e.key==='ArrowRight'){e.preventDefault();goToCase(visibleCase+1)}else if(e.key==='ArrowLeft'){e.preventDefault();goToCase(visibleCase-1)}else if(e.key==='Home'){e.preventDefault();goToCase(0)}else if(e.key==='End'){e.preventDefault();goToCase(caseSlides.length-1)}});
let touchStart=null,suppressCarouselClickUntil=0;
caseViewport.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;touchStart={x:e.clientX,y:e.clientY,id:e.pointerId};},{passive:true});
caseViewport.addEventListener('pointerup',e=>{if(!touchStart||touchStart.id!==e.pointerId)return;const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2){suppressCarouselClickUntil=performance.now()+250;goToCase(visibleCase+(dx<0?1:-1));}},{passive:true});
caseViewport.addEventListener('pointercancel',()=>{touchStart=null;},{passive:true});
caseViewport.addEventListener('click',e=>{if(performance.now()<suppressCarouselClickUntil){e.preventDefault();e.stopPropagation();}},true);
let carouselResizeFrame=0;window.addEventListener('resize',()=>{cancelAnimationFrame(carouselResizeFrame);carouselResizeFrame=requestAnimationFrame(updateCasePosition);});
updateCasePosition();


// Background video stays silent and can be paused; reduced motion starts still.
const heroVideo=document.querySelector('#hero-video');
const videoToggle=document.querySelector('#video-toggle');
const reducedVideoMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let videoUserPaused=reducedVideoMotion.matches,videoInView=true;
heroVideo.muted=true;
function updateVideoControl(){const paused=heroVideo.paused;videoToggle.dataset.state=paused?'paused':'playing';videoToggle.setAttribute('aria-label',paused?'Play background video':'Pause background video');}
function applyVideoPlayback(){if(videoUserPaused||!videoInView||document.hidden){heroVideo.pause();updateVideoControl();return;}heroVideo.play().then(updateVideoControl).catch(updateVideoControl);}
videoToggle.addEventListener('click',()=>{videoUserPaused=!heroVideo.paused;if(videoUserPaused)heroVideo.pause();else heroVideo.play().catch(updateVideoControl);updateVideoControl();});
heroVideo.addEventListener('play',updateVideoControl);heroVideo.addEventListener('pause',updateVideoControl);
new IntersectionObserver(entries=>{videoInView=entries[0].isIntersecting;applyVideoPlayback();},{threshold:.05}).observe(document.querySelector('.hero-video-section'));
document.addEventListener('visibilitychange',applyVideoPlayback);
reducedVideoMotion.addEventListener('change',e=>{videoUserPaused=e.matches;applyVideoPlayback();});
applyVideoPlayback();
