/* The form composes a request; only the visitor's email app sends it. */
(function () {
  'use strict';
  function buildRequest(values) {
    const kinds={depthrend:'Depthrend documentation',cv:'CV request',employment:'Employment enquiry',general:'Anything else'};
    const kind=Object.prototype.hasOwnProperty.call(kinds,values.request) ? kinds[values.request] : kinds.general;
    const name=String(values.name || '').trim(), reason=String(values.reason || '').trim();
    if(!name || !reason)throw Error('Please enter your name and a short reason.');
    const subject=`Portfolio enquiry: ${kind}`;
    const body=[`Request: ${kind}`,`Name: ${name}`,`Organisation: ${String(values.organisation || '').trim() || 'none'}`,`Reply email: ${String(values.email || '').trim() || 'Please reply to the sending email address.'}`,'','Reason:',reason].join('\n');
    return {subject,body};
  }
  if(typeof module !== 'undefined' && module.exports)module.exports={buildRequest};
  if(typeof document === 'undefined')return;
  const form=document.querySelector('#request-form'), status=document.querySelector('#form-status');
  const recipient=window.portfolio?.contactEmail || 'lrdcs.contactme@gmail.com';
  const emailLink=document.querySelector('#contact-email');emailLink.textContent=recipient;emailLink.href='mailto:'+recipient;
  const requested=new URLSearchParams(location.search).get('request');
  document.querySelector('#request-type').value=['depthrend','cv','employment','general'].includes(requested) ? requested : 'general';
  function prepare(){
    if(!form.reportValidity())return null;
    try {
      const result=buildRequest(Object.fromEntries(new FormData(form)));
      document.querySelector('#request-preview').value=result.subject+'\n\n'+result.body;
      return result;
    }catch(error){status.textContent=error.message;return null;}
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();const request=prepare();if(!request)return;
    status.textContent='Opening your email app. Your request is not sent yet: review the draft and press Send. If no app opens, use “No email app configured?” below.';
    location.href=`mailto:${recipient}?subject=${encodeURIComponent(request.subject)}&body=${encodeURIComponent(request.body)}`;
  });
  document.querySelector('#copy-request').addEventListener('click',async()=>{
    const request=prepare();if(!request)return;
    const preview=document.querySelector('#request-preview');
    try {await navigator.clipboard.writeText(preview.value);status.textContent='Request copied. Paste it into your email, then send it to '+recipient+'.';}
    catch {preview.focus();preview.select();status.textContent='Your request text is selected. Press Ctrl+C (or Copy), then paste it into your email.';}
  });
})();
