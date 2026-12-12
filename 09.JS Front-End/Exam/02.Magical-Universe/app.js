
window.addEventListener("load", solve);

function solve() {
    const nameInputRef = document.getElementById('name');
    const locationInputRef = document.getElementById('location');
    const genderInputRef = document.getElementById('gender');

    const createBtnRef = document.getElementById('create-btn');

    const preparingListRef = document.getElementById('preparing-list');
    const characterListRef = document.getElementById('character-list');

    createBtnRef.addEventListener('click', onCreate);

    function onCreate() {
        if (!validateForm()) {
            return;
        }

        const li = createCharacterElement();

        const article = li.querySelector('article');
        const h4 = article.querySelector('h4');
        const paragraphs = article.querySelectorAll('p');

        const editBtn = createEditButton();
        const doneBtn = createDoneButton();

        editBtn.addEventListener('click', function () {
            onEdit(li, h4, paragraphs);
        });

        doneBtn.addEventListener('click', function () {
            onSave(li, editBtn, doneBtn);
        });

        li.appendChild(editBtn);
        li.appendChild(doneBtn);

        preparingListRef.appendChild(li);

        disableCreateButton();
        clearInputs();
    }

    function validateForm() {
        const name = nameInputRef.value.trim();
        const location = locationInputRef.value;
        const gender = genderInputRef.value.trim();

        if (name === '' || location === '' || gender === '') {
            return false;
        }

        return true;
    }

    function createCharacterElement() {
        const li = document.createElement('li');
        li.className = 'creating';

        const article = document.createElement('article');

        const h4 = document.createElement('h4');
        h4.textContent = nameInputRef.value.trim();

        const pLocation = document.createElement('p');
        pLocation.textContent = locationInputRef.value;

        const pGender = document.createElement('p');
        pGender.textContent = genderInputRef.value.trim();

        article.appendChild(h4);
        article.appendChild(pLocation);
        article.appendChild(pGender);

        li.appendChild(article);

        return li;
    }

    function createEditButton() {
        const editBtn = document.createElement('button');
        editBtn.className = 'action-btn edit';
        editBtn.textContent = 'Edit';

        return editBtn;
    }

    function createDoneButton() {
        const doneBtn = document.createElement('button');
        doneBtn.className = 'action-btn done';
        doneBtn.textContent = 'Done';

        return doneBtn;
    }

    function onEdit(li, h4, paragraphs) {
        nameInputRef.value = h4.textContent;
        locationInputRef.value = paragraphs[0].textContent;
        genderInputRef.value = paragraphs[1].textContent;

        preparingListRef.removeChild(li);

        enableCreateButton();
    }

    function onSave(li, editBtn, doneBtn) {
        preparingListRef.removeChild(li);

        li.removeChild(editBtn);
        li.removeChild(doneBtn);

        characterListRef.appendChild(li);

        enableCreateButton();
    }

    function clearInputs() {
        nameInputRef.value = '';
        locationInputRef.value = '';
        genderInputRef.value = '';
    }

    function disableCreateButton() {
        createBtnRef.disabled = true;
    }

    function enableCreateButton() {
        createBtnRef.disabled = false;
    }
}
