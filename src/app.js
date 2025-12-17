const formEl = document.querySelector(".search-form");
const listEl = document.querySelector(".gallery");
const btnEl = document.querySelector(".btn_load");

// const element = document.getElementById(".my-element-selector");
// element.scrollIntoView({
//   behavior: "smooth",

//   block: "end",
// });

const API_KEY = "53352836-dad5189717df5eb8e42c0a0ba";
const PER_PAGE = 12;

let sourchText = "cat";

let page = 1;

async function getImages() {
  try {
    const url = `https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${sourchText}&page=${page}&per_page=${PER_PAGE}&key=${API_KEY}`;
    const respons = await fetch(url);
    const date = await respons.json();
    return date.hits;
  } catch (error) {
    console.log(error); 
  }
}

async function showImages(img) {
  try {
      const item = img.map(({ webformatURL, tags, likes, views, comments, downloads }) => {
          return `<li class="gelery_items">
  <div class="photo-card">
    <img src="${webformatURL}" alt="${tags}" />
    <div class="stats">
      <p class="stats-item">
        <i class="material-icons">thumb_up</i>
    ${likes}
        1108
      </p>

      <p class="stats-item">
        <i class="material-icons">visibility</i>
            ${views}
        320321
      </p>

      <p class="stats-item">
        <i class="material-icons">comment</i>
            ${comments}
        129
      </p>

      <p class="stats-item">
        <i class="material-icons">cloud_download</i>
            ${downloads}
        176019
      </p>
    </div>
  </div>
</li>`;
      }).join("");
      listEl.insertAdjacentHTML("beforeend", item)
  } catch (error) {
    console.log(error);
  }
}

async function loadImages(isItem) {
  try {
    if (isItem) {
      listEl.innerHTML = ""
      page = 1
    }
    const images = await getImages();
    console.log(images);
    showImages(images);
    if (images.length === PER_PAGE) {
      page += 1
      btnEl.style.display = "flex"
    }
  } catch (error) {
    console.log(error);
  }
}

formEl.addEventListener("submit", async (evt) => {
  evt.preventDefault();
  const text = evt.currentTarget.elements.query.value.trim();
  sourchText = text;
  await loadImages(true);
});

btnEl.addEventListener("click", async () => {
  page += 1
  await loadImages(false)
})