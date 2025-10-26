// opgave11.2_users.js
const userUrl = "https://jsonplaceholder.typicode.com/users";
const postUrl = "https://jsonplaceholder.typicode.com/posts?userId=";

// Generisk async funktion til at hente data
async function get(url) {
  const respons = await fetch(url);
  if (respons.status !== 200) {
    throw new Error(`HTTP Error: ${respons.status}`);
  }
  return await respons.json();
}

// Funktion til at vise fejlmeddelelser
function showError(message) {
  const errorDiv = document.getElementById("error");
  errorDiv.innerHTML = `<div class="error">${message}</div>`;
}

// Funktion til at skjule fejlmeddelelser
function hideError() {
  document.getElementById("error").innerHTML = "";
}

// Async funktion til at hente og vise alle brugere
async function loadUsers() {
  try {
    hideError();
    const users = await get(userUrl);
    displayUsers(users);
    document.getElementById("loading").style.display = "none";
    document.getElementById("users-table").style.display = "table";
  } catch (error) {
    console.error("Fejl ved hentning af brugere:", error);
    showError("Kunne ikke hente brugere. Prøv igen senere.");
    document.getElementById("loading").style.display = "none";
  }
}

// Funktion til at vise brugere i tabellen
function displayUsers(users) {
  const tbody = document.getElementById("users-tbody");
  tbody.innerHTML = "";

  users.forEach((user) => {
    const row = document.createElement("tr");
    row.className = "user-row";
    row.dataset.userId = user.id;
    row.dataset.userName = user.name;

    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td>${user.address.city}</td>
      <td>${user.company.name}</td>
    `;

    // Tilføj click event listener til hver bruger række
    row.addEventListener("click", () =>
      handleUserClick(user.id, user.name, row)
    );

    tbody.appendChild(row);
  });
}

// Async funktion til at håndtere klik på en bruger
async function handleUserClick(userId, userName, clickedRow) {
  try {
    hideError();

    // Fjern tidligere selection
    document.querySelectorAll(".user-row").forEach((row) => {
      row.classList.remove("selected");
    });

    // Markér den valgte bruger
    clickedRow.classList.add("selected");

    // Vis loading besked
    const postsSection = document.getElementById("posts-section");
    const postsTbody = document.getElementById("posts-tbody");
    postsTbody.innerHTML =
      "<tr><td colspan='3' style='text-align: center;'>Indlæser indlæg...</td></tr>";
    postsSection.style.display = "block";

    // Opdater brugernavn i overskrift
    document.getElementById("selected-user-name").textContent = userName;

    // Hent posts for den valgte bruger
    const posts = await get(postUrl + userId);

    // Vis posts
    displayPosts(posts);
  } catch (error) {
    console.error("Fejl ved hentning af posts:", error);
    showError(`Kunne ikke hente indlæg for ${userName}. Prøv igen senere.`);
    document.getElementById("posts-tbody").innerHTML = "";
  }
}

// Funktion til at vise posts i tabellen
function displayPosts(posts) {
  const tbody = document.getElementById("posts-tbody");
  tbody.innerHTML = "";

  if (posts.length === 0) {
    tbody.innerHTML =
      "<tr><td colspan='3' style='text-align: center;'>Ingen indlæg fundet</td></tr>";
    return;
  }

  posts.forEach((post) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${post.id}</td>
      <td><strong>${post.title}</strong></td>
      <td>${post.body}</td>
    `;
    tbody.appendChild(row);
  });
}

// Indlæs brugere når siden loades
loadUsers();
