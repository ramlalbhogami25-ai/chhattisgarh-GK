let questions = [
    {
        q: "(1) छत्तीसगढ़ राज्य का गठन कब हुआ?",
        options: ["(A) 15 अगस्त 1947", "(B) 26 जनवरी 1950", "(C) 1 नवम्बर 2000", "(D) 2 अक्टूबर 1999"],
        answer: 2
    },
    {
        q: "(2) छत्तीसगढ़ की राजधानी क्या है?",
        options: ["(A) बिलासपुर", "(B) दुर्ग", "(C) रायपुर", "(D) अंबिकापुर"],
        answer: 2
    },
    {
        q: "(3) छत्तीसगढ़ किस राज्य से अलग होकर बना?",
        options: ["(A) उत्तर प्रदेश", "(B) बिहार", "(C) मध्य प्रदेश", "(D) झारखंड"],
        answer: 2
    },
    {
        q: "(4) छत्तीसगढ़ का उच्च न्यायालय कहाँ स्थित है?",
        options: ["(A) रायपुर", "(B) दुर्ग", "(C) बिलासपुर", "(D) कोरबा"],
        answer: 2
    },
    {
        q: "(5) छत्तीसगढ़ का राज्य पशु कौन है?",
        options: ["(A) बाघ", "(B) जंगली भैंसा", "(C) हिरण", "(D) हाथी"],
        answer: 1
    },
    {
        q: "(6) छत्तीसगढ़ का राज्य पक्षी कौन है?",
        options: ["(A) मोर", "(B) मैना", "(C) तोता", "(D) सारस"],
        answer: 1
    },
    {
        q: "(7) छत्तीसगढ़ का राज्य वृक्ष कौन है?",
        options: ["(A) पीपल", "(B) साल", "(C) नीम", "(D) आम"],
        answer: 1
    },
    {
        q: "(8) छत्तीसगढ़ का राज्य फूल कौन है?",
        options: ["(A) कमल", "(B) गुलाब", "(C) पलाश", "(D) चमेली"],
        answer: 2
    },
    {
        q: "(9) छत्तीसगढ़ में सबसे अधिक पाया जाने वाला खनिज कौन-सा है?",
        options: ["(A) सोना", "(B) चाँदी", "(C) लोहा", "(D) ताँबा"],
        answer: 2
    },
    {
        q: "(10) भिलाई इस्पात संयंत्र कहाँ स्थित है?",
        options: ["(A) रायपुर", "(B) दुर्ग", "(C) कोरबा", "(D) बिलासपुर"],
        answer: 1
    },
    {
        q: "(11) चित्रकोट जलप्रपात किस जिले में है?",
        options: ["(A) रायगढ़", "(B) बस्तर", "(C) कोरिया", "(D) जांजगीर"],
        answer: 1
    },
    {
        q: "(12) तीरथगढ़ जलप्रपात किस जिले में स्थित है?",
        options: ["(A) बस्तर", "(B) कोरबा", "(C) सरगुजा", "(D) धमतरी"],
        answer: 0
    },
    {
        q: "(13) छत्तीसगढ़ में कितने जिले हैं?",
        options: ["(A) 27", "(B) 28", "(C) 33", "(D) 36"],
        answer: 2
    },
    {
        q: "(14) छत्तीसगढ़ की प्रमुख जनजाति कौन-सी है?",
        options: ["(A) भील", "(B) गोंड", "(C) संथाल", "(D) उरांव"],
        answer: 1
    },
    {
        q: "(15) छत्तीसगढ़ की प्रमुख नदी कौन-सी है?",
        options: ["(A) गंगा", "(B) यमुना", "(C) महानदी", "(D) नर्मदा"],
        answer: 2
    },
    {
        q: "(16) हसदेव बाँध किस नदी पर बना है?",
        options: ["(A) शिवनाथ", "(B) इंद्रावती", "(C) हसदेव", "(D) महानदी"],
        answer: 2
    },
    {
        q: "(17) सिरपुर किसलिए प्रसिद्ध है?",
        options: ["(A) लौह उद्योग", "(B) प्राचीन मंदिर", "(C) कोयला खदान", "(D) इस्पात उद्योग"],
        answer: 1
    },
    {
        q: "(18) राजिम कुंभ मेला किस नदी के संगम पर लगता है?",
        options: ["(A) महानदी, पैरी और सोंढूर", "(B) गंगा और यमुना", "(C) इंद्रावती और गोदावरी", "(D) नर्मदा और ताप्ती"],
        answer: 0
    },
    {
        q: "(19) छत्तीसगढ़ का लोकनृत्य कौन-सा है?",
        options: ["(A) भांगड़ा", "(B) गरबा", "(C) पंथी", "(D) कथक"],
        answer: 2
    },
    {
        q: "(20) छत्तीसगढ़ का प्रमुख लोकगीत कौन-सा है?",
        options: ["(A) आल्हा", "(B) ददरिया", "(C) भजन", "(D) कव्वाली"],
        answer: 1
    },
    {
        q: "(21) कोरबा किस लिए प्रसिद्ध है?",
        options: ["(A) चाय बागान", "(B) कोयला उत्पादन", "(C) सेब उत्पादन", "(D) कपास"],
        answer: 1
    },
    {
        q: "(22) बस्तर दशहरा कितने दिनों तक मनाया जाता है?",
        options: ["(A) 5 दिन", "(B) 10 दिन", "(C) 25 दिन", "(D) 75 दिन"],
        answer: 3
    },
    {
        q: "(23) छत्तीसगढ़ का प्रमुख राष्ट्रीय उद्यान कौन-सा है?",
        options: ["(A) कान्हा", "(B) इंद्रावती", "(C) जिम कॉर्बेट", "(D) रणथंभौर"],
        answer: 1
    },
    {
        q: "(24) गुरु घासीदास राष्ट्रीय उद्यान किस जिले में है?",
        options: ["(A) कोरिया", "(B) बस्तर", "(C) रायगढ़", "(D) धमतरी"],
        answer: 0
    },
    {
        q: "(25) छत्तीसगढ़ की राजभाषा क्या है?",
        options: ["(A) हिंदी", "(B) छत्तीसगढ़ी", "(C) संस्कृत", "(D) उर्दू"],
        answer: 0
    },
    {
        q: "(26) छत्तीसगढ़ का सबसे बड़ा शहर कौन-सा है?",
        options: ["(A) बिलासपुर", "(B) दुर्ग", "(C) रायपुर", "(D) अंबिकापुर"],
        answer: 2
    },
    {
        q: "(27) 'धान का कटोरा' किसे कहा जाता है?",
        options: ["(A) पंजाब", "(B) हरियाणा", "(C) छत्तीसगढ़", "(D) बिहार"],
        answer: 2
    },
    {
        q: "(28) डोंगरगढ़ किस मंदिर के लिए प्रसिद्ध है?",
        options: ["(A) महाकाल", "(B) माँ बम्लेश्वरी", "(C) काली मंदिर", "(D) वैष्णो देवी"],
        answer: 1
    },
    {
        q: "(29) छत्तीसगढ़ में सर्वाधिक वन क्षेत्र किस जिले में है?",
        options: ["(A) बस्तर", "(B) रायपुर", "(C) दुर्ग", "(D) बिलासपुर"],
        answer: 0
    },
    {
        q: "(30) छत्तीसगढ़ के प्रथम मुख्यमंत्री कौन थे?",
        options: ["(A) अजीत जोगी", "(B) भूपेश बघेल", "(C) रमन सिंह", "(D) मोतीलाल वोरा"],
        answer: 0
    }
];

