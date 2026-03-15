/* MOBILE MENU */

function toggleMenu(){

let nav = document.getElementById("nav");

if(nav.style.display === "flex"){
nav.style.display = "none";
}else{
nav.style.display = "flex";
}

}


/* SCROLL TO PLAYLIST */

function goToPlaylists(){

document
.getElementById("playlists")
.scrollIntoView({behavior:"smooth"});

}


/* -------------------------------- */
/* ADD YOUR VIDEOS / PLAYLISTS HERE */
/* -------------------------------- */

const videos = [

{type:"video", id:"rsskLmTZLjU"},

{type:"video", id:"Ned-6iGhlBw"},

{type:"video", id:"KzBPjjxd8xg"},

{type:"video", id:"sTwmZksK8Ww"},

{type:"video", id:"5adSAgdnM0U"}

//5adSAgdnM0U == weekend playlist.

];


/* -------------------------------- */
/* CREATE THUMBNAIL CARDS */
/* -------------------------------- */

function createCard(data){

let container = document.getElementById("videoContainer");

let card = document.createElement("div");
card.className = "video-card";

let link = document.createElement("a");
link.target = "_blank";

/* open correct page */

if(data.type === "video"){
link.href = "https://www.youtube.com/watch?v=" + data.id;
}

if(data.type === "playlist"){
link.href = "https://www.youtube.com/playlist?list=" + data.id;
}


/* thumbnail */

let thumbnail = document.createElement("img");

thumbnail.src =
"https://img.youtube.com/vi/" + data.id + "/hqdefault.jpg";

link.appendChild(thumbnail);
card.appendChild(link);

container.appendChild(card);

}


/* -------------------------------- */
/* LOAD VIDEOS WHEN PAGE OPENS */
/* -------------------------------- */

window.onload = function(){

videos.forEach(function(video){

createCard(video);

});

};