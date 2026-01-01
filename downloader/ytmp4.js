const axios = require("axios");
const yts = require("yt-search");

const izumi = { baseURL: "https://izumiiiiiiii.dpdns.org" };

const AXIOS_DEFAULTS = {
  timeout: 60000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    Accept: "application/json, text/plain, */*",
  },
};

async function tryRequest(getter, attempts = 3) {
  let err;
  for (let i = 1; i <= attempts; i++) {
    try {
      return await getter();
    } catch (e) {
      err = e;
      await new Promise((r) => setTimeout(r, i * 1000));
    }
  }
  throw err;
}

async function getIzumiVideoByUrl(url) {
  const apiUrl = `${izumi.baseURL}/downloader/youtube?url=${encodeURIComponent(
    url
  )}&format=720`;
  const res = await tryRequest(() => axios.get(apiUrl, AXIOS_DEFAULTS));
  if (res?.data?.result?.download) return res.data.result;
  throw new Error("Izumi failed");
}

async function getOkatsuVideoByUrl(url) {
  const apiUrl = `https://okatsu-rolezapiiz.vercel.app/downloader/ytmp4?url=${encodeURIComponent(
    url
  )}`;
  const res = await tryRequest(() => axios.get(apiUrl, AXIOS_DEFAULTS));
  if (res?.data?.result?.mp4)
    return {
      download: res.data.result.mp4,
      title: res.data.result.title,
    };
  throw new Error("Okatsu failed");
}

module.exports = async function ytmp4(query) {
  let videoUrl = query;

  if (!query.startsWith("http")) {
    const { videos } = await yts(query);
    if (!videos.length) throw new Error("No videos found");
    videoUrl = videos[0].url;
  }

  try {
    return await getIzumiVideoByUrl(videoUrl);
  } catch {
    return await getOkatsuVideoByUrl(videoUrl);
  }
};
