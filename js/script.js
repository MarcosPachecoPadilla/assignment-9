// fetch gifs from giphy and show them on the page
console.log("script.js loaded");

const endpoint =
  "https://api.giphy.com/v1/gifs/search?api_key=4MLuKGLWAyt8y4L7WO26kLPqJKGe3Uyd&q=basketball&limit=8";

const gifContainer = document.querySelector("#gif-container");
const fetchGifBtn = document.querySelector("#fetch-gif-btn");

let images = [];

async function getGifs() {
  try {
    const response = await fetch(endpoint);
    const data = await response.json();

    images = data.data.map(function (gif) {
      return gif.images.original.url;
    });

    console.log(images);

    gifContainer.innerHTML = "";

    for (let i = 0; i < images.length; i++) {
      gifContainer.innerHTML += `
        <img src="${images[i]}" class="col-3 mb-3" alt="gif">
      `;
    }
  } catch (error) {
    console.log("Error:", error);
  }
}

fetchGifBtn.addEventListener("click", async function () {
  await getGifs();
});