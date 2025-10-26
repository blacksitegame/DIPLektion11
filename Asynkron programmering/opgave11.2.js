// opgave11.2.js
const userUrl = "https://jsonplaceholder.typicode.com/users";
const postUrl = "https://jsonplaceholder.typicode.com/posts?userId=";

async function get(url) {
  const respons = await fetch(url);
  if (respons.status !== 200)
    // OK
    throw new Error(respons.status);
  return await respons.json();
}

document.getElementById("hentBrugerOgPosts").onclick = async function () {
  try {
    const bruger = await get(userUrl);
    const posts = await get(postUrl + bruger.id);
    document.getElementById("data-container").innerText = JSON.stringify(
      { bruger, posts },
      null,
      2
    );
  } catch (error) {
    console.error(error);
  }
};
