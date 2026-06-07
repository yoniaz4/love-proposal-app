// Language translations: Amharic (default) & English
const translations = {
  am: {
    title: "ሰላም fkr ❤️",
    message: `ታውቂያለሽ የኔ ፍቅር እኔ ፍቅር ይይዘኛል ብዬ አስቤም አልሜም አላውቅም ነበር፡፡<br>
ግን ፍቅር ሰው አይመርጥምና አፈቀርኩ😘     አይገርምም ለዛውም አንቺን የመሰለ ለ ፍቅር መሠረት ከሆነ ሰው ፍቅር ያዘኝ ::
ላከ ፍቅር ይሄ ነው በድንገት ሳይታሰብ የሚከሰት ውስጣዊ ስሜት ነው😍 ይሄን ያወኩት አንቺን ካፈቀርኩ በኃላ ነው። <br>
የኔ ፍቅር አፈቅርሻለሁ ❤❤❤❤
ትላንትም ዛሬም በማላውቀው በተስፋ ለምኖርለት ነገንም ጨምሬ፡፡<br>
አ❤ፈ❤ቅ❤ር❤ሻ❤ለ❤ሁ💔😘<br>
❤️ ከ እኔ<br>
❤ ለ እሷ`,
    question: "አንቺስ የፍቅር ጥያቄየን ትቀበያለሽ?",
    yesText: "አዎ 💚",
    noText: "አይ 🙈",
    celebrationMessage: "የፍቅር ጥያቄየን ስለተቀበልሽ ደስ ብሎኛል ❤️<br>ፍቅር ምን እንደሆነ ካወቅሁ፤ ማወቄ ባንቺ ምክንያት ነው፡፡<br>ፍቅር እወድሻለሁ፡፡"
  },
  en: {
    title: "Hello my love ❤️",
    message: `You know, my love, I never thought or imagined that love would capture me like this.<br>
But love doesn't choose, so I fell in love 😘 It's no surprise that someone like you becomes the foundation of love, and love took hold of me ::
That's how love is — it happens suddenly, unexpectedly, as an inner emotion 😍 I only realized this after falling for you.<br>
My love, I love you ❤❤❤❤
Yesterday, today, and even tomorrow I live with hope I didn't know I had.<br>
I ❤ L ❤ O ❤ V ❤ E ❤ Y ❤ O ❤ U 💔😘<br>
❤️ From me<br>
❤ To her`,
    question: "Will you accept my love proposal?",
    yesText: "Yes 💚",
    noText: "No 🙈",
    celebrationMessage: "I'm so happy you accepted my love ❤️<br>If I ever understood what love is, it's because of you.<br>I love you deeply."
  }
};

// current language (default Amharic)
let currentLang = 'am';

// function to switch language and update UI
function setLanguage(lang) {
  if (lang !== 'am' && lang !== 'en') return;
  currentLang = lang;
  // notify any script that language changed
  window.currentLang = currentLang;
  const event = new CustomEvent('languageChanged', { detail: { language: currentLang } });
  window.dispatchEvent(event);
}

// toggle between am and en
function toggleLanguage() {
  const newLang = currentLang === 'am' ? 'en' : 'am';
  setLanguage(newLang);
}

// expose globally for other scripts + for button binding
window.translations = translations;
window.currentLang = currentLang;
window.toggleLanguage = toggleLanguage;
window.setLanguage = setLanguage;

// when DOM ready, attach language button handler
document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    // remove any previous listeners to avoid double
    const newBtn = langBtn.cloneNode(true);
    langBtn.parentNode.replaceChild(newBtn, langBtn);
    newBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleLanguage();
      // also update button text inside script callback
      const btn = e.currentTarget;
      if (window.currentLang === 'am') {
        btn.innerText = '🇬🇧 English';
      } else {
        btn.innerText = '🇪🇹 አማርኛ';
      }
    });
    // initial set
    if (window.currentLang === 'am') {
      newBtn.innerText = '🇬🇧 English';
    } else {
      newBtn.innerText = '🇪🇹 አማርኛ';
    }
  }
});