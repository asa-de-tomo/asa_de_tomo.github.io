const feedbackBox = document.querySelector(".feedback-box");
const feedbackToggle = document.getElementById("feedbackToggle");
const feedbackPanel = document.getElementById("feedbackPanel");
const feedbackForm = document.querySelector(".feedback-form");
const feedbackThanks = document.getElementById("feedbackThanks");

if (feedbackBox && feedbackToggle && feedbackPanel) {
  feedbackToggle.addEventListener("click", function () {
    const willOpen = !feedbackBox.classList.contains("is-open");

    if (willOpen) {
      feedbackPanel.hidden = false;
      requestAnimationFrame(function () {
        feedbackBox.classList.add("is-open");
      });
    } else {
      feedbackBox.classList.remove("is-open");
      feedbackPanel.addEventListener(
        "transitionend",
        function () {
          feedbackPanel.hidden = true;
        },
        { once: true }
      );
    }

    feedbackToggle.setAttribute("aria-expanded", String(willOpen));
  });
}

if (feedbackForm && feedbackThanks) {
  feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    fetch(feedbackForm.action, {
      method: "POST",
      body: new FormData(feedbackForm),
      headers: {
        Accept: "application/json"
      }
    }).catch(function () {
      // 送信に失敗しても、画面上では読者を待たせずお礼表示に切り替えます。
    });

    feedbackForm.hidden = true;
    feedbackThanks.hidden = false;
  });
}
