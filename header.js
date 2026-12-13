/* Grade page tools open the same planner tool directly; planner uses its existing dialog handlers. */
(()=>{
 const header=document.querySelector('.uct-header');
 const menu=document.getElementById('menuDialog');
 if(!header||!menu)return;
 const tools=[...menu.querySelectorAll('[data-open]')].map(x=>x.dataset.open);
 if(header.dataset.page==='grades'){
   header.querySelector('[data-open="menuDialog"]').addEventListener('click',()=>menu.showModal());
   menu.querySelector('[data-close]').addEventListener('click',()=>menu.close());
   menu.querySelectorAll('[data-open]').forEach(button=>button.addEventListener('click',()=>{location.href='planner.html?tool='+encodeURIComponent(button.dataset.open)}));
 }else{
   const requested=new URLSearchParams(location.search).get('tool');
   if(tools.includes(requested)&&document.getElementById(requested)){
     openDrawer(requested);
     const url=new URL(location.href);url.searchParams.delete('tool');history.replaceState(null,'',url);
   }
 }
})();
