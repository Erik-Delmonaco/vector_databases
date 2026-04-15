const btn = document.getElementById('embed-btn');
const input = document.getElementById('text-input');
const resultSection = document.getElementById('result-section');
const vectorOutput = document.getElementById('vector-output');
const dimensionLabel = document.getElementById('dimension-label');
const errorSection = document.getElementById('error-section');
const errorMsg = document.getElementById('error-msg');

btn.addEventListener('click', async () => {
  const text = input.value.trim();
  if (!text) {
    showError('Please enter some text before embedding.');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Embedding...';
  resultSection.classList.add('hidden');
  errorSection.classList.add('hidden');

  try {
    const response = await fetch(`/vector?text=${encodeURIComponent(text)}`);
    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }
    const vector = await response.json();

    dimensionLabel.textContent = `(${vector.length} dimensions)`;
    vectorOutput.textContent = JSON.stringify(vector, null, 2);
    resultSection.classList.remove('hidden');
  } catch (err) {
    showError(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Embed';
  }
});

function showError(msg) {
  errorMsg.textContent = msg;
  errorSection.classList.remove('hidden');
}
