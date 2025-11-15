// === Mobile Navigation Toggle ===
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("mainNav");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// === Auto Year Update ===
const yearSpans = document.querySelectorAll('[id^="year"]');
yearSpans.forEach(span => span.textContent = new Date().getFullYear());

// === Newsletter Subscribe (LocalStorage) ===
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value;

    if (!email) return;

    const list = JSON.parse(localStorage.getItem("kudla_subscribers") || "[]");

    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem("kudla_subscribers", JSON.stringify(list));
      alert("Subscribed successfully!");
    } else {
      alert("You are already subscribed!");
    }

    newsletterForm.reset();
  });
}

// === Blog Comments (LocalStorage) ===
function escapeHTML(text) {
  return text.replace(/[&<>"']/g, function (c) {
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c];
  });
}

const commentForms = document.querySelectorAll(".comment-form");

commentForms.forEach(form => {
  const postId = form.getAttribute("data-post");
  const listEl = form.parentElement.querySelector(".comment-list");

  // Load saved comments
  const saved = JSON.parse(localStorage.getItem("kudla_comments_" + postId) || "[]");
  saved.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${escapeHTML(c.name)}</strong>
                    <div class="muted small">${c.time}</div>
                    <div>${escapeHTML(c.comment)}</div>`;
    listEl.appendChild(li);
  });

  // Post new comment
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("[name='name']").value.trim();
    const comment = form.querySelector("[name='comment']").value.trim();

    if (!name || !comment) return;

    const obj = {
      name,
      comment,
      time: new Date().toLocaleString()
    };

    const current = JSON.parse(localStorage.getItem("kudla_comments_" + postId) || "[]");
    current.unshift(obj);
    localStorage.setItem("kudla_comments_" + postId, JSON.stringify(current));

    const li = document.createElement("li");
    li.innerHTML = `<strong>${escapeHTML(obj.name)}</strong>
                    <div class="muted small">${obj.time}</div>
                    <div>${escapeHTML(obj.comment)}</div>`;

    listEl.prepend(li);
    form.reset();
  });
});

// === Contact Form Save (LocalStorage) ===
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;
    const status = document.getElementById("contactStatus");

    if (!name || !email || !message) {
      status.textContent = "Please fill all fields.";
      return;
    }

    const messages = JSON.parse(localStorage.getItem("kudla_messages") || "[]");

    messages.push({
      name,
      email,
      message,
      time: new Date().toLocaleString()
    });

    localStorage.setItem("kudla_messages", JSON.stringify(messages));

    status.textContent = "Message sent! We will get back to you soon.";
    contactForm.reset();
  });
}
