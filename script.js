let display = document.getElementById('display');
let preview = document.getElementById('preview');
let themeToggle = document.getElementById('themeToggle');

// Append value
function appendValue(value) {
  display.value += value;
  updatePreview();
}

// Clear screen
function clearDisplay() {
  display.value = '';
  preview.textContent = '';
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
  updatePreview();
}

// Update real-time preview
function updatePreview() {
  try {
    if (display.value !== "") {
      preview.textContent = eval(display.value);
    } else {
      preview.textContent = "";
    }
  } catch {
    preview.textContent = "";
  }
}

// Calculate result
function calculate() {
  try {
    display.value = eval(display.value);
    preview.textContent = '';
  } catch {
    display.value = "Error";
    preview.textContent = '';
  }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
  if (/[0-9+\-*/.]/.test(event.key)) {
    appendValue(event.key);
  } else if (event.key === "Enter") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
  }
});
