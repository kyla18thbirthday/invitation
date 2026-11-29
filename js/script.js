// IMPORTANT: Replace this with your own published Google Forms responder URL.
const GOOGLE_FORM_URL = "https://forms.gle/p2tC8jnEB4M56yF16";

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openInvitation");
const envelopeScreen = document.getElementById("envelopeScreen");
const invitation = document.getElementById("invitation");
const rsvpLink = document.getElementById("rsvpLink");

function openInvitation() {
  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.textContent = "Opening your invitation…";
  window.setTimeout(() => {
    envelopeScreen.classList.add("hidden");
    invitation.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1050);
}

openButton.addEventListener("click", openInvitation);
envelope.addEventListener("click", openInvitation);

// Set the RSVP button destination.
rsvpLink.href = GOOGLE_FORM_URL;

// Event time: January 22, 2027 at 6:00 PM, Philippines time (UTC+8).
// The +08:00 offset keeps the countdown correct regardless of visitor location.
const eventDate = new Date("2027-01-22T18:00:00+08:00").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = eventDate - now;
  const ids = ["days", "hours", "minutes", "seconds"];

  if (distance <= 0) {
    ids.forEach(id => document.getElementById(id).textContent = "0");
    return;
  }

  const values = [
    Math.floor(distance / (1000 * 60 * 60 * 24)),
    Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    Math.floor((distance % (1000 * 60)) / 1000)
  ];

  ids.forEach((id, index) => {
    document.getElementById(id).textContent = String(values[index]).padStart(2, "0");
  });
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
