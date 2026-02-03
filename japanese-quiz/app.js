/**
 * 일본어 단어 퀴즈 - JLPT N5 수준 단어
 */
const VOCABULARY = [
  { ja: "私", reading: "わたし", meaning: "나" },
  { ja: "あなた", reading: "あなた", meaning: "당신" },
  { ja: "人", reading: "ひと", meaning: "사람" },
  { ja: "学生", reading: "がくせい", meaning: "학생" },
  { ja: "先生", reading: "せんせい", meaning: "선생님" },
  { ja: "会社員", reading: "かいしゃいん", meaning: "회사원" },
  { ja: "水", reading: "みず", meaning: "물" },
  { ja: "本", reading: "ほん", meaning: "책" },
  { ja: "食べる", reading: "たべる", meaning: "먹다" },
  { ja: "飲む", reading: "のむ", meaning: "마시다" },
  { ja: "見る", reading: "みる", meaning: "보다" },
  { ja: "聞く", reading: "きく", meaning: "듣다" },
  { ja: "行く", reading: "いく", meaning: "가다" },
  { ja: "来る", reading: "くる", meaning: "오다" },
  { ja: "読む", reading: "よむ", meaning: "읽다" },
  { ja: "書く", reading: "かく", meaning: "쓰다" },
  { ja: "話す", reading: "はなす", meaning: "말하다" },
  { ja: "勉強", reading: "べんきょう", meaning: "공부" },
  { ja: "仕事", reading: "しごと", meaning: "일, 직업" },
  { ja: "今日", reading: "きょう", meaning: "오늘" },
  { ja: "明日", reading: "あした", meaning: "내일" },
  { ja: "昨日", reading: "きのう", meaning: "어제" },
  { ja: "時間", reading: "じかん", meaning: "시간" },
  { ja: "年", reading: "とし", meaning: "해, 나이" },
  { ja: "友達", reading: "ともだち", meaning: "친구" },
  { ja: "家族", reading: "かぞく", meaning: "가족" },
  { ja: "家", reading: "いえ", meaning: "집" },
  { ja: "学校", reading: "がっこう", meaning: "학교" },
  { ja: "電車", reading: "でんしゃ", meaning: "전철" },
  { ja: "駅", reading: "えき", meaning: "역" },
  { ja: "大きい", reading: "おおきい", meaning: "크다" },
  { ja: "小さい", reading: "ちいさい", meaning: "작다" },
  { ja: "新しい", reading: "あたらしい", meaning: "새롭다" },
  { ja: "古い", reading: "ふるい", meaning: "오래되다" },
  { ja: "暑い", reading: "あつい", meaning: "덥다" },
  { ja: "寒い", reading: "さむい", meaning: "춥다" },
  { ja: "美味しい", reading: "おいしい", meaning: "맛있다" },
  { ja: "好き", reading: "すき", meaning: "좋아하다" },
  { ja: "嫌い", reading: "きらい", meaning: "싫어하다" },
  { ja: "元気", reading: "げんき", meaning: "건강하다, 원기" },
  { ja: "便利", reading: "べんり", meaning: "편리하다" },
  { ja: "有名", reading: "ゆうめい", meaning: "유명하다" },
  { ja: "静か", reading: "しずか", meaning: "조용하다" },
  { ja: "賑やか", reading: "にぎやか", meaning: "시끌벅적하다" },
  { ja: "綺麗", reading: "きれい", meaning: "예쁘다, 깨끗하다" },
  { ja: "朝", reading: "あさ", meaning: "아침" },
  { ja: "昼", reading: "ひる", meaning: "낮" },
  { ja: "夜", reading: "よる", meaning: "밤" },
  { ja: "月曜日", reading: "げつようび", meaning: "월요일" },
  { ja: "日曜日", reading: "にちようび", meaning: "일요일" },
];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const nextBtn = document.getElementById("nextBtn");
const questionLabel = document.getElementById("questionLabel");
const questionText = document.getElementById("questionText");
const questionReading = document.getElementById("questionReading");
const choicesContainer = document.getElementById("choices");
const scoreValueEl = document.getElementById("scoreValue");
const scoreTotalEl = document.getElementById("scoreTotal");
const resultScoreEl = document.getElementById("resultScore");
const resultMessageEl = document.getElementById("resultMessage");
const questionCountSelect = document.getElementById("questionCount");
const modeButtons = document.querySelectorAll(".mode-btn");

let mode = "ja-to-ko";
let totalQuestions = 10;
let currentIndex = 0;
let score = 0;
let quizWords = [];
let currentChoices = [];

function getRandomWords(count) {
  const shuffled = [...VOCABULARY].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, VOCABULARY.length));
}

