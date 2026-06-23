// ================= ELEMENT =================

const fill = document.getElementById("fill");
const percent = document.getElementById("percent");
const startBtn = document.getElementById("startBtn");

const startStoryBtn = document.getElementById("startStoryBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const btnKenal = document.getElementById("btnKenal");
const btnSuka = document.getElementById("btnSuka");
const btnMoment = document.getElementById("btnMoment");
const btnSong = document.getElementById("btnSong");
const btnLetter = document.getElementById("btnLetter");

const backKenal = document.getElementById("backKenal");
const backSuka = document.getElementById("backSuka");
const backMoment = document.getElementById("backMoment");
const backSong = document.getElementById("backSong");

const finishBtn = document.getElementById("finishBtn");

const bgMusic = document.getElementById("bgMusic");

// ================= PAGE =================

const pages = {

loading:document.getElementById("loadingPage"),

gift:document.getElementById("giftPage"),

welcome:document.getElementById("welcomePage"),

question:document.getElementById("questionPage"),

menu:document.getElementById("menuPage"),

kenal:document.getElementById("kenalPage"),

suka:document.getElementById("sukaPage"),

moment:document.getElementById("momentPage"),

song:document.getElementById("songPage"),

letter:document.getElementById("letterPage"),

ending:document.getElementById("endingPage")

};

// ================= SHOW PAGE =================

function showPage(page){

Object.values(pages).forEach(p=>{

p.classList.remove("active");

});

page.classList.add("active");

}

// ================= LOADING =================

let progress=0;

const loading=setInterval(()=>{

progress++;

fill.style.width=progress+"%";

percent.innerHTML=progress+"%";

if(progress>=100){

clearInterval(loading);

startBtn.disabled=false;

startBtn.innerHTML="masuk 💗";

}

},20);

// ================= START =================

startBtn.addEventListener("click",()=>{

showPage(pages.gift);

});


// ================= GIFT PAGE =================

const giftBox = document.getElementById("giftBox");

if (giftBox) {

    giftBox.addEventListener("click", () => {

        // animasi buka kado
        giftBox.classList.add("open");

        // bom bunga
        spawnFlowerBomb();

        // pindah ke welcome setelah animasi selesai
        setTimeout(() => {
            showPage(pages.welcome);
        }, 1800);

    });

}

function spawnFlowerBomb() {

    const flowers = ["🌸","🌺","🌷","💐","🌹","✨","💗","🌼"];
    const count = 40;

    for (let i = 0; i < count; i++) {

        setTimeout(() => {

            const el = document.createElement("div");
            el.className = "flower-particle";
            el.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

            // posisi mulai dari tengah
            el.style.left = "50%";
            el.style.top  = "50%";

            const angle  = Math.random() * 360;
            const dist   = 120 + Math.random() * 220;
            const dx     = Math.cos(angle * Math.PI / 180) * dist;
            const dy     = Math.sin(angle * Math.PI / 180) * dist;
            const size   = 16 + Math.random() * 18;
            const dur    = 0.8 + Math.random() * 0.7;

            el.style.fontSize = size + "px";
            el.style.setProperty("--dx", dx + "px");
            el.style.setProperty("--dy", dy + "px");
            el.style.animationDuration = dur + "s";

            document.body.appendChild(el);
            setTimeout(() => el.remove(), dur * 1000 + 200);

        }, i * 30);

    }

}

// ================= WELCOME =================

startStoryBtn.addEventListener("click",()=>{

showPage(pages.question);

});

// ================= YES =================

yesBtn.addEventListener("click",()=>{

showPage(pages.menu);

// sembunyiin tombol tidak yang melayang
noBtn.style.display = "none";

});

// ================= NO =================
// ================= NO =================

let scale = 1;
let noBtnMoved = false;

noBtn.addEventListener("click", () => {

    // 1. Tambahkan animasi getar/shake
    noBtn.classList.add("shake-animation");
    
    // Hapus kelas animasi setelah selesai biar bisa dipicu lagi di klik berikutnya
    setTimeout(() => {
        noBtn.classList.remove("shake-animation");
    }, 400);

    // 2. Perbesar tombol "Iya"
    scale += 0.25;
    yesBtn.style.transform = `scale(${scale})`;

    // Pindah ke body sekali agar tidak ikut hilang saat page berganti
    if (!noBtnMoved) {
        document.body.appendChild(noBtn);
        noBtnMoved = true;
    }

    noBtn.style.position = "fixed";
    noBtn.style.margin   = "0";
    noBtn.style.zIndex   = "9999";

    const bw = noBtn.offsetWidth  || 120;
    const bh = noBtn.offsetHeight || 40;

    const minX = 10;
    const maxX = window.innerWidth  - bw  - 10;
    const minY = 10;
    const maxY = window.innerHeight - bh  - 10;

    noBtn.style.left = (minX + Math.random() * (maxX - minX)) + "px";
    noBtn.style.top  = (minY + Math.random() * (maxY - minY)) + "px";

});

// ================= MENU =================

let kenalDone = false;
let sukaDone = false;
let momentDone = false;
let songDone = false;

function checkUnlock() {

    if (kenalDone && sukaDone && momentDone && songDone) {

        btnLetter.disabled = false;
        btnLetter.innerHTML = "💌 buka surat";

    }

}

// ================= AWAL KENAL =================

btnKenal.addEventListener("click", () => {

    kenalDone = true;

    btnKenal.innerHTML = "📖 awal kenal ✅";

    showPage(pages.kenal);

    checkUnlock();

});

// ================= KENAPA SUKA =================

btnSuka.addEventListener("click", () => {

    sukaDone = true;

    btnSuka.innerHTML = "🌷 kenapa bisa suka ✅";

    showPage(pages.suka);

    checkUnlock();

});

// ================= MOMEN =================

btnMoment.addEventListener("click", () => {

    momentDone = true;

    btnMoment.innerHTML = "🕰 momen yang paling diingat ✅";

    showPage(pages.moment);

    checkUnlock();

});

// ================= SONG =================

btnSong.addEventListener("click", () => {

    songDone = true;

    btnSong.innerHTML = "🎵 song that reminds me of you ✅";

    showPage(pages.song);

    checkUnlock();

});

// ================= BACK =================

backKenal.addEventListener("click", () => {

    showPage(pages.menu);

});

backSuka.addEventListener("click", () => {

    showPage(pages.menu);

});

backMoment.addEventListener("click", () => {

    showPage(pages.menu);

});

backSong.addEventListener("click", () => {

    showPage(pages.menu);

});

// ================= BUKA SURAT =================

btnLetter.addEventListener("click", () => {

    showPage(pages.letter);

    bgMusic.volume = 0;

    bgMusic.currentTime = 0;

    bgMusic.play().catch(() => {});

    // fade in musik perlahan
    let vol = 0;
    const fadeIn = setInterval(() => {
        vol += 0.02;
        if (vol >= 0.4) { vol = 0.4; clearInterval(fadeIn); }
        bgMusic.volume = vol;
    }, 80);

    startTyping();

});


// ================= SURAT =================

const letter = `buat kak neiza,

hai kak, dapa sebenernya pengen ngasih surat ini dari lama, tapi baru sekarang dapa berani kasihh ke kakak, mungkin ini jadi satu satunya kesempatan buat jujur sama peerasaan dapa kakk

dapa udah lama suka sama kakak, bagi dapa lamaa bngtt, dan juga dapa cuma bisa ngeliat kakak dari jauh, seneng kalau bisa ngobrol sama kakak (waalaupun bentar WKKWWKWWK), seneng kalau ketemu sama kakak, dan hal hal kecil itu udah cukup bgt untuk bikin hari dapa jadi lebih baikk

dapa sadar kok kakk kalau perasaan itu ga bisa dipaksa, dan juga sadar kalo kita satu organisasi, makanya dapa ga pernah nuntut apa apa dari kakak, dapa cuma nikmatin rasa itu sendiri walaupun dapaa kadang capek karena cuma bisa berharap karna tau ujungnya gimana(ga mungkin bersatu?!?!)

sampai akhirnya dapa tau kalau kakak tau kalo kakak adalah "szaf" disitu dapa sadar kalo dapa harus jaga jarak sama kakak, dan juga dapa dapet informasi dari orang yang nyampaiin ke temen dapa kalo kakak lagi deket sama orang lain.

jujur waktu denger itu rasanya sakit si kak, bukan karena kakak salah atau apa, tapi karena disitu dapa sadar kalau udah waktunya berhenti berharap.

makanya dapa mutusin buat uncrush kakak (walaupunsusah bgt) tapi akan dapa usahain kak, bukan karena rasa sukanya tiba tiba hilang, tapi karena dapa pengen menghargai keputusan kakak dan ga mau jadi orang yang ganggu hubungan atau kebahagiaan kakak.

terima kasih ya kak, tanpa kakak sadari kakak pernah jadi salah satu alasan dapa semangat jalanin hari dapa.

walaupun mungkin buat kakak dapa cuma orang biasa atau hanya adik kelas yang freak mungkin?, tapi buat dapa kakak pernah jadi seseorang yang sangat spesial dan berharga.

semoga hubungan yang lagi kakak jalanin berjalan dengan baik, semoga kakak selalu bahagia, sehat, dan dipertemukan sama orang yang benar benar bisa bikin kakak bahagiaa setiap hari

surat ini ga dibuat buat minta dibales atau berharap kakak berubah pikiran atau mengharapkan balasan, dapa cuma pengen jujur ajaa sama perasaan dapa

terimakasih karena pernah hadir di hidup dapa, walaupun cuma sebagai seseorang yang dikagumi dari jauh.

sekarang waktunya dapa belajar buat berhenti berharap dan ngelanjutin hidup dapa

ihyk kak, u are the person who makes me to be a better person

i love u kak

-dapa (faded letters)`;

const typingText = document.getElementById("typingText");

let typingIndex = 0;

function startTyping() {

    typingText.innerHTML = "";

    finishBtn.style.display = "none";

    typingIndex = 0;

    const card = document.querySelector(".letterCard");

    const timer = setInterval(() => {

        typingText.innerHTML += letter.charAt(typingIndex);

        typingIndex++;

        card.scrollTop = card.scrollHeight;

        if (typingIndex >= letter.length) {

            clearInterval(timer);

            finishBtn.style.display = "inline-block";

        }

    }, 20);

}

// ================= FINISH =================

finishBtn.addEventListener("click", () => {

    showPage(pages.ending);

});

// ================= FADE NAME =================

const fadeName = document.getElementById("fadeName");

if (fadeName) {

    let opacity = 1;

    setInterval(() => {

        opacity -= 0.01;

        if (opacity <= 0) {

            opacity = 1;

        }

        fadeName.style.opacity = opacity;

    }, 50);

}

// ================= HEART EFFECT =================

const heartContainer = document.getElementById("heartContainer");

function createHeart(){

    if(!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💗";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (18 + Math.random()*20) + "px";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

// ================= ENDING EFFECT =================

finishBtn.addEventListener("click",()=>{

    showPage(pages.ending);

    setInterval(createHeart,500);

});

// ================= HOVER MENU =================

[
btnKenal,
btnSuka,
btnMoment,
btnSong,
btnLetter
].forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

// ================= PESAN CONSOLE =================


console.log("untuk kak neiza 🌸");
console.log("semoga hari kakak selalu bahagia.");
console.log("- dapa -");
// ================= HOVER MENU =================

[
btnKenal,
btnSuka,
btnMoment,
btnSong,
btnLetter
].forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="scale(1)";

    });

});

