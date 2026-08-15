const loveButton = document.getElementById("loveButton");
const secretMessage = document.getElementById("secretMessage");
const story = document.getElementById("story");

loveButton.addEventListener("click", function () {

    const isOpen = !secretMessage.classList.contains("hidden");

    if (isOpen) {

        // Close it
        secretMessage.classList.add("hidden");

        loveButton.textContent = "Enter Gotham 💗";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    } else {

        // Open it
        secretMessage.classList.remove("hidden");

        loveButton.textContent = "Close Gotham ♡";

        setTimeout(function () {

            window.scrollTo({
                top: story.offsetTop,
                behavior: "smooth"
            });

        }, 700);

    }

});


// =========================
// LOVE CARDS
// =========================

const loveCards = document.querySelectorAll(".love-card");

loveCards.forEach(function(card) {

    card.addEventListener("click", function() {

        card.classList.toggle("flipped");

    });

});


// =========================
// OPEN WHEN MESSAGES
// =========================

const envelopes = document.querySelectorAll(".envelope");

const messagePopup = document.getElementById("messagePopup");
const messageTitle = document.getElementById("messageTitle");
const messageText = document.getElementById("messageText");
const closeMessage = document.getElementById("closeMessage");


const messages = {

    miss: {
        title: "If you miss me... ☹️",
        text: "I'm probably missing you too. Remember that no matter how far away we are, you're still my favourite person to look at, talk to, annoy, and love. Come here. 🫂💗"
    },

    sad: {
        title: "If you're having a bad day... 🌷",
        text: "Take your time. It's not going anywhere. You don't have to have everything figured out right now. I'm here, and I love you. Please remember that you're not alone."
    },

    reassurance: {
        title: "If you need reassurance... 🫂",
        text: "I love you. I chose you. And I hope you never forget how much you mean to me. You never have to wonder whether I care about you."
    },

    love: {
        title: "If you wonder how much I love you... 💗",
        text: "More than I know how to put into words. You make forever feel like a shorter time. I could sit across from you doing absolutely nothing and still feel like I have everything I need."
    }

};


envelopes.forEach(function(envelope) {

    envelope.addEventListener("click", function() {

        const messageType = envelope.getAttribute("data-message");

        const selectedMessage = messages[messageType];

        if (!selectedMessage) {
            console.log("No message found for:", messageType);
            return;
        }

        messageTitle.textContent = selectedMessage.title;

        messageText.textContent = selectedMessage.text;

        messagePopup.classList.remove("hidden");

    });

});


// =========================
// CLOSE POPUP
// =========================

closeMessage.addEventListener("click", function() {

    messagePopup.classList.add("hidden");

});


messagePopup.addEventListener("click", function(event) {

    if (event.target === messagePopup) {

        messagePopup.classList.add("hidden");

    }

});

// =========================
// BIRTHDAY CAKE
// =========================

const birthdayCake = document.getElementById("birthdayCake");
const birthdayWish = document.getElementById("birthdayWish");

birthdayCake.addEventListener("click", function() {

    birthdayWish.classList.toggle("hidden");

});

// =========================
// FINAL GIFT
// =========================

const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftBox.addEventListener("click", function() {

    const isOpen = giftBox.classList.contains("open");

    if (isOpen) {

        giftBox.classList.remove("open");
        giftMessage.classList.add("hidden");

    } else {

        giftBox.classList.add("open");

        setTimeout(function() {

            giftMessage.classList.remove("hidden");

            giftMessage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }, 500);

    }

});

// =========================
// BIRTHDAY LETTER
// =========================

const letterButton = document.getElementById("letterButton");
const birthdayLetter = document.getElementById("birthdayLetter");

letterButton.addEventListener("click", function() {

    const isOpen = !birthdayLetter.classList.contains("hidden");

    if (isOpen) {

        birthdayLetter.classList.add("hidden");

        letterButton.textContent = "There's something else... 💌";

    } else {

        birthdayLetter.classList.remove("hidden");

        letterButton.textContent = "Close letter ♡";

        birthdayLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

});