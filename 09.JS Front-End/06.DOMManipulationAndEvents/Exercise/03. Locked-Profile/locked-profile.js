document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach((profile) => {
        const lockRadio = profile.querySelector('input[type="radio"]');
        const hiddenFields = profile.querySelector('.hidden-fields');
        const button = profile.querySelector('button');

        button.addEventListener('click', onButtonClick);

        function onButtonClick() {
            if (lockRadio.checked) {
                return;
            }

            const fieldsAreHidden = hiddenFields.classList.contains('active');

            if (fieldsAreHidden) {
                hiddenFields.classList.remove('active');
                button.textContent = 'Hide it';
            } else {
                hiddenFields.classList.add('active');
                button.textContent = 'Show more';
            }
        }
    });
}