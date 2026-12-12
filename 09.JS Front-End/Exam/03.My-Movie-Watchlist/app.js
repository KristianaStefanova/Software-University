const BASE_URL = 'http://localhost:3030/jsonstore/movies/';

const movieList = document.getElementById('movie-list');

const titleInput = document.getElementById('title');
const directorInput = document.getElementById('director');
const yearInput = document.getElementById('year');

const loadMoviesBtn = document.getElementById('load-movies');
const addMovieBtn = document.getElementById('add-movie');
const editMovieBtn = document.getElementById('edit-movie');

loadMoviesBtn.addEventListener('click', loadMovies);
addMovieBtn.addEventListener('click', addMovie);
editMovieBtn.addEventListener('click', editMovie);

let selectedMovieId = null;

async function loadMovies() {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error('Failed to load movies');
        }

        const movies = await response.json();

        movieList.innerHTML = '';

        Object.values(movies).forEach((movie) => {
            const movieElement = document.createElement('div');
            movieElement.className = 'movie';

            const content = document.createElement('div');
            content.className = 'content';

            const title = document.createElement('p');
            title.textContent = movie.title;

            const director = document.createElement('p');
            director.textContent = movie.director;

            const year = document.createElement('p');
            year.textContent = movie.year;

            content.appendChild(title);
            content.appendChild(director);
            content.appendChild(year);

            const buttonsContainer = document.createElement('div');
            buttonsContainer.className = 'buttons-container';

            const changeBtn = document.createElement('button');
            changeBtn.className = 'change-btn';
            changeBtn.textContent = 'Change';

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';

            changeBtn.addEventListener('click', onChange) 
            
            function onChange() {
                titleInput.value = movie.title;
                directorInput.value = movie.director;
                yearInput.value = movie.year;

                selectedMovieId = movie._id;

                addMovieBtn.disabled = true;
                editMovieBtn.disabled = false;

                movieElement.remove();
            }

            deleteBtn.addEventListener('click', onDelete)
            
            async function onDelete() {
                try {
                    const deleteResponse = await fetch(`${BASE_URL}${movie._id}`, {
                        method: 'DELETE'
                    });

                    if (!deleteResponse.ok) {
                        throw new Error('Failed to delete movie');
                    }

                    await loadMovies();

                } catch (error) {
                    console.error(error);
                }
            }

            buttonsContainer.appendChild(changeBtn);
            buttonsContainer.appendChild(deleteBtn);

            movieElement.appendChild(content);
            movieElement.appendChild(buttonsContainer);

            movieList.appendChild(movieElement);
        });

    } catch (error) {
        console.error(error);
    }
}

async function addMovie() {
    const title = titleInput.value.trim();
    const director = directorInput.value.trim();
    const year = yearInput.value.trim();

    if (!title || !director || !year) {
        return;
    }

    const movieData = {
        title,
        director,
        year
    };

    try {
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movieData)
        };

        const response = await fetch(BASE_URL, options);

        if (!response.ok) {
            throw new Error('Failed to add movie');
        }

        clearInputs();

        await loadMovies();

    } catch (error) {
        console.error(error);
    }
}

async function editMovie() {
    const title = titleInput.value.trim();
    const director = directorInput.value.trim();
    const year = yearInput.value.trim();

    if (!title || !director || !year || !selectedMovieId) {
        return;
    }

    const movieData = {
        title,
        director,
        year
    };

    try {
        const response = await fetch(`${BASE_URL}${selectedMovieId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movieData)
        });

        if (!response.ok) {
            throw new Error('Failed to edit movie');
        }

        clearInputs();

        selectedMovieId = null;

        addMovieBtn.disabled = false;
        editMovieBtn.disabled = true;

        await loadMovies();

    } catch (error) {
        console.error(error);
    }
}

function clearInputs() {
    titleInput.value = '';
    directorInput.value = '';
    yearInput.value = '';
}
