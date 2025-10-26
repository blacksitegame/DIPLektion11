// opgave11.1.js
const userUrl = "https://jsonplaceholder.typicode.com/users";
// const userUrl = "https://jsonplaceholder.typicode.com/users/11";
// const userUrl = 'httpz://jsonplaceholder.typicode.com/users';

async function get(url) {
  const respons = await fetch(url);
  if (respons.status !== 200)
    // OK
    throw new Error(respons.status);
  return await respons.json();
}

document.getElementById("hentBruger").onclick = async function () {
  try {
    const bruger = await get(userUrl);
    const tbody = document.getElementById("data-container");
    tbody.innerHTML = ""; // Clear previous data
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${bruger.id}</td>
      <td>${bruger.name}</td>
      <td>${bruger.email}</td>
    `;
    tbody.appendChild(row);
  } catch (error) {
    console.error(error);
  }
};
