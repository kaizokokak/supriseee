// 1. Logic para sa Birthday Check
function checkBirthday() {
    const inputDate = document.getElementById('birthday-input').value;
    const errorMsg = document.getElementById('error-msg');
    const targetBirthday = "2009-02-09"; 

    if (inputDate === targetBirthday) {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('greetings-section').classList.remove('hidden');
        launchConfetti();
    } else {
        errorMsg.innerText = "Oops! Wrong date. Try again! 🌸";
        errorMsg.style.color = "#d63384";
    }
}

// 2. Confetti Blast
function launchConfetti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff85a1', '#ffffff', '#ffb3c1']
    });
}

// 3. Heart Rain System
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '💗'; // Pwede mong palitan ng '🌸' or '✨'
    
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s"; // 2-5 seconds bagsak
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.getElementById('heart-container').appendChild(heart);

    // Alisin ang heart pagkatapos ng animation para hindi bumagal ang PC
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Gawa ng heart every 300ms
setInterval(createHeart, 300);