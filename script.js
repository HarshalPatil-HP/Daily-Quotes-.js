const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("btn");

async function fetchQuote() {
  quoteEl.textContent = "Loading...";
  authorEl.textContent = "";

  try {
    const response = await fetch("https://zenquotes.io/api/random");
    const data = await response.json();

    quoteEl.textContent = `"${data[0].q}"`;
    authorEl.textContent = `— ${data[0].a}`;
  } catch (error) {
    quoteEl.textContent = "Unable to fetch quote. Try again.";
    authorEl.textContent = "";
    console.error(error);
  }
}

btn.addEventListener("click", fetchQuote);
fetchQuote();
