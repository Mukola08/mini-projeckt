let t=document.querySelector(".search-form"),e=document.querySelector(".gallery"),a=document.querySelector(".btn_load"),s="cat",i=1;async function c(){try{let t=`https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${s}&page=${i}&per_page=12&key=53352836-dad5189717df5eb8e42c0a0ba`,e=await fetch(t);return(await e.json()).hits}catch(t){console.log(t)}}async function l(t){try{let a=t.map(({webformatURL:t,tags:e,likes:a,views:s,comments:i,downloads:c})=>`<li class="gelery_items">
  <div class="photo-card">
    <img src="${t}" alt="${e}" />
    <div class="stats">
      <p class="stats-item">
        <i class="material-icons">thumb_up</i>
    ${a}
        1108
      </p>

      <p class="stats-item">
        <i class="material-icons">visibility</i>
            ${s}
        320321
      </p>

      <p class="stats-item">
        <i class="material-icons">comment</i>
            ${i}
        129
      </p>

      <p class="stats-item">
        <i class="material-icons">cloud_download</i>
            ${c}
        176019
      </p>
    </div>
  </div>
</li>`).join("");e.insertAdjacentHTML("beforeend",a)}catch(t){console.log(t)}}async function o(t){try{t&&(e.innerHTML="",i=1);let s=await c();console.log(s),l(s),12===s.length&&(i+=1,a.style.display="flex")}catch(t){console.log(t)}}t.addEventListener("submit",async t=>{t.preventDefault(),s=t.currentTarget.elements.query.value.trim(),await o(!0)}),a.addEventListener("click",async()=>{i+=1,await o(!1)});
//# sourceMappingURL=mini-projeckt.dc0d09ad.js.map
