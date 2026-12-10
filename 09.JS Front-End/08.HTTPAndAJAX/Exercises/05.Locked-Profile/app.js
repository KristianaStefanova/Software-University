
function lockedProfile() {
    const url = "http://localhost:3030/jsonstore/advanced/profiles";
    const main = document.getElementById("main");

    loadUsers();

    async function loadUsers() {
        const response = await fetch(url);

        if (response.status !== 200) {
            return;
        }

        const data = await response.json();
        const users = Object.values(data);

        users.forEach((user, index) => {
            showUsers(user, index + 1);
        });
    }

    function showUsers(user, index) {
        const div = document.createElement("div");
        div.className = "profile";

        const img = document.createElement("img");
        img.src = "./iconProfile2.png";
        img.className = "userIcon";

        const lockLabel = document.createElement("label");
        lockLabel.textContent = "Lock";

        const lockRadio = document.createElement("input");
        lockRadio.type = "radio";
        lockRadio.name = `user${index}Locked`;
        lockRadio.value = "lock";
        lockRadio.checked = true;

        const unlockLabel = document.createElement("label");
        unlockLabel.textContent = "Unlock";

        const unlockRadio = document.createElement("input");
        unlockRadio.type = "radio";
        unlockRadio.name = `user${index}Locked`;
        unlockRadio.value = "unlock";

        const br = document.createElement("br");
        const hr = document.createElement("hr");

        const usernameLabel = document.createElement("label");
        usernameLabel.textContent = "Username";

        const usernameInput = document.createElement("input");
        usernameInput.type = "text";
        usernameInput.name = `user${index}Username`;
        usernameInput.value = user.username;
        usernameInput.disabled = true;
        usernameInput.readOnly = true;

        const hiddenInfo = document.createElement("div");
        hiddenInfo.className = `user${index}Username`;
        hiddenInfo.style.display = "none";

        const hiddenHr = document.createElement("hr");

        const emailLabel = document.createElement("label");
        emailLabel.textContent = "Email:";

        const emailInput = document.createElement("input");
        emailInput.type = "email";
        emailInput.name = `user${index}Email`;
        emailInput.value = user.email;
        emailInput.disabled = true;
        emailInput.readOnly = true;

        const ageLabel = document.createElement("label");
        ageLabel.textContent = "Age:";

        const ageInput = document.createElement("input");
        ageInput.type = "number";
        ageInput.name = `user${index}Age`;
        ageInput.value = user.age;
        ageInput.disabled = true;
        ageInput.readOnly = true;

        const button = document.createElement("button");
        button.textContent = "Show more";

        hiddenInfo.appendChild(hiddenHr);
        hiddenInfo.appendChild(emailLabel);
        hiddenInfo.appendChild(emailInput);
        hiddenInfo.appendChild(ageLabel);
        hiddenInfo.appendChild(ageInput);

        div.appendChild(img);
        div.appendChild(lockLabel);
        div.appendChild(lockRadio);
        div.appendChild(unlockLabel);
        div.appendChild(unlockRadio);
        div.appendChild(br);
        div.appendChild(hr);
        div.appendChild(usernameLabel);
        div.appendChild(usernameInput);
        div.appendChild(hiddenInfo);
        div.appendChild(button);

        main.appendChild(div);

        button.addEventListener("click", () => {
            if (lockRadio.checked) {
                return;
            }

            if (hiddenInfo.style.display === "none") {
                hiddenInfo.style.display = "block";
                button.textContent = "Hide it";
            } else {
                hiddenInfo.style.display = "none";
                button.textContent = "Show more";
            }
        });
    }
}
