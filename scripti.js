const accessKey = 'p-5ctIM9jUfyleA9Ra5viiTolCfKuJWKPR7pKHc-mbw';
const searchForm = document.querySelector('form');
const searchInput = document.querySelector('.search-input');[]
const imagesContainer = document.querySelector('.images-container');
const loadMoreBtn = document.querySelector('.loadMoreBtn');


let page = 1;
//functions to fetch images using unsplash api

const fetchImages = async (query, pageNo) => {
    if(pageNo ===1){
    imagesContainer.innerHTML = ''; // Clear the container
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=p-5ctIM9jUfyleA9Ra5viiTolCfKuJWKPR7pKHc-mbw`;

    try {
        const response = await fetch(url);
        const data = await response.json();


        if(data.results.length > 0){
        data.results.forEach(photo => {
            // creating image div 
            const imageElement = document.createElement('img');
            imageElement.classList.add('imageDiv');
            imageElement.src = photo.urls.regular;

            // Creating overlay
            const overlayElement = document.createElement('div');
            overlayElement.classList.add('overlay');

            //creating overlay text
            const overlayText = document.createElement('h3');
            overlayText.innerText = `${photo.alt_description}`;

            // Creating image container
            const imageContainer = document.createElement('div');
            imageContainer.classList.add('imageContainer'); // Optional: Add a class to the container

            imageContainer.appendChild(imageElement);
            overlayElement.appendChild(overlayText);
            imageContainer.appendChild(overlayElement); // Append overlay to the container
            imagesContainer.appendChild(imageContainer);
        });
          // Handling the display of the "Load More" button
          if (data.total_pages === pageNo) {
            loadMoreBtn.style.display = "none";
        } 
        else {
            loadMoreBtn.style.display = "block"; // Fixed typo here
        }
    }
    else{
        imagesContainer.innerHTML = `<h2>NO IMAGE FOUND</h2>`
        if(loadMoreBtn.style.display ==="block"){
            loadMoreBtn.style.display = "none";
        }
    }
    } catch (error) {
        console.error('Error fetching images:', error);
    }
}


//adding event listener to search form
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputText = searchInput.value.trim();
    if(inputText !== ''){
        page = 1;
        fetchImages(inputText, page);
    }
    else{
        imagesContainer.innerHTML = `<h2>Please enter a search query.</h2>`;
        if(loadMoreBtn.style.display ==="block"){
            loadMoreBtn.style.display = "none";
        }
    }
});

//adding event listener to load more button to fetch more images
loadMoreBtn.addEventListener('click', () => {
    fetchImages(searchInput.value.trim(), ++page);
});