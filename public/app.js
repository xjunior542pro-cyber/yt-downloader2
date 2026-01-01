async function download() {
  const q = document.getElementById("q").value;
  const result = document.getElementById("result");

  if (!q) {
    result.innerHTML = "⚠️ Please paste a link or search text.";
    return;
  }

  result.innerHTML = "⏳ Fetching video...";

  try {
    const res = await fetch(`/api/download?q=${encodeURIComponent(q)}`);
    const data = await res.json();

    if (!data.success) {
      result.innerHTML = "❌ " + data.error;
      return;
    }

    const title = data.data.title || "YouTube Video";
    const videoUrl = data.data.download;

    result.innerHTML = `
      <p>🎬 <b>${title}</b></p>

      <div class="video-preview">
        <video controls preload="metadata">
          <source src="${videoUrl}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      </div>

      <a href="${videoUrl}" download target="_blank">⬇ Download MP4</a>
    `;

  } catch (e) {
    result.innerHTML = "❌ Network error.";
  }
}
