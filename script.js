const inputEl = document.getElementById('input');
const translateBtn = document.getElementById('translateBtn');
const outputEl = document.getElementById('output');

const CONTACT_EMAIL = 'example@example.com';

async function translateText() {
  const text = inputEl.value.trim();

  if (!text) {
    outputEl.textContent = 'Введіть текст для перекладу.';
    return;
  }

  translateBtn.disabled = true;
  outputEl.textContent = 'Перекладаю...';

  try {
    const safeText = encodeURIComponent(text);
    const safeEmail = encodeURIComponent(CONTACT_EMAIL);
    const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${safeEmail}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    const translated = data?.responseData?.translatedText;

    if (!translated) {
      throw new Error('Порожній переклад у відповіді API');
    }

    outputEl.textContent = translated;
  } catch (error) {
    console.error('Помилка перекладу:', error);
    outputEl.textContent = 'Не вдалося виконати переклад. Спробуйте ще раз.';
  } finally {
    translateBtn.disabled = false;
  }
}

translateBtn.addEventListener('click', translateText);

catBtn.addEventListener('click', getCat);
