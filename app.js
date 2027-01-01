// ========================================
// 4TUNE FELLAS WEBSITE
// Content loading and YouTube video player
// ========================================

// Prevent HTML injection from content fields
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

// Extract a YouTube video ID from supported URLs
function getYouTubeId(url) {
  try {
    const parsed = new URL(url);

    if (
      parsed.hostname === "youtube.com" ||
      parsed.hostname === "www.youtube.com" ||
      parsed.hostname === "m.youtube.com"
    ) {
      if (parsed.pathname === "/watch") {
        return parsed.searchParams.get("v");
      }

      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2];
      }

      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2];
      }
    }

    if (
      parsed.hostname === "youtu.be" ||
      parsed.hostname === "www.youtu.be"
    ) {
      return parsed.pathname.slice(1).split("/")[0];
    }

    return null;
  } catch {
    return null;
  }
}

// Load website content
async function load() {
  try {
    const response = await fetch("/content/site.json");

    if (!response.ok) {
      throw new Error("Content unavailable");
    }

    const data = await response.json();

    // ========================================
    // LIVE SESSIONS
    // ========================================

    const videos = document.querySelector("#video-list");

    videos.innerHTML = (data.videos || []).map((video) => {
      const videoId = getYouTubeId(video.url);

      const validId =
        videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId);

      const thumbnail = video.thumbnail
        ? escapeHtml(video.thumbnail)
        : validId
          ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
          : "";

      return `
        <article class="card">

          <div class="thumb">

            ${
              thumbnail
                ? `<img src="${thumbnail}" alt="${escapeHtml(video.title)}">`
                : '<span class="play">▶</span>'
            }

          </div>

          <div class="details">

            <!--
            <h3>${escapeHtml(video.title)}</h3>

           <p>${escapeHtml(video.subtitle)}</p>
           -->

            ${
              validId
                ? `
                  <button
                    class="watch-video"
                    type="button"
                    data-video-id="${videoId}">
                    ▶ PLAY VIDEO
                  </button>

                  <a
                    href="https://www.youtube.com/watch?v=${videoId}"
                    target="_blank"
                    rel="noopener">
                    YOUTUBE ↗
                  </a>
                `
                : "<span>VIDEO COMING SOON</span>"
            }

          </div>

        </article>
      `;
    }).join("") || "<p>Videos coming soon.</p>";

    // ========================================
    // INLINE YOUTUBE PLAYER
    // ========================================

    document.querySelectorAll(".watch-video").forEach((button) => {
      button.addEventListener("click", () => {
        const videoId = button.dataset.videoId;

        if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
          return;
        }

        const card = button.closest(".card");
        const thumbnail = card.querySelector(".thumb");

        thumbnail.innerHTML = `
          <iframe
            src="https://www.youtube.com/embed/${videoId}?autoplay=1"
            title="4Tune Fellas live performance"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
            loading="lazy">
          </iframe>
        `;

        thumbnail.classList.add("playing");

        button.remove();
      });
    });

    // ========================================
    // LIVE SHOWS
    // ========================================

    const shows = document.querySelector("#show-list");

    shows.innerHTML = (data.shows || []).map((show) => `
      <article class="gig">

        <div>
          <strong>${escapeHtml(show.venue)}</strong>

          <small>
            ${escapeHtml(show.date)} ·
            ${escapeHtml(show.time)} ·
            ${escapeHtml(show.location)}
          </small>
        </div>

       <div class="gig-actions">
  <span>${escapeHtml(show.status || "LIVE SHOW")}</span>

  ${
    show.videoUrl
      ? `<a
           href="${escapeHtml(show.videoUrl)}"
           target="_blank"
           rel="noopener noreferrer"
           class="gig-video">
           ▶ ${escapeHtml(show.videoLabel || "WATCH CONCERT")} ↗
         </a>`
      : ""
  }
</div>

      </article>
    `).join("") ||
      "<p>Next show to be announced. Follow us on Instagram!</p>";

    // ========================================
    // LATEST NEWS
    // ========================================

    const news = document.querySelector("#news-list");

    news.innerHTML = (data.news || []).map((item) => `
      <article class="card">

        <div class="details">

          <small>${escapeHtml(item.date)}</small>

          <h3>${escapeHtml(item.title)}</h3>

          <p>${escapeHtml(item.summary)}</p>

        </div>

      </article>
    `).join("") || "<p>News coming soon.</p>";

  } catch (error) {
    console.error(error);

    document.querySelector("#news-list").textContent =
      "Content could not load. Please refresh.";
  }
}

load();
