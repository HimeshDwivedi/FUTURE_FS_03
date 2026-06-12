const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

function calculateBMI() {

    let weight =
        document.getElementById("weight").value;

    let height =
        document.getElementById("height").value;

    height = height / 100;

    let bmi =
        weight / (height * height);

    document.getElementById(
        "result"
    ).innerHTML =
        "Your BMI is " +
        bmi.toFixed(2);

}

const themeBtn =
    document.querySelector(".theme-btn");

if (themeBtn) {

    themeBtn.addEventListener(

        "click",

        () => {

            document.body.classList.toggle(

                "light-mode"

            );

            localStorage.setItem(

                "theme",

                document.body.className

            );

        });

}

const topBtn =
    document.querySelector(".top-btn");

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    if (loader) {

        loader.style.display = "none";

    }

    document.body.className =

        localStorage.getItem(

            "theme"

        ) || "";

});

const joinBtn =
    document.querySelector(".btn");



closeBtn.addEventListener("click",()=>{

    popup.style.display = "none";

});




if (joinBtn && popup && closeBtn) {

    joinBtn.addEventListener(

        "click",

        (e) => {

            e.preventDefault();

            popup.style.display =

                "flex";

        });

    closeBtn.addEventListener(

        "click",

        () => {

            popup.style.display =

                "none";

        });

}

const text =

    "Transform Your Body, Transform Your Life";

let i = 0;

function typingEffect() {

    const typing =
        document.querySelector(
            ".typing"
        );

    if (
        typing &&
        i < text.length
    ) {

        typing.innerHTML +=

            text.charAt(i);

        i++;

        setTimeout(

            typingEffect,

            80

        );

    }

}

typingEffect();

const questions =
    document.querySelectorAll(".question");

questions.forEach(

    (question) => {

        question.addEventListener(

            "click",

            () => {

                question.nextElementSibling.classList.toggle(

                    "active"

                );

            });

    });

const countDownDate =
    new Date(
        "Dec 31, 2026 23:59:59"
    ).getTime();

setInterval(() => {

    const timer =
        document.getElementById(
            "timer"
        );

    if (!timer) {

        return;

    }

    const now =
        new Date().getTime();

    const distance =
        countDownDate - now;

    const hours =
        Math.floor(

            (
                distance %

                (1000 * 60 * 60 * 24)

            ) /

            (1000 * 60 * 60)

        );

    const minutes =
        Math.floor(

            (
                distance %

                (1000 * 60 * 60)

            ) /

            (1000 * 60)

        );

    const seconds =
        Math.floor(

            (
                distance %

                (1000 * 60)

            ) /

            1000

        );

    timer.innerHTML =

        String(hours).padStart(2, "0")

        + " : "

        + String(minutes).padStart(2, "0")

        + " : "

        + String(seconds).padStart(2, "0");

}, 1000);

const images = [

    "images/gym1.jpg",

    "images/gym2.jpg",

    "images/gym3.jpg",

    "images/gym4.jpg"

];

let index = 0;

setInterval(() => {

    const slideImage =
        document.getElementById(
            "slide-image"
        );

    if (!slideImage) {

        return;

    }

    index++;

    if (

        index ===

        images.length

    ) {

        index = 0;

    }

    slideImage.src =

        images[index];

}, 3000);

const counters =
    document.querySelectorAll(
        ".count"
    );

counters.forEach(counter => {

    let start = 0;

    let end =
        Number(
            counter.innerHTML
        );

    let speed = 30;

    let updateCounter = () => {

        start++;

        counter.innerHTML =

            start;

        if (

            start < end

        ) {

            setTimeout(

                updateCounter,

                speed

            );

        }

    };

    updateCounter();

});

window.addEventListener(

    "scroll",

    () => {

        let totalHeight =

            document.documentElement.scrollHeight -

            document.documentElement.clientHeight;

        let progress =

            (

                window.pageYOffset /

                totalHeight

            )

            * 100;

        const progressBar =

            document.querySelector(

                ".progress-bar"

            );

        if (progressBar) {

            progressBar.style.width =

                progress + "%";

        }

        if (topBtn) {

            if (

                window.scrollY > 300

            ) {

                topBtn.classList.add(

                    "show"

                );

            }

            else {

                topBtn.classList.remove(

                    "show"

                );

            }

        }

    });

const contactForm =

    document.querySelector(

        ".contact-form"

    );

if (contactForm) {

    contactForm.addEventListener(

        "submit",

        (e) => {

            e.preventDefault();

            const toast =

                document.querySelector(

                    ".toast"

                );

            if (toast) {

                toast.style.display =

                    "block";

                setTimeout(() => {

                    toast.style.display =

                        "none";

                }, 3000);

            }

        });

}

const year =

    document.getElementById(

        "year"

    );

if (year) {

    year.innerHTML =

        new Date().getFullYear();

}
const closeBtn =
document.querySelector(".close-btn");

closeBtn.addEventListener("click",()=>{

    popup.style.display = "none";

});