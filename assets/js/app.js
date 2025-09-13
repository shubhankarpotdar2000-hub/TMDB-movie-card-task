const cl = console.log;
const movieContainer = document.getElementById('movieContainer');

let result = '';

const setRating = (rating) => {
	if(rating >= 7){
		return 'badge-success'
	}else if(rating >= 5 && rating <7){
		return 'badge-warning'
	}else{
		return 'badge-danger'
	}
}

movieArray.forEach(movie => {
	result += `<div class="col-md-4 mb-4">
					<div class="card">
						<figure class="movieCard">
							<!-- img --->
							<img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path || movie.poster_path}"
							title="${movie.title || movie.original_title}"
							alt = "${movie.title || movie.original_title}">
							
							<figcaption>
								<div class="titleInfo">
									<div class="row">
										<div class="col-10">
											<h2> ${movie.title || movie.original_title}</h2>
										</div>
										<div class="col-2">
											<h3><span class="badge ${setRating(movie.vote_average)}">${movie.vote_average}</span></h3>
										</div>
									</div>
								</div>
								
								<div class="overview">
									<h5>${movie.title}</h5>
									<p>
										${movie.overview}
									</p>
								</div>
							</figcaption>
						</figure>
					</div>
				</div>`
})


movieContainer.innerHTML = result;
