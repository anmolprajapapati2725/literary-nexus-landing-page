const titleElement = document.getElementById("eventTitle");
const countdownElement = document.getElementById("countdown");
const ctaBtn = document.getElementById("ctaBtn");
const authorsContainer = document.getElementById("authorsContainer");
const rsvpForm = document.getElementById("rsvpForm");

const eventData = {
  eventName: "Literary Nexus Gala",
  eventDate: "2026-12-31T19:00:00"
};

titleElement.textContent =
  "The Literary Nexus Presents: " + eventData.eventName;

function updateCountdown() {
  const now = new Date().getTime();
  const eventTime = new Date(eventData.eventDate).getTime();

  const difference = eventTime - now;

  if (difference <= 0) {
    countdownElement.innerHTML = "🎉 The Event Has Started!";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (difference % (1000 * 60 * 60)) /
    (1000 * 60)
  );

  const seconds = Math.floor(
    (difference % (1000 * 60)) /
    1000
  );

  countdownElement.innerHTML =
    "⏳ Event Commences In: " +
    days +
    " Days " +
    hours +
    " Hours " +
    minutes +
    " Minutes " +
    seconds +
    " Seconds";
}

updateCountdown();
setInterval(updateCountdown, 1000);

ctaBtn.addEventListener("click", function () {
  document.getElementById("registration").scrollIntoView({
    behavior: "smooth"
  });
});

async function loadAuthors() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const authors = await response.json();

    authorsContainer.innerHTML = "";

    authors.slice(0, 6).forEach(function (author) {
      const card = document.createElement("div");

      card.className = "author-card";

      card.innerHTML =
        '<img src="https://picsum.photos/id/' +
        author.id +
        '/200/200" class="author-img" alt="' +
        author.name +
        '">' +
        "<h3>" +
        author.name +
        "</h3>" +
        "<p>" +
        author.company.catchPhrase +
        "</p>" +
        '<span class="profile-btn" onclick="toggleBio(' +
        author.id +
        ')">View Full Profile</span>' +
        '<div class="full-bio" id="bio-' +
        author.id +
        '">' +
        author.company.bs +
        "</div>";

      authorsContainer.appendChild(card);
    });
  } catch (error) {
    authorsContainer.innerHTML =
      "<p>Unable to load authors.</p>";
  }
}

loadAuthors();

function toggleBio(id) {
  const bio = document.getElementById("bio-" + id);

  if (bio.style.display === "block") {
    bio.style.display = "none";
  } else {
    bio.style.display = "block";
  }
}

window.toggleBio = toggleBio;

if (rsvpForm) {
  rsvpForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert(
      "RSVP Confirmed! We look forward to seeing you."
    );

    rsvpForm.reset();
  });
}