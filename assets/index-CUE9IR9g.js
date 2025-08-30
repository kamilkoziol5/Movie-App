(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function c(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function r(e){if(e.ep)return;e.ep=!0;const t=c(e);fetch(e.href,t)}})();const b="b5b2c1f8";async function d(s){const o=document.querySelector(".result"),c=`http://www.omdbapi.com/?t=${s.value}&apikey=${b}`;try{const e=await(await fetch(c)).json();console.log(e);const t=e.Poster,i=e.Title,u=e.imdbRating,v=e.Rated,p=e.Year,m=e.Runtime,f=e.Genre,g=e.Plot,y=e.Actors;if(s.value.length==0){s.classList.add("error");return}if(e.Response==="False"){o.innerHTML="<h3>Movie dont exist!</h3>",s.classList.add("error");return}o.classList.add("show"),s.classList.remove("error"),o.innerHTML=`
            	<div class="info-top-container">
					<div class="img-div">
						<img src="${t}" alt="Movie Poster" />
					</div>

					<div class="movie-info">
						<div class="title">
							<h1 class="movie-title">${i}</h1>
						</div>
						<div class="star">
							<img src="public/star.png" alt="" />
							<span class="star-rate">${u}</span>
						</div>
						<div class="movie-year-time">
							<span class="pg">${v}</span>
							<span class="year">${p}</span>
							<span class="time">${m}</span>
						</div>

						<div class="movie-category">
							
						</div>
					</div>
				</div>

				<div class="info-bottom-info">
					<div class="plot">
						Plot:
						<p class="plot-info">
							${g}
						</p>
					</div>

					<div class="cast">
						Cast:
						<p class="cast-info">${y}</p>
					</div>
				</div>
            
            `;const h=o.querySelector(".movie-category");f.split(",").forEach(L=>{const n=document.createElement("div");n.classList.add("category"),n.textContent=L.trim(),h.appendChild(n)});const l=o.querySelector(".img-div img");l.addEventListener("load",()=>{l.parentElement.classList.add("loaded")}),s.value=""}catch(r){console.log(r)}}const $=document.querySelector(".search-btn"),a=document.querySelector("#search-input");a.addEventListener("keydown",s=>{s.key==="Enter"&&d(a)});$.addEventListener("click",()=>{d(a)});
