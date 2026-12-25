
const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Your future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    },
    {
        text: "Stay positive, work hard, make it happen.",
        author: "Unknown"
    },
    {
        text: "Every moment is a fresh beginning.",
        author: "T.S. Eliot"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Small steps every day lead to big results.",
        author: "Unknown"
    }
];

let previousIndex = -1;

function newQuote() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    document.getElementById("quote").textContent =
        '"' + quotes[randomIndex].text + '"';

    document.getElementById("author").textContent =
        "— " + quotes[randomIndex].author;
}

function copyQuote() {

    const quote = document.getElementById("quote").textContent;
    const author = document.getElementById("author").textContent;

    navigator.clipboard.writeText(quote + "\n" + author)
        .then(() => alert("Quote copied successfully!"))
        .catch(() => alert("Unable to copy the quote."));
}

// Display a random quote when website opens
newQuote();


