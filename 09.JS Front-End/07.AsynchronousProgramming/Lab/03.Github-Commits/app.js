async function loadCommits() {
    const githubUsername = document.getElementById('username').value.trim();
    const repoName = document.getElementById('repo').value.trim();
    const commitsList = document.getElementById('commits');
    const url = `https://api.github.com/repos/${githubUsername}/${repoName}/commits`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            const li = document.createElement('li');
            li.textContent = `Error: ${response.status} (Not Found)`;
            commitsList.appendChild(li);
            return;
        }

        const commits = await response.json();

        commits.forEach(commit => {
            const li = document.createElement('li');
            li.textContent = `${commit.commit.author.name}: ${commit.commit.message}`;
            commitsList.appendChild(li);
        })

    } catch (error) {
        commitsList.innerHTML = '';
        const li = document.createElement('li');
        li.textContent = `Error: ${error.message}`;
        commitsList.appendChild(li);
    }
}