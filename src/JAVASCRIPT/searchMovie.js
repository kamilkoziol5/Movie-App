import key from './_key';

export default async function searchMovie(input) {
	const resultDiv = document.querySelector('.result');

	const url = `http://www.omdbapi.com/?t=${input.value}&apikey=${key}`;

	try {
		const response = await fetch(url);
		const data = await response.json();
		console.log(data);
		const imgSrc = data.Poster;
		const title = data.Title;
		const rate = data.imdbRating;
		const pg = data.Rated;
		const year = data.Year;
		const time = data.Runtime;
		const categories = data.Genre;
		const plot = data.Plot;
		const cast = data.Actors;

		if (input.value.length == 0) {
			input.classList.add('error');
			return;
		}

		if (data.Response === 'False') {
			resultDiv.innerHTML = `<h3>Movie dont exist!</h3>`;
			input.classList.add('error');
			return;
		}

		resultDiv.classList.add('show');
		input.classList.remove('error');

		resultDiv.innerHTML = `
            	<div class="info-top-container">
					<div class="img-div">
						<img src="${imgSrc}" alt="Movie Poster" />
					</div>

					<div class="movie-info">
						<div class="title">
							<h1 class="movie-title">${title}</h1>
						</div>
						<div class="star">
							<img src="public/star.png" alt="" />
							<span class="star-rate">${rate}</span>
						</div>
						<div class="movie-year-time">
							<span class="pg">${pg}</span>
							<span class="year">${year}</span>
							<span class="time">${time}</span>
						</div>

						<div class="movie-category">
							
						</div>
					</div>
				</div>

				<div class="info-bottom-info">
					<div class="plot">
						Plot:
						<p class="plot-info">
							${plot}
						</p>
					</div>

					<div class="cast">
						Cast:
						<p class="cast-info">${cast}</p>
					</div>
				</div>
            
            `;

		const categoriesDiv = resultDiv.querySelector('.movie-category');
		categories.split(',').forEach(genre => {
			const div = document.createElement('div');
			div.classList.add('category');
			div.textContent = genre.trim();
			categoriesDiv.appendChild(div);
		});


		const img = resultDiv.querySelector('.img-div img');
		img.addEventListener('load', () => {
			img.parentElement.classList.add('loaded');
		});

		input.value = '';
	} catch (err) {
		console.log(err);
	}
}
