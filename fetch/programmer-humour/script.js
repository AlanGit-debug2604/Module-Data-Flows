const comicTitle = document.getElementById("comic-title");
const comicStatus = document.getElementById("comic-status");
const comicImage = document.getElementById("comic-image");

async function fetchLatestComic() {
  const response = await fetch("https://xkcd.now.sh/?comic=latest");

  if (!response.ok) {
    throw new Error(`Failed to fetch latest comic: ${response.status}`);
  }

  const comic = await response.json();
  console.log(comic);
  comicTitle.textContent = comic.title;
  comicImage.src = comic.img;
  comicImage.alt = comic.alt;
  comicImage.hidden = false;
  comicStatus.textContent = "Comic loaded.";
  return comic;
}

fetchLatestComic();
