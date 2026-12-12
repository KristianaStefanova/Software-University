async function loadRepos() {
	const usernameValue = document.getElementById('username').value.trim();
	const ulRef = document.getElementById("repos");

	try {
		const url = `https://api.github.com/users/${usernameValue}/repos`;
		const response = await fetch(url);
		const data = await response.json();
		ulRef.innerHTML = '';

		for (const repo of data) {
			const li = document.createElement('li');
			const a = document.createElement('a');
			a.href = repo.html_url;
			a.textContent = repo.full_name;
			li.appendChild(a);
			ulRef.appendChild(li);
		}

	} catch (error) {
		ulRef.innerHTML = '';
		const li = document.createElement('li');
		li.textContent = `Error: ${error.message}`;
		ulRef.appendChild(li);
	}
}

