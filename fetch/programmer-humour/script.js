async function fetchLatestComic() {
  const response = await fetch("https://xkcd.now.sh/?comic=latest");

  if (!response.ok) {
    throw new Error(`Failed to fetch latest comic: ${response.status}`);
  }

  const comic = await response.json();
  console.log(comic);
  return comic;
}

fetchLatestComic();
