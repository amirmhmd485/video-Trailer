// code
const watchButton = document.getElementsByTagName("button")[0];
const card = document.getElementsByClassName("card")[0];
const video = document.getElementsByClassName("video-trailer")[0];
const exit = document.getElementsByClassName("exit")[0];

function display(){
    card.style.display = "none";
    video.style.display = "block";
    exit.style.display = "flex";
}
function Exit(){
    video.style.display = "none";
    exit.style.display = "none";
    card.style.display = "flex";
}
watchButton.addEventListener("click" , display);
exit.addEventListener("click" , Exit);