/**********************
 GLOBAL VARIABLES
***********************/
let index = 0;
let score = 0;
let time = 20;
let timer;
let locked = false;


/**********************
 SHUFFLE QUESTIONS
***********************/
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}



/**********************
 START QUIZ
***********************/
function startQuiz() {
    localStorage.setItem("index", 0);
    localStorage.setItem("score", 0);
    localStorage.setItem("review", JSON.stringify([]));
    window.location.href = "quiz.html";
}


/**********************
 LOAD QUESTION
***********************/
if (document.getElementById("question")) {
    loadQuestion();
}

function loadQuestion() {

    locked = false;
    time = 20;

    const timerElement = document.getElementById("timer");
    timerElement.innerText = time;
    timerElement.classList.remove("timer-warning"); // ✅ reset warning

    index = Number(localStorage.getItem("index"));
    score = Number(localStorage.getItem("score"));

    let q = questions[index];

    document.getElementById("progress").innerText =
        `Question ${index + 1} of ${questions.length}`;

    document.getElementById("question").innerText = q.q;

    if (document.getElementById("progressBar")) {
        let percent = (index / questions.length) * 100;
        document.getElementById("progressBar").style.width = percent + "%";
    }

    let html = "";
    q.options.forEach((opt, i) => {
        html += `<button onclick="checkAnswer(${i}, this); uiFeedback();">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = html;

    if (document.getElementById("nextBtn")) {
        document.getElementById("nextBtn").disabled = true;
    }

    startTimer();
}


/**********************
 TIMER
***********************/
function startTimer() {

    clearInterval(timer);

    const timerElement = document.getElementById("timer");

    timer = setInterval(() => {

        time--;
        timerElement.innerText = time;

        // 🔴 Last 5 seconds warning
        if (time <= 5) {
            timerElement.classList.add("timer-warning");
        }

        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }

    }, 1000);
}


/**********************
 CHECK ANSWER
***********************/
function checkAnswer(selected, btn) {

    if (locked) return;
    locked = true;
    clearInterval(timer);

    let correctAnswer = questions[index].answer;

    // Review Save
    let review = JSON.parse(localStorage.getItem("review")) || [];
    review.push({
        question: questions[index].q,
        selected: selected,
        correct: correctAnswer
    });
    localStorage.setItem("review", JSON.stringify(review));

    if (selected === correctAnswer) {
        score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
    }

    localStorage.setItem("score", score);

    if (document.getElementById("nextBtn")) {
        document.getElementById("nextBtn").disabled = false;
    }
}


/**********************
 NEXT QUESTION
***********************/
function nextQuestion() {

    // If timer expired without an answer, record it as skipped
    if (!locked) {
        locked = true;
        clearInterval(timer);
        let review = JSON.parse(localStorage.getItem("review")) || [];
        review.push({
            question: questions[index].q,
            selected: -1,
            correct: questions[index].answer
        });
        localStorage.setItem("review", JSON.stringify(review));
    }

    index++;
    localStorage.setItem("index", index);

    if (index < questions.length) {
        loadQuestion();
    } else {
        window.location.href = "result.html";
    }
}


/**********************
 RESULT PAGE
***********************/
if (document.getElementById("scoreText")) {

    score = Number(localStorage.getItem("score"));
    let percent = Math.round((score / questions.length) * 100);

    document.getElementById("scoreText").innerText =
        `Score: ${score}/${questions.length} (${percent}%)`;

    document.getElementById("status").innerText =
        percent >= 50 ? "✅ PASS" : "❌ FAIL";

    // High Score
    let highScore = localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }

    if (document.getElementById("highScoreDisplay")) {
        document.getElementById("highScoreDisplay").innerText =
            "🏆 High Score: " + highScore;
    }
}


/**********************
 TOGGLE REVIEW BUTTON
***********************/
function toggleReview() {

    const reviewBox = document.getElementById("reviewBox");
    if (!reviewBox) return;

    if (reviewBox.style.display === "none") {
        reviewBox.style.display = "block";
        generateReview();   // review show karo
    } else {
        reviewBox.style.display = "none";
    }
}


/**********************
 GENERATE REVIEW
***********************/
function generateReview() {

    let reviewData = JSON.parse(localStorage.getItem("review")) || [];
    let reviewHTML = "";

    reviewData.forEach((item, i) => {

        let currentQuestion = questions.find(q => q.q === item.question);
        const skipped = item.selected === -1;
        const yourAnswer = skipped
            ? "⏰ Skipped (Time Out)"
            : (currentQuestion?.options[item.selected] || "Not Answered");
        const answerColor = skipped ? 'orange' : (item.selected === item.correct ? 'green' : 'red');

        reviewHTML += `
        <div style="text-align:left; margin-bottom:15px;">
            <strong>Q${i + 1}:</strong> ${item.question}<br>

            Your Answer:
            <span style="color:${answerColor}">
                ${yourAnswer}
            </span><br>

            Correct Answer:
            <span style="color:green">
                ${currentQuestion?.options[item.correct] || "N/A"}
            </span>
            <hr>
        </div>`;
    });

    document.getElementById("reviewBox").innerHTML = reviewHTML;
}

/**********************
 RESTART
***********************/
function restartQuiz() {
    window.location.href = "index.html";
}


/**********************
 SOUND + VIBRATION
***********************/
function playHoverSound() {
    const sound = document.getElementById("hoverSound");
    if (sound) {
        sound.currentTime = 0;
        sound.play();
    }
}

function vibrateDevice(duration = 40) {
    if (navigator.vibrate) {
        navigator.vibrate(duration);
    }
}

function uiFeedback() {
    playHoverSound();
    vibrateDevice();
}


/**********************
 DARK MODE
***********************/
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

window.onload = function () {
    // Restore saved theme
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    // Show high score on index page
    const highScoreEl = document.getElementById("highScoreText");
    if (highScoreEl) {
        const hs = localStorage.getItem("highScore") || 0;
        highScoreEl.innerText = "🏆 High Score: " + hs;
    }
};