// ================= PESAN CONSOLE =================


console.log("untuk kak neiza 🌸");
console.log("semoga hari kakak selalu bahagia.");
console.log("- dapa -");


// ▼▼▼ TEMPEL KODINGAN BARU NYA DI SINI (PALING BAWAH) ▼▼▼

// ================= FLOATING ELEMENTS GENERATOR (SAKURA, TULIP, STAR) =================

const container = document.querySelector(".sakura-container") || document.body;

function createFloatingElement() {
    const elements = [
        { text: "🌸", className: "sakura", speedMin: 5, speedMax: 10 },
        { text: "🌷", className: "tulip", speedMin: 6, speedMax: 11 },
        { text: "⭐", className: "falling-star", speedMin: 3, speedMax: 6 } // Bintang bergerak lebih cepat
    ];

    const chosen = elements[Math.floor(Math.random() * elements.length)];
    
    const el = document.createElement("div");
    el.className = chosen.className;
    el.innerText = chosen.text;

    el.style.left = Math.random() * 100 + "vw";
    
    const size = (12 + Math.random() * 14) + "px";
    el.style.fontSize = size;

    const duration = (chosen.speedMin + Math.random() * (chosen.speedMax - chosen.speedMin));
    el.style.animationDuration = duration + "s";

    el.style.animationDelay = Math.random() * 3 + "s";

    container.appendChild(el);

    setTimeout(() => {
        el.remove();
    }, (duration + 3) * 1000);
}

// Jalankan efek sakura, tulip, & bintang secara berkala
setInterval(createFloatingElement, 400);