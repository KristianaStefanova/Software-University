function solution() {
    const url = {
        list: "http://localhost:3030/jsonstore/advanced/articles/list",
        details: "http://localhost:3030/jsonstore/advanced/articles/details/"
    }
    const main = document.getElementById("main");

    loadArticles();

    async function loadArticles() {
        const response = await fetch(url.list);

        if (response.status !== 200) {
            return;
        }

        const data = await response.json();
        console.log(data);

        data.forEach(article => {
            console.log(article);
            showArticles(article);
        })
    }

    async function showArticles(article) {
        const divAccordion = document.createElement("div");
        divAccordion.className = "accordion";

        const divHead = document.createElement("div");
        divHead.className = "head";

        const span = document.createElement("span");
        span.textContent = article.title;

        const button = document.createElement("button");
        button.className = "button";
        button.id = article._id;
        button.textContent = "More";

        divHead.appendChild(span);
        divHead.appendChild(button);

        const divExtra = document.createElement("div");
        divExtra.className = "extra";
        divExtra.style.display = "none";

        divAccordion.appendChild(divHead);
        divAccordion.appendChild(divExtra);

        main.appendChild(divAccordion);

        button.addEventListener('click', handleMoreInfo);

        async function handleMoreInfo() {
            if (button.textContent === "More") {
                const response = await fetch(url.details + article._id);

                if (response.status !== 200) {
                    return;
                }

                const data = await response.json();

                const p = document.createElement("p");
                p.textContent = data.content;

                divExtra.appendChild(p);
                divExtra.style.display = "block";
                button.textContent = "Less";
            } else {
                divExtra.style.display = "none";
                button.textContent = "More";
            }
        }
    }
}

solution();