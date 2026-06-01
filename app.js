const input = document.getElementById('inputWord');
const translateBtn = document.getElementById('translateBtn');
const clearBtn = document.getElementById('clearBtn');
const resultEl = document.getElementById('result');
const outputWord = document.getElementById('outputWord');
const errorEl = document.getElementById('error');

async function translate() {
  const text = input.value.trim();
  if (!text) return;

  setLoading(true);
  hide(resultEl);
  hide(errorEl);

  try {
    const url = `/api/translate?q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Translation failed');

    outputWord.textContent = data.translation;
    show(resultEl);
    show(clearBtn);
  } catch (err) {
    errorEl.textContent = err.message || 'Something went wrong. Please try again.';
    show(errorEl);
  } finally {
    setLoading(false);
  }
}

function clear() {
  input.value = '';
  hide(resultEl);
  hide(errorEl);
  hide(clearBtn);
  input.focus();
}

function setLoading(loading) {
  translateBtn.disabled = loading;
  translateBtn.textContent = loading ? 'Translating…' : 'Translate';
}

function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }

translateBtn.addEventListener('click', translate);
clearBtn.addEventListener('click', clear);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') translate(); });
