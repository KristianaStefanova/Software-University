// async function loadRepos() {
//    const divFRef = document.getElementById("res");

//    const response = await fetch("https://api.github.com/users/testnakov/repos");
//    const data = await response.text();
//    divFRef.textContent = data;
// }

function loadRepos() {
   const divFRef = document.getElementById("res");

   fetch("https://api.github.com/users/testnakov/repos")
      .then(response => response.text())
      .then(data => divFRef.textContent = data)
}