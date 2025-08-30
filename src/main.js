import searchMovie from './JAVASCRIPT/searchMovie';
import './SCSS/style.scss';

const searchBtn = document.querySelector('.search-btn');
const input = document.querySelector('#search-input');

input.addEventListener('keydown', e => {
	if (e.key === 'Enter') {
		searchMovie(input);
	}
});
searchBtn.addEventListener('click', () => {
	searchMovie(input);
});
