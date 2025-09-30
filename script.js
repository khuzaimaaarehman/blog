// 🌙 Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
}

// 📝 Blog Data
const blogs = [
  {
    title: "The Future of Web Development",
    date: "Sep 30, 2025",
    category: "Web",
    image: "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=1200&auto=format&fit=crop&q=80",
    description: "Discover the latest trends in front-end and back-end web technologies.",
    content: `
      <p>Web development is evolving at an unprecedented pace...</p>
      <img src="https://images.unsplash.com/photo-1526378722484-cc5c7100df89?w=1200&auto=format&fit=crop&q=80" alt="Future Web">
      <p>Staying updated will set you apart in a competitive market.</p>
    `
  },
  {
    title: "Why UI/UX Design Matters",
    date: "Sep 25, 2025",
    category: "Design",
    image: "https://images.unsplash.com/photo-1612831455543-62a0c216b4a9?w=1200&auto=format&fit=crop&q=80",
    description: "Why design is as important as functionality in apps.",
    content: `
      <p>UI/UX isn’t just about making things pretty — it’s about usability and trust...</p>
    `
  },
  {
    title: "Productivity Hacks for Developers",
    date: "Sep 20, 2025",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&auto=format&fit=crop&q=80",
    description: "Time management and focus strategies that work for coders.",
    content: `
      <p>Being a developer means juggling deep work and debugging...</p>
      <ul><li>Pomodoro technique</li><li>Automate tasks</li><li>Limit distractions</li></ul>
    `
  },
  {
    title: "Building a Portfolio that Stands Out",
    date: "Sep 10, 2025",
    category: "Career",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&auto=format&fit=crop&q=80",
    description: "Tips for creating a professional portfolio that gets noticed.",
    content: `
      <p>Your portfolio is often the first impression recruiters have of you...</p>
      <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80" alt="Portfolio">
    `
  }
];

// 🎨 Display Blogs
const blogContainer = document.getElementById("blogContainer");
if (blogContainer) {
  function displayBlogs(filteredBlogs) {
    blogContainer.innerHTML = "";
    filteredBlogs.forEach((blog) => {
      const card = document.createElement("div");
      card.className = "blog-card animate-fade-in";
      card.innerHTML = `
        <img src="${blog.image}" alt="${blog.title}" loading="lazy">
        <div class="blog-content">
          <p class="blog-date">${blog.date}</p>
          <h3 class="blog-title">${blog.title}</h3>
          <p class="blog-desc">${blog.description}</p>
          <a href="blog.html" class="read-more">Read More →</a>
        </div>
      `;
      card.querySelector(".read-more").addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("selectedBlog", JSON.stringify(blog));
        window.location.href = "blog.html";
      });
      blogContainer.appendChild(card);
    });
    observeAnimations();
  }

  displayBlogs(blogs);

  document.getElementById("searchInput").addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    displayBlogs(blogs.filter((b) => b.title.toLowerCase().includes(query)));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-category");
      displayBlogs(cat === "all" ? blogs : blogs.filter((b) => b.category === cat));
    });
  });
}

// 📖 Blog Detail Page
if (window.location.pathname.includes("blog.html")) {
  const blog = JSON.parse(localStorage.getItem("selectedBlog"));
  if (blog) {
    document.getElementById("detail-image").src = blog.image;
    document.getElementById("detail-title").textContent = blog.title;
    document.getElementById("detail-date").textContent = blog.date;
    document.getElementById("detail-content").innerHTML = blog.content || blog.description;
  } else {
    document.querySelector(".blog-detail").innerHTML = "<p>Blog not found.</p>";
  }
}

// ✨ Scroll Animations
function observeAnimations() {
  const elements = document.querySelectorAll(".animate-fade-in, .animate-slide-up");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("animate-visible");
    });
  }, { threshold: 0.2 });
  elements.forEach(el => observer.observe(el));
}
observeAnimations();
