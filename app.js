const accessKey = "e_oy_CDSI0mk-xkLMmPeEl1BdN3JqGgCqg1d7Gj25Cs";

const searchForm = document.getElementById("search");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const searchMoreBtn = document.getElementById("show-more-btn");

let key = "";
let page = 1;

async function searchImages(){
    keyword = searchBox.ariaValueMax;
    const url = `https://api.unsplash.com/search/photos?${page}=1&query=${keyword}&client_id=${accessKey}`;
    const response = await fetch(url);
    const data = await response.json();

    const results = data.results;
    results.map((result)=> {
        const image = document.createElement("img");
        image.src = result.urls.small;
        const imageLink = document.createElement('a');
        imageLink.href = result.links.html;
        imageLink.target = "_blank";

        imageLink.appendChild(image);
        searchResult.appendChild(imageLink);
    })
}

searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImages()
})