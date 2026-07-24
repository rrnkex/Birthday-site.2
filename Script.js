const openBtn = document.getElementById("openBtn");
const loading = document.querySelector(".loading");
const page = document.getElementById("page");

const typing = document.getElementById("typing");

const audio = document.getElementById("player");
const playBtn = document.getElementById("playBtn");

const bar = document.getElementById("bar");
const current = document.getElementById("current");
const duration = document.getElementById("duration");

const cards = document.querySelectorAll(".glass");
const hearts = document.querySelector(".hearts");

page.style.display = "none";

const message = `ازميرا

اتمنى بشكل مب طبيعي اني اقدر ارجع اكلمك ولا اسمع صوتك ولا اشوفك

مب لاني معجب فيك

بل لاني احبك واعزك مثل اختي الصغيرة

بس الواحد مايتعلم بدون مايتاذى

اتمنى اني ما اذيتك بشدة ولا زعلتك مني

واتمنى انك قطعتيها مع خويتك السامه

وكل عام وانتي بصحة وسلامة ❤️`;

openBtn.onclick = () => {

    loading.classList.add("hide");

    setTimeout(() => {

        loading.remove();

        page.style.display = "flex";

        startTyping();

        revealCards();

        createHearts();

        window.addEventListener("scroll", revealCards);

    },700);

};

function startTyping(){

    let i = 0;

    function type(){

        if(i < message.length){

            typing.innerHTML += message.charAt(i);

            i++;

            setTimeout(type,35);

        }

    }

    type();

}

function revealCards(){

    cards.forEach(card=>{

        if(card.getBoundingClientRect().top < window.innerHeight-100){

            card.classList.add("show");

        }

    });

}

playBtn.onclick = () => {

    if(audio.paused){

        audio.play();

        playBtn.innerHTML = "⏸ Pause";

    }else{

        audio.pause();

        playBtn.innerHTML = "▶ Play";

    }

};

audio.addEventListener("loadedmetadata",()=>{

    duration.innerHTML = format(audio.duration);

});

audio.addEventListener("timeupdate",()=>{

    current.innerHTML = format(audio.currentTime);

    let percent = (audio.currentTime/audio.duration)*100;

    bar.style.width = percent+"%";

});

audio.addEventListener("ended",()=>{

    playBtn.innerHTML="▶ Play";

    bar.style.width="0%";

});

function format(sec){

    let m = Math.floor(sec/60);

    let s = Math.floor(sec%60);

    if(s<10) s="0"+s;

    return `${m}:${s}`;

}

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML=Math.random()>.5?"❤️":"💜";

        heart.style.left=Math.random()*100+"vw";

        heart.style.fontSize=(18+Math.random()*18)+"px";

        heart.style.animationDuration=(6+Math.random()*4)+"s";

        hearts.appendChild(heart);

        setTimeout(()=>heart.remove(),10000);

    },350);

}