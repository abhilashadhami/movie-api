'use strict';
const search=document.querySelector('.form-control');
const butt = document.querySelector('.input-group-text');
const container=document.querySelector('.all_card');
const img=document.querySelector('img');
const not=document.querySelector('.not');
butt.addEventListener('click',handle);
container.innerHTML="";
async function handle(){
    container.innerHTML="";
   const url =`https://imdb.iamidiotareyoutoo.com/search?q=${search.value}`;
   try{
        let data1=await fetch(url);
        let data2=await data1.json();
        console.log(data2);
        let k= data2.description.length;
        if(k<1){
            not.style.opacity=1;
            return;          
        }
         container.classList.remove("not");
        for(let i=0;i<k;i++){
        let html=`<div class="card">
    <img src="${data2.description[i]["#IMG_POSTER"]}" alt="image not available" height="180px" width="300px" style="background-position: center;border-radius: 20px;">
    <h5 style="text-align: center;font-family:cursive; font-size: 1.5rem;">${data2.description[i]["#TITLE"]}</h5>
    <ul>
      <li class="year">Year: ${data2.description[i]["#YEAR"]}</li>
      <li class="rank">IMBD Moviemeter: ${data2.description[i]["#RANK"]}</li>
      <li class="actors">Actors: ${data2.description[i]["#ACTORS"]}</li>
    </ul>
  </div>`;
   not.style.opacity=0;
  container.insertAdjacentHTML("beforeend",html);
  
   }
}
   catch(err){
    console.log('error');
  not.style.opacity=1;
   }
}
