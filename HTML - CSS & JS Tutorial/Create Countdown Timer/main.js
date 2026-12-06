// NOTE: 1000 milleseconds = 1 second

let countDownDate = new Date("Sep 25, 2100 00:00:00").getTime();
let counter = setInterval(function () {
    // Get time now in milliseconds:
    let now = new Date().getTime();

    // Find the distance between now and the target time:
    let distance = countDownDate - now;

    // Get time units:
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // If time is up:
    if (distance < 0) {
        clearInterval(counter);
        document.querySelector(".counter").innerHTML = "EXPIRED";
    }

    // Display time units:
    document.querySelector(".days .num").innerHTML = days;
    document.querySelector(".hours .num").innerHTML = hours;
    document.querySelector(".minutes .num").innerHTML = minutes;
    document.querySelector(".seconds .num").innerHTML = seconds;

}, 1000);

// EXPLAINATION:
/*
> days = Math.floor(distance / (1000 * 60 * 60 * 24));
- distance = distance in milliseconds.
- distance / 1000 = distance in seconds.
- distance in seconds / 60 = distance in minutes.
- distance in minutes / 60 = distance in hours.
- distance in hours / 24 = distance in days.

> hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
- distance % (1000 * 60 * 60 * 24) = remaining distance in milliseconds after extracting days.
- remaining distance in milliseconds / 1000 = remaining distance in seconds.
- remaining distance in seconds / 60 = remaining distance in minutes.
- remaining distance in minutes / 60 = remaining distance in hours.

> minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
- distance % (1000 * 60 * 60) = remaining distance in milliseconds after extracting hours.
- remaining distance in milliseconds / 1000 = remaining distance in seconds.
- remaining distance in seconds / 60 = remaining distance in minutes.

> seconds = Math.floor((distance % (1000 * 60)) / 1000);
- distance % (1000 * 60) = remaining distance in milliseconds after extracting minutes.
- remaining distance in milliseconds / 1000 = remaining distance in seconds.
*/

// ---------------------------------------------------------------
// Another solution:
// Target time:
/* let countDownDate = new Date("Jul 18, 2024 00:00:00").getTime();

let counter = setInterval(() => {
    // Get time now in milliseconds:
    let now = new Date().getTime();

    // Find the distance between now and the count down date:
    let distance = countDownDate - now;

    // Get time units:
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let remainingAfterDays = distance - (days * 24 * 60 * 60 * 1000);
    let hours = Math.floor(remainingAfterDays / (1000 * 60 * 60));
    let remainingAfterHours = remainingAfterDays - (hours * 60 * 60 * 1000);
    let minutes = Math.floor(remainingAfterHours / (1000 * 60));
    let remainingAfterMinutes = remainingAfterHours - (minutes * 60 * 1000);
    let seconds = Math.floor(remainingAfterMinutes / 1000);

    // Display time units:
    document.querySelector(".days .num").innerHTML = days;
    document.querySelector(".hours .num").innerHTML = hours;
    document.querySelector(".minutes .num").innerHTML = minutes;
    document.querySelector(".seconds .num").innerHTML = seconds;
}, 1000); */