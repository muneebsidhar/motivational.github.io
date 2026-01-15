// Motivational Quotes Array
const quotes = [
    "Believe in yourself and all that you are.",
    "Your limitation—it's only your imagination.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Success doesn’t just find you. You have to go out and get it.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Don’t stop when you’re tired. Stop when you’re done."
];

// Function to show random quote
function showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteBox = document.getElementById('quoteDisplay') || document.getElementById('randomQuote');
    if (quoteBox) {
        quoteBox.innerText = quotes[randomIndex];
    }
}

// Button click event
const newQuoteBtn = document.getElementById('newQuoteBtn');
if (newQuoteBtn) {
    newQuoteBtn.addEventListener('click', showRandomQuote);
}

// Contact form submit
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert(`Thank you, ${name}! Your message has been received.`);
        contactForm.reset();
    });
}
