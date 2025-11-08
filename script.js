const quoteElement = document.getElementById("quote");
const newQuoteBtn = document.getElementById("new-quote");

// Default quote
const defaultQuote = `“It’s possible not just to survive, but to thrive and to live a healthy, wonderful life again.” — Erika Evans, leukemia survivor`;

// Initially show default quote
quoteElement.textContent = defaultQuote;

// Fetch quote only when "New Quote" button is clicked
async function fetchQuote() {
  quoteElement.textContent = "Loading new quote...";

  try {
    const response = await fetch("https://api.api-ninjas.com/v2/quotes", {
    });

    if (!response.ok) throw new Error("Network error");

    const data = await response.json();

    if (data && data.length > 0) {
      const randomQuote = data[Math.floor(Math.random() * data.length)];
      quoteElement.textContent = `${randomQuote.quote || randomQuote.text} — ${randomQuote.author || "Unknown"}`;
    } else {
      quoteElement.textContent = defaultQuote; // fallback
    }
  } catch (error) {
    quoteElement.textContent = defaultQuote; // fallback on error
  }
}

// Run only when user clicks
newQuoteBtn.addEventListener("click", fetchQuote);

// Form Alert
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for your message! (Form not connected to backend)");
});

// Scroll Animations
const animatedElements = document.querySelectorAll("[data-animate]");
function revealOnScroll() {
  animatedElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// Back to Top Button
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
topBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);
