document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const timeUnits = {
        "days": (value, type) => {
            return type === "to" ? value * 24 * 60 * 60 : value / 24 / 60 / 60; 
        },
        "hours": (value, type) => {
            return type === "to" ? value * 60 * 60 : value / 60 / 60; 
        },
        "minutes": (value, type) => {
            return type === "to" ? value * 60 : value / 60; 
        },
        "seconds": value => value
    }
    
    const formRef = document.querySelectorAll("form");
    Array.from(formRef).forEach(form => form.addEventListener("submit", onSubmit))
    
    function onSubmit(e) {
        e.preventDefault();
        const unit = e.target.id;
        const inputRef = e.target.querySelector("input[type='number']");
        const value = Number(inputRef.value);
        const resInSeconds = timeUnits[unit](value, "to");
        propagateValue(resInSeconds);
    }

    function propagateValue(valueInSeconds) {
        const [days, hours, minutes, seconds] = document.querySelectorAll("input[type='number']");
        days.value = timeUnits.days(valueInSeconds);
        hours.value = timeUnits.hours(valueInSeconds);
        minutes.value = timeUnits.minutes(valueInSeconds);
        seconds.value = valueInSeconds;
    }
}