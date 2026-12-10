function attachEvents() {
    BASE_URL = "http://localhost:3030/jsonstore/phonebook"
    const personInputRef = document.getElementById("person");
    const phoneInputRef = document.getElementById("phone");
    const ulPhonebookRef = document.getElementById("phonebook");
    document.getElementById("btnLoad").addEventListener('click', onLoad);
    document.getElementById("btnCreate").addEventListener('click', onCreate);

    async function onLoad() {
        const BASE_URL = "http://localhost:3030/jsonstore/phonebook"
        const response = await fetch(BASE_URL);

        if (response.status !== 200) {
            return;
        }
        const data = await response.json();
        const records = Object.values(data);
        ulPhonebookRef.innerHTML = "";
        records.forEach(rec => {
            const li = document.createElement("li");
            li.textContent += `${rec.person}: ${rec.phone}`;
            const button = document.createElement("button");
            button.textContent = "Delete";
            button.addEventListener('click', onDelete);
            button.dataset.id = rec._id;
            li.appendChild(button);
            ulPhonebookRef.appendChild(li);
        });
    }

    async function onCreate() {
        const person = personInputRef.value;
        const phone = phoneInputRef.value;
        personInputRef.value = "";
        phoneInputRef.value = "";

        const options = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ person, phone })
        }

        const response = await fetch(BASE_URL, options);

        if(response.status !== 200) {
            return;
        }

        onLoad();

    }

    async function onDelete(e) {
        const id = e.target.dataset.id;
        const response = await fetch(BASE_URL + "/" + id, { method: "DELETE" });
        onLoad();
    }
}

attachEvents();