function getWrongChoices(excludeValue, count, field) {
  const key = field === "meaning" ? "meaning" : "ja";
  const others = VOCABULARY
    .filter((w) => w[key] !== excludeValue)
    .map((w) => w[key]);
  const shuffled = [...others].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startQuiz() {
  totalQuestions = parseInt(questionCountSelect.value, 10);
  quizWords = getRandomWords(totalQuestions);
  currentIndex = 0;
  score = 0;
  scoreValueEl.textContent = "0";
  scoreTotalEl.textContent = String(totalQuestions);
  showScreen("quiz");
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= quizWords.length) {
    showResult();
    return;
  }

  const word = quizWords[currentIndex];
  const isJaToKo = mode === "ja-to-ko";

  questionLabel.textContent = isJaToKo ? "일본어" : "한국어";
  questionText.textContent = isJaToKo ? word.ja : word.meaning;
  questionReading.textContent = isJaToKo ? word.reading : "";
  questionReading.classList.toggle("hidden", !isJaToKo);

  const correct = isJaToKo ? word.meaning : word.ja;
  const wrongs = getWrongChoices(correct, 3, isJaToKo ? "meaning" : "ja");
  currentChoices = shuffleArray([correct, ...wrongs]);

  choicesContainer.innerHTML = "";
  currentChoices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.dataset.answer = choice === correct ? "correct" : "wrong";
    btn.addEventListener("click", handleChoiceClick);
    choicesContainer.appendChild(btn);
  });

  nextBtn.classList.add("hidden");
}

function handleChoiceClick(e) {
  const btn = e.target;
  if (btn.dataset.answered) return;
  const isCorrect = btn.dataset.answer === "correct";

  document.querySelectorAll(".choice-btn").forEach((b) => {
    b.disabled = true;
    b.dataset.answered = "true";
    if (b.dataset.answer === "correct") b.classList.add("correct");
    else if (b === btn && !isCorrect) b.classList.add("wrong");
  });

  if (isCorrect) score++;
  scoreValueEl.textContent = String(score);
  nextBtn.classList.remove("hidden");
}

function showResult() {
  showScreen("result");
  resultScoreEl.textContent = `${score} / ${totalQuestions}`;
  const percent = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
  if (percent >= 90) resultMessageEl.textContent = "すごい！ 아주 잘했어요!";
  else if (percent >= 70) resultMessageEl.textContent = "よくできました！ 잘했어요!";
  else resultMessageEl.textContent = "もう一度頑張りましょう！ 다시 도전해 보세요!";
}

function nextQuestion() {
  currentIndex++;
  showQuestion();
}

function showScreen(name) {
  startScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  if (name === "start") startScreen.classList.remove("hidden");
  else if (name === "quiz") quizScreen.classList.remove("hidden");
  else if (name === "result") resultScreen.classList.remove("hidden");
}

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", () => {
  showScreen("start");
});
nextBtn.addEventListener("click", nextQuestion);

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mode = btn.dataset.mode;
  });
});

/* 문의하기 모달 - Vercel API(/api/contact) -> Resend로 메일 전송 */

const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const contactModalClose = document.getElementById("contactModalClose");
const contactCancelBtn = document.getElementById("contactCancelBtn");
const contactForm = document.getElementById("contactForm");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");
const contactSuccess = document.getElementById("contactSuccess");
const contactError = document.getElementById("contactError");

function openContactModal() {
  contactModal.classList.remove("hidden");
  contactModal.setAttribute("aria-hidden", "false");
  contactForm.classList.remove("hidden");
  contactSuccess.classList.add("hidden");
  contactError.classList.add("hidden");
  contactForm.reset();
  document.body.style.overflow = "hidden";
}

function closeContactModal() {
  contactModal.classList.add("hidden");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

contactBtn.addEventListener("click", openContactModal);
contactModalClose.addEventListener("click", closeContactModal);
contactCancelBtn.addEventListener("click", closeContactModal);

contactModal.addEventListener("click", (e) => {
  if (e.target === contactModal) closeContactModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !contactModal.classList.contains("hidden")) {
    closeContactModal();
  }
});

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  contactSubmitBtn.disabled = true;
  contactSubmitBtn.textContent = "전송 중...";
  contactError.classList.add("hidden");

  try {
    const payload = {
      name: contactForm.elements.name.value.trim(),
      phone: contactForm.elements.phone.value.trim(),
      email: contactForm.elements.email.value.trim(),
      message: contactForm.elements.message.value.trim(),
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      contactForm.classList.add("hidden");
      contactSuccess.classList.remove("hidden");
      contactForm.reset();
      setTimeout(closeContactModal, 2500);
    } else {
      const data = await res.json().catch(() => ({}));
      contactError.textContent =
        data.error || "전송에 실패했습니다. 나중에 다시 시도해 주세요.";
      contactError.classList.remove("hidden");
    }
  } catch (err) {
    contactError.textContent =
      "네트워크 오류입니다. 나중에 다시 시도해 주세요.";
    contactError.classList.remove("hidden");
  } finally {
    contactSubmitBtn.disabled = false;
    contactSubmitBtn.textContent = "제출하기";
  }
});
