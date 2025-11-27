const btn=document.querySelectorAll('.controls .control');
 pageReload=()=>{
    for(let i=0;i<btn.length;i++){
        btn[i].onclick=function(){
            let curbnt=document.querySelectorAll('.active-btn');
            curbnt[0].classList.remove('active-btn');
            this.className +=' active-btn';

            let id=btn[i].dataset.id;
            let cursect=document.querySelectorAll('.active');
            cursect[0].classList.remove('active');
            let sect=document.getElementById(id).classList.add('active');
           
        }
        
    }
    }

 pageReload();


