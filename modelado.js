document.querySelectorAll('.model-panel').forEach(panel => {
  const controls = [...panel.querySelectorAll('.model-node')];
  const answers = [...panel.querySelectorAll('.model-answer')];
  function choose(i) {
    controls.forEach((button,n)=>button.setAttribute('aria-pressed',String(i===n)));
    answers.forEach((answer,n)=>answer.hidden=i!==n);
  }
  controls.forEach((button,i)=>{
    button.addEventListener('click',()=>choose(i));
    button.addEventListener('keydown',event=>{
      let next;
      switch(event.key){
        case 'ArrowDown': case 'ArrowRight': next=(i+1)%controls.length;break;
        case 'ArrowUp': case 'ArrowLeft': next=(i+controls.length-1)%controls.length;break;
        case 'Home':next=0;break;
        case 'End':next=controls.length-1;break;
        default:return;
      }
      event.preventDefault();
      choose(next);
      controls[next].focus();
    });
  });
  panel.querySelectorAll('[data-vista]').forEach(button=>{
    button.addEventListener('click',()=>{
      const picture=document.querySelector('#vista-'+button.dataset.vista+' .picture');
      if (picture) picture.click();
    });
  });
});
