const esmebut = document.getElementById("esmebut");

esmebut.onclick = function () {
    const age = Number(window.prompt("Please enter your age for verification."));

    console.log(age, typeof age);

    if (age >= 18) {
        window.alert("You are old enough to enter Esmiringle Mode.");

        const enter = window.prompt("Please type Enter to enter Esmiringle Mode.");

        if (enter === "Enter") {
            window.location.href = "EM.html";
        }
    } else {
        window.alert("You are not old enough to enter this mode.");
    }
};

const followBtn = document.getElementById(`followBtn`);

followBtn.onclick = function () {
    const letter = window.alert(`Followed`)
};

const skipBtn = document.getElementById(`skipBtn`);

skipBtn.onclick = function() {
    const letter = window.alert(`Skipped`)
}