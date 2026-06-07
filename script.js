// Main interaction logic for yes/no buttons and final celebration
// Relies on language.js for translations (window.currentLang, window.translations)

(function() {
  // Ensure that language system is ready
  let noCount = 0;
  let finalTriggered = false;

  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const titleEl = document.getElementById('title');
  const messageEl = document.getElementById('message');
  const questionEl = document.getElementById('question');

  // Helper: update all UI texts based on current language
  function updateUITexts() {
    if (!window.currentLang || !window.translations) return;
    const lang = window.currentLang;
    const t = window.translations[lang];
    if (titleEl) titleEl.innerText = t.title;
    if (messageEl) messageEl.innerHTML = t.message; // using innerHTML to preserve line breaks
    if (questionEl) questionEl.innerText = t.question;
    if (yesBtn) yesBtn.innerText = t.yesText;
    if (noBtn) noBtn.innerText = t.noText;
    // optional: change language button label itself based on opposite language
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.innerText = lang === 'am' ? '🇬🇧 English' : '🇪🇹 አማርኛ';
    }
  }

  // trigger final YES celebration (full screen)
  function triggerFinalYes() {
    if (finalTriggered) return;
    finalTriggered = true;
    const lang = window.currentLang || 'am';
    const t = window.translations[lang];
    const celebrationText = t.celebrationMessage;
    document.body.innerHTML = `
      <div class="full-yes" id="finalCelebration">
        <span>❤️✨❤️</span>
        ${celebrationText}
        <span style="font-size:1.8rem; margin-top:20px;">💖💖💖</span>
      </div>
    `;
    // Add click to replay or keep static (optional but cute)
    const finalDiv = document.getElementById('finalCelebration');
    if (finalDiv) {
      finalDiv.addEventListener('click', () => {
        // Just a lovely effect; do nothing or reload? better keep as is
        finalDiv.style.transform = 'scale(1.02)';
        setTimeout(() => { finalDiv.style.transform = 'scale(1)'; }, 200);
      });
    }
  }

  // Normal yes click (without forced fullscreen escalation)
  function onYesClick() {
    if (finalTriggered) return;
    triggerFinalYes();
  }

  // "No" button behavior: grow YES button, after 5 times -> force final yes (fullscreen)
  function onNoClick() {
    if (finalTriggered) return;

    noCount++;
    // Grow "YES" button dynamically: scale increases with each "No"
    const scale = 1 + noCount * 0.4;
    yesBtn.style.transform = `scale(${scale})`;
    yesBtn.style.transition = 'transform 0.2s cubic-bezier(0.34, 1.2, 0.64, 1)';
    
    // Add playful wiggle to "No" button on each click
    noBtn.style.transform = 'translateX(4px)';
    setTimeout(() => { noBtn.style.transform = ''; }, 150);
    
    // If user clicks "No" 5 times or more, celebration triggers automatically (full yes)
    if (noCount >= 5 && !finalTriggered) {
      triggerFinalYes();
    } else {
      // optional: change temporary text in question to playful hint (update based on language)
      const lang = window.currentLang || 'am';
      if (noCount === 3 && !finalTriggered) {
        // extra tease
        if (lang === 'am') {
          questionEl.innerText = "እሺ... እንደገና አስበሽ? 💕";
        } else {
          questionEl.innerText = "Hmm... think again, sweetie? 💕";
        }
        setTimeout(() => {
          if (!finalTriggered) questionEl.innerText = window.translations[lang].question;
        }, 1800);
      } else if (noCount === 4 && !finalTriggered) {
        if (lang === 'am') {
          questionEl.innerText = "አንዴ ተጫኚ... ልቤ ያውቃል 💘";
        } else {
          questionEl.innerText = "One more click... my heart knows 💘";
        }
        setTimeout(() => {
          if (!finalTriggered) questionEl.innerText = window.translations[lang].question;
        }, 1800);
      }
    }
  }

  // Attach event listeners and observe language changes
  function bindEvents() {
    if (yesBtn) yesBtn.addEventListener('click', onYesClick);
    if (noBtn) noBtn.addEventListener('click', onNoClick);
  }

  // Reset UI scaling if language changes (but keep noCount? We keep noCount as is to not lose escalation)
  // But when language changes, we might want to keep "noCount" but refreshing text doesn't break.
  function listenToLanguageChanges() {
    // watch for custom event dispatched from language.js
    window.addEventListener('languageChanged', () => {
      updateUITexts();
      // after language change, ensure "yes" button keeps its current scale (if any)
      const scale = 1 + noCount * 0.4;
      yesBtn.style.transform = `scale(${scale})`;
      // if already in fullscreen mode (finalTriggered) do nothing, but final cannot change because body replaced
    });
  }

  // initial setup: wait for DOM and language ready
  function init() {
    bindEvents();
    listenToLanguageChanges();
    // slight delay to ensure language.js loads first
    if (window.currentLang && window.translations) {
      updateUITexts();
    } else {
      // fallback: wait for language ready event
      const waitForLang = setInterval(() => {
        if (window.currentLang && window.translations) {
          clearInterval(waitForLang);
          updateUITexts();
        }
      }, 50);
    }
    // reset scale initial
    yesBtn.style.transform = 'scale(1)';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();