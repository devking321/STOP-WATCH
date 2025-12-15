let stop = document.getElementById("stop");
let start = document.getElementById("start");
let reset = document.getElementById("reset");

let mm = document.querySelector("#mm");
let ss = document.querySelector("#ss");
let ms = document.querySelector("#ms");

let mins = 0;
let secs = 0;
let msec = 0;
let int;


start.addEventListener("click", () => {
    start.disabled = true;

    int = setInterval(run, 10)
})

stop.addEventListener("click", () => {
    start.disabled = false;
    clearInterval(int)
})



function run() {

    msec++;

    if (msec == 100) {
        msec = 0;
        secs++;
        if (secs == 60) {
            secs = 0;
            mins++;
        }
    }
    mm.innerText = mins;
    ss.innerText = secs;
    ms.innerText = msec;
}
reset.addEventListener("click", () => {
    start.disabled = false;
    clearInterval(int);
    mins = 0;
    secs = 0;
    msec = 0;

    mm.innerText = mins;
    ss.innerText = secs;
    ms.innerText = msec;

})