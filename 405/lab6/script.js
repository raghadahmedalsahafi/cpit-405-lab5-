let likeCount = 0;
let dislikeCount = 0;
let comments = [];

const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCountSpan = document.getElementById("likeCount");
const dislikeCountSpan = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");

/* ---------- Cookies ---------- */
function setCookie(name, value, days = 7) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = name + "=" + encodeURIComponent(value) +
    "; expires=" + date.toUTCString() + "; path=/";
}

function getCookie(name) {
  const nameEQ = name + "=";
  const cookies = document.cookie.split(";");

  for (let c of cookies) {
    while (c.charAt(0) === " ") c = c.substring(1);
    if (c.indexOf(nameEQ) === 0) {
      return decodeURIComponent(c.substring(nameEQ.length));
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

/* ---------- UI ---------- */
function updateUI() {
  likeCountSpan.textContent = likeCount;
  dislikeCountSpan.textContent = dislikeCount;
}

/* ---------- Load Data ---------- */
function loadData() {
  likeCount = parseInt(getCookie("likeCount")) || 0;
  dislikeCount = parseInt(getCookie("dislikeCount")) || 0;
  comments = JSON.parse(getCookie("comments") || "[]");

  updateUI();

  if (getCookie("voteChoice")) {
    likeBtn.disabled = true;
    dislikeBtn.disabled = true;
  }

  if (getCookie("userCommented")) {
    commentInput.disabled = true;
    submitBtn.disabled = true;
  }
}

/* ---------- Events ---------- */
likeBtn.onclick = () => {
  if (getCookie("voteChoice")) {
    message.textContent = "You already voted.";
    return;
  }

  likeCount++;
  setCookie("likeCount", likeCount);
  setCookie("voteChoice", "like");

  updateUI();
  likeBtn.disabled = true;
  dislikeBtn.disabled = true;
};

dislikeBtn.onclick = () => {
  if (getCookie("voteChoice")) {
    message.textContent = "You already voted.";
    return;
  }

  dislikeCount++;
  setCookie("dislikeCount", dislikeCount);
  setCookie("voteChoice", "dislike");

  updateUI();
  likeBtn.disabled = true;
  dislikeBtn.disabled = true;
};

submitBtn.onclick = () => {
  const text = commentInput.value.trim();

  if (!text) {
    message.textContent = "Write a comment first.";
    return;
  }

  if (getCookie("userCommented")) {
    message.textContent = "You already commented.";
    return;
  }

  comments.push(text);
  setCookie("comments", JSON.stringify(comments));
  setCookie("userCommented", "true");

  commentInput.value = "";
  commentInput.disabled = true;
  submitBtn.disabled = true;

  message.textContent = "Comment saved.";
};

resetBtn.onclick = () => {
  deleteCookie("voteChoice");
  deleteCookie("userCommented");
  deleteCookie("comments");
  deleteCookie("likeCount");
  deleteCookie("dislikeCount");

  likeCount = 0;
  dislikeCount = 0;
  comments = [];

  commentInput.value = "";

  loadData();

  message.textContent = "Reset done.";
};

loadData();