const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const title = document.getElementById('title');
const message = document.getElementById('message');
const emoji = document.getElementById('emoji');

const noMessages = [
    "متأكد؟ فكر مرة ثانية 🥺",
    "طيب عشان خاطري؟ 🙏",
    "أوعدك ما أكررها أبداً!",
    "قلبي الصغير لا يتحمل 💔",
    "خلاص اضغط نعم وريحني 😅"
];

let noCount = 0;
let yesScale = 1;

function moveNoButton() {
    noBtn.textContent = noMessages[noCount % noMessages.length];
    noCount++;

    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${Math.max(20, x)}px`;
    noBtn.style.top = `${Math.max(20, y)}px`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

yesBtn.addEventListener('click', () => {
    emoji.textContent = "🥰";
    title.textContent = "شكراً من القلب!";
    message.textContent = "أوعدك أن أكون دائماً عند حسن ظنك وألا يتكرر ما يزعجك أبداً. شكراً لأنك سامحتني!";
    document.querySelector('.buttons').style.display = 'none';
    
    setInterval(createHeart, 200);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = ['❤️', '💖', '✨', '🌸'][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}
