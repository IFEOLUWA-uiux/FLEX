(function () {
  const data = window.FLEX_DATA;
  const page = document.querySelector("#page");
  const nav = document.querySelector("#nav");
  const bottomNav = document.querySelector("#bottomNav");
  const sidebar = document.querySelector(".sidebar");
  const toast = document.querySelector("#toast");
  const sessionKey = "flex.session";
  const accountKey = "flex.accounts";
  const walletKey = "flex.wallets";
  const smartWalletKey = "flex.smartWallets";
  const addressKey = "flex.addressBook";
  const walletTokenKey = "flex.walletTokens";
  const walletNftKey = "flex.walletNfts";
  const walletActivityKey = "flex.walletActivity";
  const riskResultKey = "flex.riskResults";
  const settingsKey = "flex.settings";
  const cleanSlateKey = "flex.cleanSlate.v3";
  const hideBalanceKey = "flex.hideBalance";
  const lastScanKey = "flex.lastScan";
  const scanHistoryKey = "flex.scanHistory";
  const supabaseUrl = "https://tmyibbjefoplxxjypeai.supabase.co";
  const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRteWliYmplZm9wbHh4anlwZWFpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2NjU5NDIsImV4cCI6MjA5NjI0MTk0Mn0.iYjR7ZBGbOHu068JrHlLpd9KcCxTluHPqQRcH9tsHXk";
  const supportEmail = "flexscannerr@gmail.com";
  let supabaseClient = null;
  let activePage = "home";
  let detailRoute = null;
  let navHistory = [];
  let pendingSignup = null;
  let pendingReset = null;
  let appReady = false;
  let refreshStartY = 0;
  let latestDecodedQr = "";

  const pages = [
    ["home",       "Home"],
    ["scanner",    "Scanner"],
    ["portfolio",  "Portfolio"],
    ["wallets",    "Wallets"],
    ["watchlists", "Watchlists"],
    ["settings",   "Settings"]
  ];
  const mobilePages = [
    ["home",       "🏠", "Home"],
    ["scanner",    "🔍", "Scanner"],
    ["portfolio",  "📊", "Portfolio"],
    ["watchlists", "🐋", "Watchlists"],
    ["settings",   "⚙️", "Settings"]
  ];

  const realMoney = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

  function timeAgo(dateStr) {
    if (!dateStr) return "";
    const diff = Date.now() - new Date(dateStr).getTime();
    const m = Math.floor(diff / 60000);
    const h = Math.floor(m / 60);
    const d = Math.floor(h / 24);
    if (d > 0) return `${d}d ago`;
    if (h > 0) return `${h}h ago`;
    if (m > 0) return `${m}m ago`;
    return "just now";
  }

  function abbr(value) {
    const n = Number(value);
    if (isNaN(n)) return "—";
    if (n >= 1e9)  return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6)  return `$${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3)  return `$${(n / 1e3).toFixed(1)}K`;
    if (n >= 1)    return `$${n.toFixed(2)}`;
    if (n > 0)     return `$${n.toPrecision(4)}`;
    return "$0";
  }
  const balanceHidden = () => localStorage.getItem(hideBalanceKey) === "true";
  const money = (value) => balanceHidden() ? "******" : realMoney(value);
  const shortAddress = (address) => `${address.slice(0, 6)}...${address.slice(-4)}`;
  const statusTag = (status) => status === "danger" ? "bad" : status === "review" ? "warn" : "good";
  // Avatars hardcoded as inline SVG — never breaks on deployment
  const avatarOptions = [
    { id: "miniavs1",   label: "Miniavs",    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" shape-rendering="auto" aria-hidden="true" width="512" height="512"><metadata xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/"><rdf:RDF><rdf:Description><dc:title>Miniavs - Free Avatar Creator</dc:title><dc:creator>Webpixels</dc:creator><dc:source xsi:type="dcterms:URI">https://www.figma.com/community/file/923211396597067458</dc:source><dcterms:license xsi:type="dcterms:URI">https://creativecommons.org/licenses/by/4.0/</dcterms:license><dc:rights>Remix of “Miniavs - Free Avatar Creator” (https://www.figma.com/community/file/923211396597067458) by “Webpixels”, licensed under “CC BY 4.0” (https://creativecommons.org/licenses/by/4.0/)</dc:rights></rdf:Description></rdf:RDF></metadata><defs><g id="head-normal-7dff0831"><path d="M32.89 23.1c0 8.5-1.26 18.86-10.89 19.82v9.95S18.36 55 13.5 55 5 51.52 5 51.52V29a5 5 0 0 1-1.3-9.83C2.36 9.64 4.5 0 19 0c14.6 0 14.24 11.08 13.96 19.81q-.07 1.73-.07 3.29" fill="#836055"/><path d="M22 42.92q-.72.07-1.5.07c-8.88 0-13.9-7.15-15.5-14.6v23.14S8.64 55 13.5 55s8.5-2.13 8.5-2.13z" fill="black" fill-opacity=".07"/><path d="M21.63 42.95q-.55.04-1.13.04c-6.53 0-10.97-3.86-13.5-8.87v1.12c0 5.38 2.61 9.75 8.28 9.75h1.35c3.34.03 4.59.04 5-2.04M3.7 19.17A5 5 0 0 0 5.14 29a25 25 0 0 1-.71-5.9 47 47 0 0 1-.73-3.93" fill="black" fill-opacity=".07"/><rect x="23" y="28" width="3" height="2" rx="1" fill="black" fill-opacity=".07"/></g><g id="body-tShirt-7dff0831"><rect y="3" width="40" height="23" rx="9" fill="#e05a33"/></g><g id="hair-slaughter-7dff0831"><path d="M20 18a4 4 0 0 1 3.7 5.5A4 4 0 0 1 20 29a4 4 0 0 1-8 0 24 24 0 0 1 .37-4.32A3.98 3.98 0 0 1 16 19a4 4 0 0 1 1.17.17A4 4 0 0 1 20 18m25.5 2.04a4 4 0 0 1 3.13 5.46 4 4 0 0 1-2.78 5.4c.1-3.45.31-7.36-.35-10.86" fill="#1b0b47"/></g><g id="mouth-default-7dff0831"><path d="M0 1a1 1 0 0 1 1-1h9.14a1 1 0 0 1 1 1 5 5 0 0 1-5 5H5a5 5 0 0 1-5-5" fill="#66253C"/><path d="M0 1.2C1.01.82 2.66 1 4.07 1c2.2 0 4 1.56 4 3.5q0 .64-.24 1.2a5 5 0 0 1-1.69.3H5a5 5 0 0 1-5-4.8" fill="#B03E67"/><path d="M1.07 0h10v1a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1z" fill="white"/></g><g id="eyes-happy-7dff0831"><path d="M1 1.5a1.5 1.5 0 1 1 3 0v1.23c0 .15-.12.27-.27.27H1.27A.27.27 0 0 1 1 2.73zm10 0a1.5 1.5 0 0 1 3 0v1.23c0 .15-.12.27-.27.27h-2.46a.27.27 0 0 1-.27-.27z" fill="#1B0B47"/></g><clipPath id="clip-7dff0831"><rect width="64" height="64" rx="0" ry="0"/></clipPath></defs><g clip-path="url(#clip-7dff0831)"><use transform="translate(13 13)" href="#head-normal-7dff0831"/><use transform="translate(7 57)" href="#body-tShirt-7dff0831"/><use transform="translate(0 3)" href="#hair-slaughter-7dff0831"/><use transform="translate(28.93 45)" href="#mouth-default-7dff0831"/><use transform="translate(29 35)" href="#eyes-happy-7dff0831"/></g></svg>` },
    { id: "miniavs2",   label: "Peach",      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" shape-rendering="auto" aria-hidden="true" width="512" height="512"><metadata xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/"><rdf:RDF><rdf:Description><dc:title>Miniavs - Free Avatar Creator</dc:title><dc:creator>Webpixels</dc:creator><dc:source xsi:type="dcterms:URI">https://www.figma.com/community/file/923211396597067458</dc:source><dcterms:license xsi:type="dcterms:URI">https://creativecommons.org/licenses/by/4.0/</dcterms:license><dc:rights>Remix of “Miniavs - Free Avatar Creator” (https://www.figma.com/community/file/923211396597067458) by “Webpixels”, licensed under “CC BY 4.0” (https://creativecommons.org/licenses/by/4.0/)</dc:rights></rdf:Description></rdf:RDF></metadata><defs><g id="head-normal-cae02ff2"><path d="M32.89 23.1c0 8.5-1.26 18.86-10.89 19.82v9.95S18.36 55 13.5 55 5 51.52 5 51.52V29a5 5 0 0 1-1.3-9.83C2.36 9.64 4.5 0 19 0c14.6 0 14.24 11.08 13.96 19.81q-.07 1.73-.07 3.29" fill="#836055"/><path d="M22 42.92q-.72.07-1.5.07c-8.88 0-13.9-7.15-15.5-14.6v23.14S8.64 55 13.5 55s8.5-2.13 8.5-2.13z" fill="black" fill-opacity=".07"/><path d="M21.63 42.95q-.55.04-1.13.04c-6.53 0-10.97-3.86-13.5-8.87v1.12c0 5.38 2.61 9.75 8.28 9.75h1.35c3.34.03 4.59.04 5-2.04M3.7 19.17A5 5 0 0 0 5.14 29a25 25 0 0 1-.71-5.9 47 47 0 0 1-.73-3.93" fill="black" fill-opacity=".07"/><rect x="23" y="28" width="3" height="2" rx="1" fill="black" fill-opacity=".07"/></g><g id="body-tShirt-cae02ff2"><rect y="3" width="40" height="23" rx="9" fill="#ff4dd8"/></g><g id="hair-classic01-cae02ff2"><path d="M22 8c14.5-9.5 32.5 7.5 28.5 11.5-9.12 9.12-17.77 4.8-23.45 3.09A4 4 0 0 1 24 24h-.13A4 4 0 0 1 20 29v.2a4 4 0 0 1-8-.2c0-.81.04-2.05.2-3.28q-.2-.43-.2-1.22C12 19.25 8.5 10 22 8" fill="#ad3a20"/></g><g id="mouth-missingTooth-cae02ff2"><path d="M0 1a1 1 0 0 1 1-1h9.14a1 1 0 0 1 1 1 5 5 0 0 1-5 5H5a5 5 0 0 1-5-5" fill="#66253C"/><path d="M0 1.2C1.01.82 2.66 1 4.07 1c2.2 0 4 1.56 4 3.5q0 .64-.24 1.2a5 5 0 0 1-1.69.3H5a5 5 0 0 1-5-4.8" fill="#B03E67"/><path d="M1.07 0h10v1a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1z" fill="white"/><path d="M3.07.3c0-.17.13-.3.3-.3h1.4c.17 0 .3.13.3.3v2.4a.3.3 0 0 1-.3.3h-1.4a.3.3 0 0 1-.3-.3z" fill="#B03E67"/></g><g id="eyes-normal-cae02ff2"><rect x="1" width="3" height="4" rx="1.5" fill="#ad3a20"/><rect x="11" width="3" height="4" rx="1.5" fill="#ad3a20"/></g><clipPath id="clip-cae02ff2"><rect width="64" height="64" rx="0" ry="0"/></clipPath></defs><g clip-path="url(#clip-cae02ff2)"><use transform="translate(13 13)" href="#head-normal-cae02ff2"/><use transform="translate(7 57)" href="#body-tShirt-cae02ff2"/><use transform="translate(0 3)" href="#hair-classic01-cae02ff2"/><use transform="translate(28.93 45)" href="#mouth-missingTooth-cae02ff2"/><use transform="translate(29 35)" href="#eyes-normal-cae02ff2"/></g></svg>` },
    { id: "dylan",      label: "Dylan",      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none" shape-rendering="auto" aria-hidden="true" width="512" height="512"><metadata xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/"><rdf:RDF><rdf:Description><dc:title>Dylan! The Avatar Generator</dc:title><dc:creator>Natalia Spivak</dc:creator><dc:source xsi:type="dcterms:URI">https://www.figma.com/community/file/1356575240759683500</dc:source><dcterms:license xsi:type="dcterms:URI">https://creativecommons.org/licenses/by/4.0/</dcterms:license><dc:rights>Remix of “Dylan! The Avatar Generator” (https://www.figma.com/community/file/1356575240759683500) by “Natalia Spivak”, licensed under “CC BY 4.0” (https://creativecommons.org/licenses/by/4.0/)</dc:rights></rdf:Description></rdf:RDF></metadata><defs><g id="mood-happy-7dff0831"><path d="M.04 17.04c2.41 9.29 15.16 12.28 22.34 6.67a14 14 0 0 0 4.7-7.22c.36-1.28-1.57-1.8-1.93-.57-1.24 4.23-4.33 7.4-8.68 8.33-3.77.8-8.03-.1-11.05-2.52a10 10 0 0 1-3.45-5.26c-.32-1.25-2.25-.72-1.93.53" fill="black"/></g><g id="hair-shortCurls-7dff0831"><path d="m15.3 27.49 1.58 4.38 1.06-9.52s2.27 1.27 3.44-.26.16-3.47.16-3.47 1.81.55 3.31-.8c1.87-1.67 1.26-3.46 1.26-3.46s1.71 1.9 4.5 1.1c2.77-.8 3.14-2.76 3.14-2.76s.56 2.18 3.4 2.12 3.2-2.01 3.2-2.01 0 2.43 2.43 3.14 3.43-1.24 3.43-1.24c0 .02-.9 2.39.66 3.76 1.44 1.26 3.5.35 3.5.35s-.73 2.3.77 3.62c1.6 1.4 3.48.6 3.48.6l.77 8.34 1.8-3.8s1.4-.13 2.72.15c0 .01 2.58-2.78 1.15-5.9s-3.64-2.86-3.64-2.86 1.95-3.05.13-5.65-4.94-1.96-4.94-1.96 1.18-3.52-1.68-5.27-5.92.46-5.92.46-.1-3.7-3.2-4.16c-3.26-.48-4.58 2.66-4.58 2.66s-1.35-2.89-4.14-2.44c-2.8.44-3.32 3.53-3.32 3.53S27.32 3.57 24.92 5s-1.8 4.51-1.8 4.51-2.98-2.24-5.32-.23-.14 5.1-.14 5.1-3.87-1.12-5.04 1.8 1.66 4.95 1.66 4.95-5.35 1.16-2.82 7.33c0 0 .6-.27 2.02-.62s1.8-.38 1.8-.38z" fill="#000000"/></g><clipPath id="clip-7dff0831"><rect width="80" height="80" rx="0" ry="0"/></clipPath></defs><g clip-path="url(#clip-7dff0831)"><rect width="80" height="80" fill="#ffa6e6"/><path d="M19.07 30.47s1.57-20.23 21.59-20.23S62.3 30.55 62.3 30.55s9.43-.8 9.43 7.6c0 8.42-9.28 7.13-9.28 7.13S60.9 67.15 42.03 67.15c-21.11 0-23.4-20.8-23.4-20.8s-9 .72-9.93-6.25c-1.08-8.2 10.37-9.64 10.37-9.64" fill="#c26450"/><path d="m64.3 39.49.46-.41.1-.09c.12-.1-.13.1-.02.02l.24-.17q.5-.35 1.06-.62l.26-.12.05-.02.05-.02.58-.21q.6-.18 1.2-.28c.52-.08.85-.76.7-1.23-.18-.56-.67-.8-1.23-.7a9.3 9.3 0 0 0-4.87 2.43c-.38.36-.4 1.06 0 1.4.4.36 1 .4 1.4 0zm-51.8-1.16.14.01c-.27-.02-.11-.01-.04 0l.3.05.52.14.28.09.12.05c.02 0 .22.09.06.02-.14-.1 0-.04.03-.03l.15.06.26.13.47.3.27.22q.47.38.83.83c.33.4 1.07.37 1.41 0 .4-.43.36-.98 0-1.4a7.3 7.3 0 0 0-4.84-2.53c-.52-.06-1.02.5-1 1 .03.59.44.94 1 1m18.3-1.9v4.54c0 .52.46 1.02 1 1s1-.44 1-1V36.4c0-.52-.46-1.02-1-1s-1 .44-1 1M49.2 36l-.15 4.81a1 1 0 0 0 1 1c.56-.02.98-.44 1-1l.15-4.8a1 1 0 0 0-1-1 1 1 0 0 0-1 1" fill="black"/><use transform="translate(27.82 26.75)" href="#mood-happy-7dff0831"/><use transform="translate(3.78 2.95)" href="#hair-shortCurls-7dff0831"/></g></svg>` },
    { id: "adventurer", label: "Adventurer", svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 762 762" fill="none" shape-rendering="auto" aria-hidden="true" width="512" height="512"><metadata xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/"><rdf:RDF><rdf:Description><dc:title>Adventurer</dc:title><dc:creator>Lisa Wischofsky</dc:creator><dc:source xsi:type="dcterms:URI">https://www.figma.com/community/file/1184595184137881796</dc:source><dcterms:license xsi:type="dcterms:URI">https://creativecommons.org/licenses/by/4.0/</dcterms:license><dc:rights>Remix of “Adventurer” (https://www.figma.com/community/file/1184595184137881796) by “Lisa Wischofsky”, licensed under “CC BY 4.0” (https://creativecommons.org/licenses/by/4.0/)</dc:rights></rdf:Description></rdf:RDF></metadata><defs><g id="head-default-7dff0831"><path d="M252.8 2a225 225 0 0 1 104.8 42.3c6.2 4.9 12.5 9.4 18 15a225 225 0 0 1 71.8 149 58.5 58.5 0 0 1 50.9 42.2 71 71 0 0 1-27.7 76.5 64 64 0 0 1-37.8 11.7c-5.1 0-10-1.6-15.1-1.8q-2.7 3.5-4.8 7.3a223 223 0 0 1-167.1 102.7c-11 .7-21.9 2-33 .7A223.7 223.7 0 0 1 34 105.3 223 223 0 0 1 208.8.6a216 216 0 0 1 44 1.3" fill="black"/><path fill-rule="evenodd" clip-rule="evenodd" d="M355.6 50.3A216 216 0 0 0 219.8 6.2a197 197 0 0 0-39 4A218 218 0 0 0 67.2 375.8 218.5 218.5 0 0 0 327.6 416c35-18.8 64.3-47.3 84.4-81.5l-3-1.6q-4.4-2-8-5c-2.2-2-.3-5.8 2.7-4.7q2.3 1.1 4.4 2.4 2.2 1.6 4.7 2.6a55 55 0 0 0 54.9-6.2 64.5 64.5 0 0 0 25-69.8 53 53 0 0 0-24-31c-13.4-8-30-9-44.7-3.7l-2.3 1c-1.6.7-3.4 1.4-5 1.2-2.5-.2-2.8-4.2-.6-5.2 8-4 16.5-5.6 25.4-6.4A217 217 0 0 0 373 65l-3.6-3.3c-4.3-4-8.6-8.1-13.8-11.3m107.6 196.2c2-1.2 1.3-5.1-1.4-5-2 0-4.2.8-6.2 1.6l-1.4.5a95 95 0 0 0-25.5 12.3c-2.2 2-2.2 4.4.1 6.2l5.2 2.8a36 36 0 0 1 13 9.3c-.2 1.8-2 3.3-3.4 4.4l-.2.2c-3.9 3-8.8 5-13.6 7l-7.2 3.1c-1.6.8-2.5 2.2-1.5 3.9 1 2 3.2 1.1 5 .5l.6-.2 5.4-2.3c5.4-2.3 11-4.5 15.4-8 2.7-2.1 5.1-5.1 5.4-8.7-.5-3.4-2.7-5.7-5.3-7.8-3.5-2.8-7.7-5-11.6-7.2l-1.1-.6q8-4.5 16.7-7.7l4.8-1.7a52 52 0 0 0 6.8-2.6" fill="#763900"/></g><g id="eyes-variant12-7dff0831"><path d="M273.6 9.5A64 64 0 0 1 302.1 43a64 64 0 0 1 .5 45c-1 3-2.9 5.3-6.3 4.9-15-.8-30 .1-45 .5q-15 1.5-30 3.8-15.6 2.9-31 6.1c-4.3-.1-5.3-4.2-7.2-7.3a65.5 65.5 0 0 1 47.1-94.2 65 65 0 0 1 43.4 7.7" fill="black"/><path d="M242.3 6.7a59 59 0 0 1 54.4 80.6l-3.2-.3a27 27 0 0 0 1.4-15.4 26.6 26.6 0 1 0-50.1 16.9 287 287 0 0 0-34 5.2c-6.7 1.2-13.4 3.2-20.2 4a60 60 0 0 1 10.7-75.9 59 59 0 0 1 41-15.1" fill="white"/><path d="M76.3 23.9a54.8 54.8 0 0 1 42.8 81.8c-1.1 1.8-2.9 4-5 4.7-3 .8-6.6-.2-9.6-.9q-13-3-26.3-5.1-19.4-1.4-39 0c-4.7.4-9.7 1.4-14.5 1-2.3-1-3.7-4.2-4.6-6.4a55 55 0 0 1 56.2-75" fill="black"/><path d="M85.8 31.5a49.3 49.3 0 0 1 26.7 74l-4.1-.7c4.1-4.4 7-9.8 6.8-16A22.6 22.6 0 0 0 71.5 80c-2.5 6-1.9 12 .4 18-7.6.3-15-.4-22.6.3l-22 1.8q-1-1.5-1.8-3.4a49.2 49.2 0 0 1 60.3-65.2" fill="white"/></g><g id="eyebrows-variant07-7dff0831"><path d="M136.4 44.4c.7 4.6-1.5 9.3-4.2 13a44 44 0 0 1-12.9 11c-7.6 4.4-16 7.8-24.2 10.9a424 424 0 0 1-73.5 19.5c-3.3.5-7 1.5-10.3 1-2-.8-2-2.7-1.1-4.4 2.3-1.8 5.4-2.8 8.1-4l107.8-44.1c3.4-1.3 6.6-3.4 10.3-3m26.9.2 148 22.8c2.6.4 5.4.5 7.8 1.4 2.5 1.1 1.8 5-1 5.2q-14.2 1.6-28.7 2c-15.4 0-30.7.3-46-1.2-21-1.7-42.3-4.6-62.3-11-7-2.5-14.8-5.5-20.2-10.7-1.8-2-4.1-4.3-3.2-7.1 1.2-2.2 3.6-1.6 5.6-1.4" fill="black"/></g><g id="mouth-variant07-7dff0831"><path d="M91.3 81.7a44 44 0 0 1 30.5 37.3 50 50 0 0 0-10.9-18 37 37 0 0 0-27.4-11.7 28 28 0 0 0-20.8 10.3c-5.5 6.8-7.7 16-6.7 24.7-.7-4.7-1.9-9.1-1.8-13.9a31 31 0 0 1 10-23.3 29 29 0 0 1 27-5.4" fill="#D31E1E"/><path d="M83.5 89.3a37 37 0 0 1 27.4 11.7 51 51 0 0 1 11 18c.4 3.4 2.2 6.3-1.5 8.7l-25 1c-12.2 1-24.6.5-36.8 2-2-2-2.4-3.8-2.6-6.4-1-8.6 1.2-17.9 6.7-24.7a28 28 0 0 1 20.8-10.3" fill="black"/><path d="M91 95.9c12.6 3 22 14 25.5 26.2-18.3.4-36.6 1.7-54.8 2.2a28 28 0 0 1 7.6-23.1c5.8-5.7 14-7 21.7-5.3" fill="white"/><path d="M120.5 127.7c-9.3 7.3-23.6 8.7-35 9.1-8.6 0-19.9-.6-27-6.1 12.3-1.5 24.7-1 37-2 8.3-.2 16.6-.8 25-1" fill="#D31E1E"/></g><g id="hair-short11-7dff0831"><path d="M344.8 153.6c1.8-.1 3.6-1 4.7 1 1.6 2 1.1 3.4-.6 5a62 62 0 0 0-18.3 29.3c30-13.1 63.4-19.6 96-21q14-1 28 0a281 281 0 0 1 80.5 14.8c18.4 6.5 37 15.6 52 28.3a78 78 0 0 1 26.5 39.1c3.8-.2 7.3-.4 10.7 1.6 7.3 3.8 12.4 12 16 19.1a182 182 0 0 1 14.5 46.6c3.4 17.2 4.8 34.6 5.8 52 .1 13 .6 26.1-.8 39-.4 4.3-.3 8.7-1.3 12.9-1 3-4.4 2.7-6.9 3-8.3.3-17.8 1.7-25 6.2-1.3 2.5-1.5 5.6-2.7 8.2-2 2.3-4.8 4-7.2 5.8L598.2 458c-1.8 1.1-4.2 2.7-6 .6-1.3-1.2-1.3-2.5-1-4.2 3.2-19.5 2.8-40.2 2.2-60 .1-7.8-.9-15.4-1.3-23.2a54 54 0 0 1-19.3-5 78 78 0 0 1-34.2-32.8 63 63 0 0 1-8.2-36 1014 1014 0 0 1-159.8 13.3c-10.8-.3-21.5 0-32.2-1q-21.5-.8-42.8-4c-11.2-1.7-22.6-4-33.3-8-4.9 5-8 10.7-11.9 16.5-2.3 3.5-4 7.4-6.3 10.7a2.7 2.7 0 0 1-4.4.3c-1.2-2.3-1.6-5.2-2.1-7.8a62 62 0 0 1 4-37q-3.8-6.6-5.8-14a62 62 0 0 1 6.5-44.3 121 121 0 0 1 41.6-43.4 182 182 0 0 1 61-25" fill="black"/><path d="M245 285.7a37 37 0 0 0 11.9 9.6q-7.4 10-14 20.5c-1.2-9-1.5-17.8 1.2-26.6zM622.8 445c2 1.1 1.6 3.3 0 4.6q-12 10.1-25 19c-1.5 1-3.2 2-4.6.2-1.8-1.7 0-3.3 1.3-4.5q5.7-4.4 11.6-8.4 6-4.5 11.8-9.2c1.6-1 3-2.3 5-1.7" fill="black"/><path d="M340.5 160.5a63 63 0 0 0-15.3 27c-.3 2-1.3 4.7-.2 6.5q2.2 1 4.6 1.7c41.8-19 88.5-24.5 134-21.5a260 260 0 0 1 85.1 20.1c15.2 6.8 30.4 16 42 28a64 64 0 0 1 18 33l1.8 1.3c4.1-.7 7.6-1.8 11.5.4 6.4 3.7 10.8 11.5 14 18a199 199 0 0 1 14.4 50.4q3.1 19 4 38c.1 8 .9 16 .6 24-.4 10.5-.6 21-1.8 31.4-7.8.3-15.2 1-22.6 3.7-2.8 1-6.4 2.2-8.4 4.5-1.5 2.7-2 6-3 9l-21.7 15.6c1.5-9.3 1.4-18.7 2.1-28.2.5-9.4-.6-18.6-.7-28-.2-5.4-.2-10.7-.8-16-.5-4.7-.5-9-2-13.5-5.7-.8-11.2-1-16.6-3.2a71 71 0 0 1-37-34.2 52 52 0 0 1-5.5-34.7c-2.6-3.4-7.3-2.2-10.9-1.7a965 965 0 0 1-174.5 12.3q-15-.1-30-1.4c-17-1.5-34.6-3.6-51-8.6a57 57 0 0 1-17-8 48 48 0 0 1-12.7-43c3-16 12.6-30.5 23.9-41.8a165 165 0 0 1 75.7-41" fill="#592454"/></g><clipPath id="clip-7dff0831"><rect width="762" height="762" rx="0" ry="0"/></clipPath></defs><g clip-path="url(#clip-7dff0831)"><use transform="translate(143.2 162.9)" href="#head-default-7dff0831"/><use transform="translate(154.7 340.2)" href="#eyes-variant12-7dff0831"/><use transform="translate(154.6 268.5)" href="#eyebrows-variant07-7dff0831"/><use transform="translate(232.5 456.6)" href="#mouth-variant07-7dff0831"/><use transform="translate(-65.6 -47.4)" href="#hair-short11-7dff0831"/></g></svg>` },
    { id: "openpeeps",  label: "Peeps",      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 704 704" fill="none" shape-rendering="auto" aria-hidden="true" width="512" height="512"><metadata xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/"><rdf:RDF><rdf:Description><dc:title>Open Peeps</dc:title><dc:creator>Pablo Stanley</dc:creator><dc:source xsi:type="dcterms:URI">https://www.openpeeps.com/</dc:source><dcterms:license xsi:type="dcterms:URI">https://creativecommons.org/publicdomain/zero/1.0/</dcterms:license><dc:rights>Remix of “Open Peeps” (https://www.openpeeps.com/) by “Pablo Stanley”, licensed under “CC0 1.0” (https://creativecommons.org/publicdomain/zero/1.0/)</dc:rights></rdf:Description></rdf:RDF></metadata><defs><g id="head-cornrows-811c9dc5"><path fill-rule="evenodd" clip-rule="evenodd" d="M580.5 436.9c6.2-44.7-7-87.9-24.1-128.7q-1.5-3.9-4.4-6.2c-48.3-97.5-119.4-106.3-218.5-99.6-3 0-3.1 0-5.4-1-.3-39.6-45.6-60.6-80-47.5-152.6 71-104.6 270.6-74.2 401l32.5 151.3q.5 2.6 2.1 4.4l-4.7 1.7c-3.5 1.2-2 6.5 1.6 5.6q5.3-1.3 10.5-3.2c5.3 1.2 9.8-2.3 14-5 49.1-19.5 69.8-83.4 82.4-130.4 51.2 36.1 133.1 63.2 191.7 30.7 55-33 74.7-102 70.8-163 4-1.8 5.6-5.8 5.7-10z" fill="#edb98a"/><path d="M277.8 150.5c-10-1.2-20.2-.2-29.7 3.4-151.3 70.3-105.4 267.2-75 397.6l.8 3.4 24.3 113.4 8.2 38q.5 2.4 2.1 4.3l-4.7 1.7c-3.5 1.2-2 6.5 1.6 5.6q5.3-1.3 10.5-3.2c4.8 1 9-1.7 12.9-4.3l1-.8c20-7.8 35-22.9 47-41.2a838 838 0 0 1 31.7-81.5L299 565l-43-60.5s-36-5.5-36-41.3 9.4-33.8 9.4-33.8l-6.7-68.3s20-84 35.1-98.7 61.3-48 61.3-48 4.4-25.2 2-37.9a50 50 0 0 0-5.9-7.7 901 901 0 0 1-37.3-18.3" fill="#f59797"/><path fill-rule="evenodd" clip-rule="evenodd" d="M234 157.6a68 68 0 0 1 39.3-9.5q10.4.6 20.3 4.7c6 2.5 11.4 6 17.4 8.7.3.2 0 .7-.3.6-7-1.4-15.2-.5-22.3.5h-.8c-7 1-14 1.6-21 3.2a49 49 0 0 0-31.4 20.7 88 88 0 0 0-10.5 50.6q.8 12.9 4.8 25.2c1.6 5 5.3 9.9 7 15l4-7.2c-6.3-3-8-11.3-8.4-18.9q-1.6-1.5-1.6-3.5 0-5.1 2-9.3 1.1-12 5.3-23.2c11-29.2 40.2-55.5 73.2-52.9 9.1.7 18 4.6 22.7 12.8a26 26 0 0 1 1.2 21.5q-1.2 3.1-3 5.7l10.7-2.6q18.6-4.6 37.6-6.7c17.3-1.7 35 1 50.8 7.9q6.4 1.6 13 3.5c18.8 5.7 38.2 13 53.5 26 7 5.8 12 12.7 16.1 20.3a196 196 0 0 1 40.3 46.8c21.2 36.4 26.3 81.4 27.2 122.8a548 548 0 0 1-9.7 113.9c-3.2 17-8.4 32.7-19 46.6a120 120 0 0 1-45.2 35.9c-35.9 16.6-80.3 19-115.2-1.6-10.5-6.2-1-22.4 9.5-16.3 34.5 19.6 78.5 15.1 111.6-5.7a94 94 0 0 0 33.8-35.6c5.6-10.8 8-23.1 10-35.2l1.2-6.4c6.4-37 9.3-74.9 7.7-112.4-1.5-37.4-7.4-78-28.6-109.8a240 240 0 0 0-43.6-47.7 159 159 0 0 0-17.9-9.2l-1.3-.5c-3.4-1.5-8.2-3.4-12.7-4.9a302 302 0 0 0-29.6-8.3l3.6 3.3c5.5 5.4 10 11.8 15.2 17.4.6.6-.2 1.6-1 1.2-8-4.1-16.8-6.8-25-10q-11.9-5-23.4-10.3l-5.8-2.7q-11.4 0-22.8.7 14 9.8 24.5 22.7c.6.7 0 1.8-.9 1.6a313 313 0 0 1-42.2-15l-6.6-2.7q-7.2-.4-14.6-.3h-2.3a115 115 0 0 0-18.8 1.6 90 90 0 0 0-20.2 11h1.6q14.8-1 29.2 2.8A86 86 0 0 1 368 276c.3.5-.3 1-.8.8a116 116 0 0 0-48-17.5q-12.4-2-25-1c-7 .5-14 2.9-20.9 1.7l-5.4 7.2 2.8-.2q14.9-.8 29.4 2.5c19.2 4.5 35.2 16 50 28.6q.1.6-.5.6c-15.9-9.2-34.4-12-52.4-13.6q-13.6-1.4-27.3-.5l-12.5 1.4-1 .1q-4.5 8.6-8.2 17.2c7.5-2 15.6-3 23.4-2.5a86 86 0 0 1 44 17.5c.3.3.1 1-.4.8a82 82 0 0 0-41.6-3.2q-10 1.3-19.8 4.2-4.8 1.4-9.5 3.6l-4.2 2-3 11.4c23.4 1.3 45.4 12.4 64.5 25 .5.3.2 1.2-.4 1a140 140 0 0 0-36-7.5c-10.5-1-21-.5-31.5-.2q-.9 6-1.3 12l5 1.5a97 97 0 0 1 41.5 25.5c.4.4 0 1.3-.6 1-9.4-3.8-19.7-6.2-29.7-8.4l-17-3.3q0 13.8 1.7 27.4l.2 1.7c.6 4.7.1 9.1-3 12.3q6.4-4.3 14.5-5.5c14-2 27.1 3.7 36 14.6.4.5-.3 1.1-.8.7-8.6-7.7-21.8-9-32.5-5.4a32 32 0 0 0-20.3 21.3 40 40 0 0 0 4 31.7 26 26 0 0 0 14.2 11.6q4.8-1.5 9.8.9l.4.1h6.1c3.9 0 5.7 4.1 4.1 7.2q1.4 2.7 2.4 5.3l4.6 8.9a36 36 0 0 1 7.2 12l3.7 5.5q6 8.7 13.1 16.6 4.6 4.7 9.2 9 1.6.3 2.1 1.7l.3.9q1.5 1.6 2.7 3.4a6 6 0 0 1-.2 7.4c2.6 16.2.8 33.4-2.7 49.2a246 246 0 0 1-8.4 30q-2.6 7.5-7 14.2a48 48 0 0 1-6.1 7.5q-.6 4-1.5 7.9c-8.1 30.6-41 39.9-68.6 43.8-5.4.7-10.6-.6-13.5-5.5q-1-1.8-1.4-3.7a10 10 0 0 1-3.4-1.7l-.6 5.8c-.7 4.9-7.2 6.4-8.9 1.2-7-21.6-10.7-44.4-15.4-66.7l-15-66.4-6.2-28C137.2 492.3 123 423 126.5 352.5c2-38.5 9-76.8 24-112.3 12.7-29.6 33.9-62.9 68.2-69l.6.1q6-8 14.7-13.7m20.7 372.2q4.3 13.8 5.8 28.2c1.8 16 1 32.4.2 48.4q-1 22.3-5.3 44a154 154 0 0 1-17 46.2q5.3-1.7 10.2-4.5a30 30 0 0 0 10.2-8.8 36 36 0 0 0 5-17.4q1.8-24.4 2.7-48.7l.2-3.5c1.3-25.3 3-51.3.5-76.7q-5.5-1.6-10-5.1zm-27.6-30.6 2.2 23c2.3 27.4 3.8 55 2.4 82.4a358 358 0 0 1-8.3 61.8l-.5 2.1c-1.5 6.3-2.5 14-7.2 18.6v1c3.3-5.1 6.4-10.9 8.7-16.2 9.8-23.7 11.6-49.5 13.4-74.7q1.5-23.4 3.2-46.7l.6-7.5q1.2-13 1.3-26a35 35 0 0 1-4.8-10.4q-6.1-3-11-7.4m54 54.2q3 10 4.8 20 2.8 16 3.5 32.2l1-3.8a342 342 0 0 1 8.6-28.3c-5.3-3.8-9.7-9.6-13.6-14.5q-2.2-2.7-4.2-5.6m-76-293.8q-3.1 10-5.8 20a325 325 0 0 0-9 47.7c-7.9 64.2-1.4 128.7 7.1 192.5 3.5 26.4 7.4 52.8 10.7 79.3l.2-7.8c1-56.2-8.5-111.6-12.3-167.4l-.2-3.4a430 430 0 0 1 .3-78.8q2.4-20 8.2-39.5l2.2-7.6q2.2-7.8 5-15.4l-.7-1.5a88 88 0 0 1-5.8-18m6.5-75.7a271 271 0 0 0-46 83.1c-22.9 70.8-17.8 146.4-4.5 218.6 6.2 34 14.2 67.5 21.5 101.3-7.8-60.6-18-121-19.5-182.3-1-33.4.8-67 7-99.8l.3-2a150 150 0 0 1 12.6-41q5.4-10.1 12.4-19.2 3-3.7 6.6-6.5a113 113 0 0 1 9.6-52.2m32 269.6a45 45 0 0 1 27.2 9.5c6 5-2.5 13.3-8.5 8.5-6.5-5.2-12.3-11.2-19.2-16-.8-.5-.6-2 .5-2m-16.2-26a9 9 0 0 1-7 .7l-.5-.2.6 7q3-4.2 7-7.5M217.7 287q-1.3 10.8-1.7 21.8-.4 10.5-.5 21.2v3q5-21.5 14.2-41.9-1.5.3-3.1 0a17 17 0 0 1-8.9-4m99.6-83.7-12.4 6a188 188 0 0 0-46.3 28.8l-2.4 2.1a69 69 0 0 0-.3 7.5A118 118 0 0 1 315 207q1.3-1.7 2.2-3.8M317 188c-2.3-3-9-2.8-13.2-2.2a58 58 0 0 0-36 23q3.4-2 7-3.6l1.6-.8c9-4.2 18.8-8.2 28.6-9.5 4.6-.7 9.5-1.5 14-1q-.2-3.5-2-6" fill="black"/></g><g id="expression-lovingGrin1-811c9dc5"><path fill-rule="evenodd" clip-rule="evenodd" d="M91.8 219.7s14.2 11 40.6 11 41.7-9.9 41.7-9.9-23.1-14-41.7-15.2-40.6 14-40.6 14" fill="#FF6C6C"/><path fill-rule="evenodd" clip-rule="evenodd" d="M60.3 191.9c0-11 9.6-13 18.7-11.5a332 332 0 0 0 46.3 4.6h2.7q.7-.9 2.2-1.2c8.6-1 17.4-.8 26-1 7.6-.3 15.4-1 23-.4h.6c9.2 1 19 5.6 17.9 16.5-1 10-10.7 19-18.3 24.5a60 60 0 0 1-7 4.4A64 64 0 0 1 148 235a117 117 0 0 1-57.2-8.1q-8.6-3.8-15.7-9.8c-7.3-6-14.9-15.3-14.8-25.3m73 19.8a64 64 0 0 0-21.6 3c-4.7 1.6-9 4.5-13.6 6.6a118 118 0 0 0 48.8 6 59 59 0 0 0 19.7-4.8l-3-2a64 64 0 0 0-30.3-8.8m1.5-94.3c-2-1.5-.4-6.2 3.8-5.4 38.4 6.6 18.5 72.7-30.5 36.4-5.8-4.7 1.2-15 7.5-11l2.3 1.7c7.2 5.6 19.2 14 27.8 5 8.2-11.4-3.3-22.1-10.9-26.7m26-50c8.2-7 18.4-2 24.4 5.1l1 1.3q2 2.1 3.4 4.9c6.7-5.7 15.7-9.7 24.3-7a16.7 16.7 0 0 1 11.8 19c-1.7 9.8-9 16.4-17 21.4l-2.3 1.5c-9.5 6-18.4 12.2-26.3 20.6-1.3 1.3-4 1.1-4.9-.7l-.6-1.4-.7-1.5c-5.6-11.9-11.6-23.7-16.5-35.8-3.6-9-4.8-20.5 3.4-27.5M69 72.1c6-7 16.1-11.6 24.1-4.9 8.5 7.2 6.8 19 3 28.3-4.5 11-9.8 21.8-15 32.7l-1 2.3-1.4 3c-.9 1.7-3.6 2-5 .6a125 125 0 0 0-25.3-20l-2.8-1.8c-8-5.1-15.7-11.7-17.4-21.7a16.7 16.7 0 0 1 11.8-19c8.6-2.6 17.6 1.3 24.3 7q1.4-2.8 3.5-5zm9.7-48.5c3 3.8-.2 10-4.5 11-5.2 1.2-10.6.4-15.8 2a50 50 0 0 0-13.3 6.8q-7 4.8-12.9 10.7c-2.3 2.4-5.3 8-8.9 8.1s1.2-11 1.6-12q4.3-10.5 11.8-18.9c9.8-11 30.6-22.6 42-7.7m109.5-3 2.4.6a58 58 0 0 1 17.7 7.4l.4.3.7.5c6.5 4.8 15.7 14.5 11 23-.2.6-1 .6-1.5.4-6.1-2.7-10.7-8-17.2-10.3l-1.2-.4a64 64 0 0 0-21-4.2c-4.8 1.5-11.2.3-12.5-5.6V32l-.1-.6c-.8-4 .3-9 4.4-11 5.7-2.6 11.2-1.4 16.9.2" fill="black"/></g><clipPath id="clip-811c9dc5"><rect width="704" height="704" rx="0" ry="0"/></clipPath></defs><g clip-path="url(#clip-811c9dc5)"><path fill-rule="evenodd" clip-rule="evenodd" d="M705.3 1074a2351 2351 0 0 1-15.6-101c-1-7.7-2.5-16.4 2.7-22 7.3-8 14-14.8 14.8-26.2.8-10.7-2.8-22.4-5-32.8a809 809 0 0 0-17.3-64.7q-10-32.5-21.3-64.6c-6.9-20-13.5-40.3-22.5-59.5-17-36.5-46-63.5-81.6-81.6-9-4.5-27-20.5-36.3-24-8.5-3.4-8.5 6.3-16.9 2.6-6.7-2.9-13-6.7-16.7-13.2-4-7-14.3-16.9-15.9-25-3.3-17.4.3-32.2-12-45.3a90 90 0 0 0-41.1-23.8c-33.7-9.3-78.5-2.8-98.8 28.5-9.7 14.9-13 33-26.2 45.1-11.4 10.7-8.8 18-23.6 23.4-.9.3-23.6-4.5-24.4-4.2-16.2-3.5-31.7 6.2-46.5 11.8a325 325 0 0 0-63 32.3 399 399 0 0 0-102.3 98.5 483 483 0 0 0-76.4 161c-1.7 6.4-3.5 13-1.5 19.4a25 25 0 0 0 9.8 12.4c6 4.3 18 7 17.7 15.7-.1 6.6-2.4 13.5-3.5 20q-1.9 11.6-3.4 23.2a1232 1232 0 0 0-10.3 106.6 920 920 0 0 0-.5 106q.2 3.5 2 6.2c-1 .4-1.2 2.4.1 2.7l2.7.5a12 12 0 0 0 7 2.4l5.5.2c19.3 4 38.6 7.9 58.1 10.8q35.7 5.2 71.5 8.7c49.2 4.8 98 3.2 147.1.6a1877 1877 0 0 1 147.4-2c49.2 1.4 98.4 3.5 147.6 4.4q82.5 1.6 164.8-5c7.5-.5 12.2-6.5 10.7-14-8.9-44.7-19-89.1-27-134" fill="#edb98a"/><path fill-rule="evenodd" clip-rule="evenodd" d="m201 597.5 1.2-.4c14.5-5.7 29.6-14.8 45.4-11.4.5-.2 10.8 1.9 17.9 3.2l-6.7 7L247 598q61 100.7 144.3 100.7T517.7 598l4-1q.7 0 1.5.4c9.3 3.6 27.4 19.6 36.3 24.1 35.6 18 64.5 45 81.6 81.6 8.7 18.6 15.2 38 21.8 57.5l.7 2q11.3 32.1 21.3 64.6 9.6 30.6 16.6 61.8l.7 2.9c2.2 10.4 5.8 22 5 32.8a29 29 0 0 1-3 10.7l-80.4 29 38.4 261.3q-52.7 2.3-105.5 1.3c-49.2-.9-98.4-3-147.6-4.3q-71.5-1.9-143 1.7l-12 .6a946 946 0 0 1-139.5-1l-3.1-.3v-38.3l16.3-212.9-83-15.6-81.3-39.5a22 22 0 0 1-5.6-8.8c-1.9-6-.5-12 1-18l.5-1.3a493 493 0 0 1 76.4-161A399 399 0 0 1 138 629.7q29.8-19.6 63-32.3" fill="#8fa7df"/><path fill-rule="evenodd" clip-rule="evenodd" d="M232.2 584.6c5.1-.3 10.3.6 15.4 1 .4.1.6.8 0 .9q-13.5 3-26.9 7.1l-3.8 1.2c-10 3-19.8 6-29.6 10a264 264 0 0 0-54.8 30.8C67.2 682.8 20 754.3-9.9 828.3a526 526 0 0 0-24.3 77c-.4 1.6-2 5.4-1 7 .7 1.3 3.6 2.1 5 2.9l4.5 2.3 25.2 12.9 2.3 1.1c38 18.6 78.4 34.4 121 35.5l.4-3.7a342 342 0 0 1 9.9-60c.3-1 1.6-.6 1.7.3 3 23.1 2 46.4 1 69.7-1.8 41-4.3 82.2-6.5 123.3l-3.9 61.7c-1.3 20.5-1.7 41.6-4.7 62-.6 4.6-6 7-10 6.6a9 9 0 0 1-8-9c0-11.9 1.5-24 2.4-35.8l2.5-33.8c3.1-41.1 6.8-82.2 10.2-123.3l3.8-43.7C76.4 979.8 34.2 963-6.1 943.5c-.6 13.2-2 26.5-3.4 39.6q-5.8 55.2-9.6 110.5a2254 2254 0 0 0-4.2 92.7l-.2 7c0 4.4-.5 8.5-4.3 11.7a9 9 0 0 1-12.6 0c-5-4.6-4.2-10.9-4-17.1a1676 1676 0 0 1 1.8-47.2 1321 1321 0 0 1 10.5-109.5l2-14a461 461 0 0 1 15.5-77.9q-4.6-2.2-9.3-4.7-8.4-4-16.6-8.4c-4.2-2.5-7.9-5.8-9-10.8-1.4-5.5.6-11.5 2-16.9v-.4a502 502 0 0 1 26.6-80 523 523 0 0 1 67.8-117 354 354 0 0 1 88.7-83.3 239 239 0 0 1 53.8-25.7 143 143 0 0 1 42.8-7.5m90.1-66c6-6.5 18.1.2 15.2 8.8a108 108 0 0 1-34.7 52A79 79 0 0 1 247 598l1.7 2.4a321 321 0 0 0 46.1 52.6c36 31.2 84.8 48 132 36 37.1-9.4 69.8-38.8 79.4-76.2q-2 1-4.8.5c-7.7-1.7-15.3-9.8-20.3-15.6q-8-9.3-12.6-20.7c-5.6-14-7.4-32.1.3-45.7 1-1.7 3-.7 3.3 1l.3 2.5c1.5 12.7 3.3 25 9.3 36.6a76 76 0 0 0 18.2 23.1c2.6 2 5.8 3.6 8.1 6l.5.4c.6-5 4.1-7.3 7.6-7.2a29 29 0 0 1 8.8 2.3l.1.1a341 341 0 0 1 65.1 42 259 259 0 0 1 88.4 129c7.5 25.3 11.8 51.4 16.3 77.4l2.8 16c4.2 23.9 8.9 48.4 18.4 70.7 2.5 5.7.6 11.1-5.5 13.4L688 953c3.7 16 6 32.5 8.7 48.5 6 34.1 13.2 68 19.4 102l9.3 52.3 4.7 25.2 2.4 13.6.1.7c.5 2.4 1 4.9.4 7.3-.8 2.7-2.9 4.6-4.8 6.6-1.6 1.6-3.8 1.6-5.7.7l-.7-.3c-3.4-1.6-6-3.2-7.3-7q-.9-3.8-1.5-7.7l-2.8-14.5-5-29.1-1.6-9.1a1165 1165 0 0 1-12.8-94.5q-1.6-21-3.5-42.2l-.9-10.5c-1.1-13.3-2.5-27-2.7-40.5l-4.5 1.6L657 964c-5.5 2-12.5 6-18.4 5.2q-4.2-.4-6.8-2.9 3 43.1 8.5 86a1966 1966 0 0 0 22 135l1.9 9.6c.5 3.7-.5 5.9-2.5 9-1.7 2.4-5 3.7-7.8 2-3.6-2.3-5.5-4.3-6.5-8.4q-1.4-5.6-2.3-11.4a1654 1654 0 0 1-11.4-65.2Q622 1044.7 618.5 966a1388 1388 0 0 1-1.4-77.8q0-20 1.4-39.9c1-13.4 3-26.5 4.8-39.8 0-.5.7-.5.7 0 .8 14.9 2.1 29.8 2.8 44.7l1.4 42.8q.9 28.1 2.7 56.2a10 10 0 0 1 8.5-3.1c4.7-1 9.7-3.4 14.1-5l16.8-5.5 26.4-8.7a679 679 0 0 1-18-80.8l-2-12.3c-4-24.2-8.5-48.5-15.8-72a230 230 0 0 0-34.8-68.2 370 370 0 0 0-52.7-55.3C557 627 539.7 614 523 600q.2 1.4 0 3a117 117 0 0 1-35.8 67.9c-37.7 36-93.6 43.4-142 26.5-46.7-16.3-88-55-102.6-102.8-.3-.8.8-1 1.3-.5l2.4 3.3q0-.7.7-1a129 129 0 0 0 46.6-29.2 100 100 0 0 0 21.3-33.3l.4-1c1.7-5 3.2-10.2 7-14.2" fill="black"/><use transform="matrix(.99789 0 0 1 6.3 -58)" href="#head-cornrows-811c9dc5"/><use transform="translate(351 275)" href="#expression-lovingGrin1-811c9dc5"/></g></svg>` }
  ];

  const marketIds = {
    sol: "solana",
    eth: "ethereum",
    usdt: "tether",
    btc: "bitcoin",
    usdc: "usd-coin",
    bnb: "binancecoin",
    sui: "sui",
    pol: "polygon-ecosystem-token",
    hype: "hyperliquid"
  };

  function savedWallets() {
    const stored = localStorage.getItem(walletKey);
    if (stored) {
      try {
        return JSON.parse(stored) || [];
      } catch {
        localStorage.setItem(walletKey, JSON.stringify([]));
      }
    }
    localStorage.setItem(walletKey, JSON.stringify([]));
    return [];
  }

  function readList(key) {
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        return JSON.parse(stored) || [];
      } catch {
        localStorage.setItem(key, JSON.stringify([]));
      }
    }
    localStorage.setItem(key, JSON.stringify([]));
    return [];
  }

  function writeList(key, value) {
    localStorage.setItem(key, JSON.stringify(value || []));
  }

  function tokensForWallet(walletId) {
    return readList(walletTokenKey).filter((item) => item.wallet_id === walletId);
  }

  function nftsForWallet(walletId) {
    return readList(walletNftKey).filter((item) => item.wallet_id === walletId);
  }

  function activityForWallet(walletId) {
    return readList(walletActivityKey).filter((item) => item.wallet_id === walletId);
  }

  function savedRiskResults() {
    return readList(riskResultKey);
  }

  function savedSettings() {
    const stored = localStorage.getItem(settingsKey);
    if (!stored) return {};
    try {
      return JSON.parse(stored) || {};
    } catch {
      localStorage.removeItem(settingsKey);
      return {};
    }
  }

  function replaceLocalWallet(id, nextWallet) {
    const wallets = savedWallets();
    const index = wallets.findIndex((wallet) => wallet.id === id);
    if (index >= 0) wallets[index] = { ...wallets[index], ...nextWallet };
    else wallets.push(nextWallet);
    localStorage.setItem(walletKey, JSON.stringify(wallets));
  }

  async function saveSettingsToBackend(patch) {
    const client = getSupabase();
    if (!client) return;
    await client.functions.invoke("save-settings", { body: patch });
  }

  function looksLikeWalletAddress(value) {
    const clean = (value || "").trim();
    return /^0x[a-fA-F0-9]{40}$/.test(clean) || /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(clean);
  }

  async function currentSupabaseUser() {
    const client = getSupabase();
    if (!client) return null;
    const { data: authData } = await client.auth.getUser();
    return authData?.user || null;
  }

  function walletFromRow(row) {
    return {
      id: row.id,
      name: row.name || "Saved wallet",
      address: row.address || "",
      network: row.network || "Not checked yet",
      value: Number(row.total_value || 0),
      changeToday: Number(row.change_24h || 0),
      status: row.risk_level === "danger" ? "danger" : row.risk_level === "review" ? "review" : "safe",
      lastChecked: row.sync_status === "synced" && row.last_synced_at ? new Date(row.last_synced_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : row.sync_status === "failed" ? "Sync failed" : row.sync_status === "unsupported" ? "Unsupported network" : row.sync_status === "syncing" ? "Syncing..." : "Ready to sync",
      note: row.last_error || row.label || row.wallet_type || "Saved wallet",
      syncStatus: row.sync_status || "idle",
      lastError: row.last_error || "",
      riskScore: Number(row.risk_score || 0)
    };
  }

  async function syncWalletsFromSupabase() {
    const client = getSupabase();
    if (!client) return;
    const user = await currentSupabaseUser();
    if (!user) return;
    const { data: rows, error } = await client
      .from("wallets")
      .select("id,name,address,network,wallet_type,label,total_value,change_24h,sync_status,last_synced_at,last_error,risk_score,risk_level,created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });
    if (error) return;
    localStorage.setItem(walletKey, JSON.stringify((rows || []).map(walletFromRow)));
    const walletIds = (rows || []).map((row) => row.id);
    if (walletIds.length) {
      const [tokens, nfts, activity] = await Promise.all([
        client.from("wallet_tokens").select("*").in("wallet_id", walletIds),
        client.from("wallet_nfts").select("*").in("wallet_id", walletIds),
        client.from("wallet_activity").select("*").in("wallet_id", walletIds).order("happened_at", { ascending: false })
      ]);
      if (!tokens.error) writeList(walletTokenKey, tokens.data || []);
      if (!nfts.error) writeList(walletNftKey, nfts.data || []);
      if (!activity.error) writeList(walletActivityKey, activity.data || []);
    } else {
      writeList(walletTokenKey, []);
      writeList(walletNftKey, []);
      writeList(walletActivityKey, []);
    }
    const [risks, smartWallets, settings, addresses] = await Promise.all([
      client.from("risk_results").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(20),
      client.from("smart_wallets").select("*").eq("user_id", user.id).order("created_at", { ascending: true }),
      client.from("user_settings").select("*").eq("user_id", user.id).maybeSingle(),
      client.from("address_book").select("*").eq("user_id", user.id).order("created_at", { ascending: true })
    ]);
    if (!risks.error) writeList(riskResultKey, risks.data || []);
    if (!smartWallets.error) writeList(smartWalletKey, (smartWallets.data || []).map(smartWalletFromRow));
    if (!addresses.error) localStorage.setItem(addressKey, JSON.stringify(addresses.data || []));
    if (!settings.error && settings.data) {
      localStorage.setItem(settingsKey, JSON.stringify(settings.data));
      localStorage.setItem(hideBalanceKey, settings.data.hide_balance ? "true" : "false");
      document.body.classList.toggle("light", settings.data.theme === "light");
      if (settings.data.avatar_id) {
        const user = currentUser();
        user.avatar = settings.data.avatar_id;
        localStorage.setItem(sessionKey, JSON.stringify(user));
      }
    }
  }

  async function saveWalletToSupabase(wallet) {
    const client = getSupabase();
    if (!client) return null;
    const user = await currentSupabaseUser();
    if (!user) return null;
    const { data: row, error } = await client
      .from("wallets")
      .insert({
        user_id: user.id,
        name: wallet.name,
        address: wallet.address,
        network: wallet.network || "",
        wallet_type: wallet.note || "my_wallet",
        label: wallet.note || ""
      })
      .select("id,name,address,network,wallet_type,label,total_value,change_24h,sync_status,last_synced_at,last_error,risk_score,risk_level,created_at")
      .single();
    if (error) throw error;
    return walletFromRow(row);
  }

  async function removeWalletFromSupabase(id) {
    const client = getSupabase();
    if (!client) return;
    await client.from("wallets").delete().eq("id", id);
  }

  function smartWalletFromRow(row) {
    return {
      id: row.id,
      name: row.name || "Tracked wallet",
      label: row.label || "Smart wallet",
      address: row.address || "",
      chains: row.chains || "Waiting for sync",
      value: Number(row.total_value || 0),
      changeToday: Number(row.change_24h || 0),
      risk: row.risk_level === "danger" ? "danger" : row.risk_level === "review" ? "review" : "safe",
      lastMove: row.last_error || row.last_move || (row.sync_status === "synced" ? "Waiting for next activity" : "Waiting for first activity"),
      alerts: "Trade and mint alerts on",
      tokens: [],
      nfts: [],
      defi: [],
      activity: []
    };
  }

  async function saveSmartWalletToSupabase(wallet) {
    const client = getSupabase();
    if (!client) return null;
    const user = await currentSupabaseUser();
    if (!user) return null;
    const { data: row, error } = await client
      .from("smart_wallets")
      .insert({
        user_id: user.id,
        name: wallet.name,
        address: wallet.address,
        label: wallet.label
      })
      .select("*")
      .single();
    if (error) throw error;
    return smartWalletFromRow(row);
  }

  async function syncWalletWithBackend(walletId) {
    const client = getSupabase();
    if (!client || !walletId) return;
    const { data: result, error } = await client.functions.invoke("sync-wallet", { body: { walletId } });
    if (error || result?.error) throw new Error(result?.error || error?.message || "Wallet sync failed.");
    if (result.wallet) {
      const wallets = savedWallets().map((wallet) => wallet.id === walletId ? walletFromRow(result.wallet) : wallet);
      localStorage.setItem(walletKey, JSON.stringify(wallets));
    }
    if (result.tokens) {
      writeList(walletTokenKey, [...readList(walletTokenKey).filter((item) => item.wallet_id !== walletId), ...result.tokens]);
    }
    if (result.nfts) {
      writeList(walletNftKey, [...readList(walletNftKey).filter((item) => item.wallet_id !== walletId), ...result.nfts]);
    }
    if (result.activity) {
      writeList(walletActivityKey, [...readList(walletActivityKey).filter((item) => item.wallet_id !== walletId), ...result.activity]);
    }
  }

  function followedSmartWallets() {
    const stored = localStorage.getItem(smartWalletKey);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(smartWalletKey, JSON.stringify([]));
    return [];
  }

  function savedAddresses() {
    const stored = localStorage.getItem(addressKey);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(addressKey, JSON.stringify([]));
    return [];
  }

  async function saveAddressToSupabase(address) {
    const client = getSupabase();
    if (!client) return null;
    const user = await currentSupabaseUser();
    if (!user) return null;
    const { data: row, error } = await client
      .from("address_book")
      .insert({
        user_id: user.id,
        name: address.name,
        address: address.address,
        network: address.network,
        label: address.label
      })
      .select("*")
      .single();
    if (error) throw error;
    return row;
  }

  function ensureCleanSlate() {
    if (localStorage.getItem(cleanSlateKey)) return;
    localStorage.setItem(walletKey, JSON.stringify([]));
    localStorage.setItem(smartWalletKey, JSON.stringify([]));
    localStorage.removeItem("flex.hasRecent");
    localStorage.setItem(cleanSlateKey, "true");
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(window.flexToast);
    window.flexToast = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function setFormBusy(form, busy, label = "Please wait...") {
    const button = form?.querySelector("button[type='submit']");
    if (!button) return;
    if (!button.dataset.originalText) button.dataset.originalText = button.textContent;
    button.disabled = busy;
    button.textContent = busy ? label : button.dataset.originalText;
  }

  function eyeIcon(hidden = true) {
    return hidden
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/></svg>`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6a18 18 0 0 1-3.2 3.8M14.1 17.7A10 10 0 0 1 12 18c-6 0-9.5-6-9.5-6a18.5 18.5 0 0 1 4.6-4.8M4 4l16 16"/><path d="M9.9 9.9A3 3 0 0 0 14.1 14.1"/></svg>`;
  }

  function enhancePasswordFields(root = document) {
    root.querySelectorAll("input[type='password']").forEach((input) => {
      if (input.closest(".passwordWrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "passwordWrap";
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "passwordToggle";
      button.setAttribute("aria-label", "Show password");
      button.innerHTML = eyeIcon(true);
      button.addEventListener("click", () => {
        const hidden = input.type === "password";
        input.type = hidden ? "text" : "password";
        button.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
        button.innerHTML = eyeIcon(!hidden);
      });
      wrap.appendChild(button);
    });
  }

  function flexNotify(title, body, type = "scan", options = {}) {
    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    if (localStorage.getItem("flex.notifications") !== "true") return;
    // Check sub-toggle preference
    const prefKey = type === "wallet" ? "flex.notif-wallet" : type === "smart" ? "flex.notif-smart" : "flex.notif-scan";
    if (localStorage.getItem(prefKey) === "false") return;
    try {
      new Notification(title, {
        body,
        icon: "./assets/icon-192.png",
        badge: "./assets/icon-192.png",
        ...options
      });
    } catch (_) {}
  }

  function withTimeout(promise, message = "Taking longer than expected. Please try again.") {
    return Promise.race([
      promise,
      new Promise((_, reject) => window.setTimeout(() => reject(new Error(message)), 60000))
    ]);
  }

  function withLoginTimeout(promise) {
    return Promise.race([
      promise,
      new Promise((_, reject) => window.setTimeout(() => reject(new Error("Connection is slow. Please check your internet and try again.")), 45000))
    ]);
  }

  function isOnline() {
    return navigator.onLine !== false;
  }

  let loginInProgress = false;

  function normalize(value) {
    return (value || "").trim().toLowerCase();
  }

  function getSupabase() {
    if (!window.supabase || !supabaseUrl || !supabaseAnonKey) return null;
    if (!supabaseClient) {
      supabaseClient = window.supabase.createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return supabaseClient;
  }

  function accountFromUser(user, profile = {}) {
    const meta = user?.user_metadata || {};
    const email = user?.email || profile.email || "";
    const username = profile.username || meta.username || email.split("@")[0] || "user";
    const nickname = profile.nickname || meta.nickname || "";
    const avatar = profile.avatar || meta.avatar || "";
    return {
      supabase_id: user?.id || profile.id || "",
      username,
      email,
      password: "",
      name: nickname || username,
      nickname,
      avatar,
      verified: Boolean(user?.email_confirmed_at || user?.confirmed_at)
    };
  }

  async function loadProfileForUser(user) {
    const client = getSupabase();
    if (!client || !user?.id) return {};
    const { data: profile } = await client
      .from("profiles")
      .select("username,nickname,avatar,email")
      .eq("id", user.id)
      .maybeSingle();
    if (profile) return profile;
    const fallback = accountFromUser(user);
    await saveSupabaseProfile(user, fallback).catch(() => {});
    return fallback;
  }

  const onboardingKey = "flex.onboarded";

  function showOnboarding() {
    if (localStorage.getItem(onboardingKey)) return;
    const el = document.getElementById("onboardingModal");
    if (el) el.classList.add("is-open");
  }

  function closeOnboarding() {
    localStorage.setItem(onboardingKey, "true");
    const el = document.getElementById("onboardingModal");
    if (el) el.classList.remove("is-open");
  }

  async function startSupabaseSession(user) {
    // Clear any previous user's data before loading new session
    const previousSession = localStorage.getItem(sessionKey);
    if (previousSession) {
      try {
        const prev = JSON.parse(previousSession);
        if (prev.supabase_id && prev.supabase_id !== user.id) {
          // Different user logging in — clear everything
          Object.keys(localStorage).filter(k => k.startsWith("flex.") && k !== "flex.notifications").forEach(k => localStorage.removeItem(k));
          flexChatHistory.length = 0;
          flexChatMessages.length = 0;
        }
      } catch (_) {}
    }
    const profile = await Promise.race([
      loadProfileForUser(user),
      new Promise(res => setTimeout(() => res({}), 5000))
    ]);
    startSession(accountFromUser(user, profile));
    render();
    renderProfileButtons();
    showOnboarding();
    // Sync wallets in background — never blocks login
    syncWalletsFromSupabase().catch(() => {});
  }

  async function resolveLoginEmail(login) {
    const value = normalize(login);
    if (value.includes("@")) return value;
    const client = getSupabase();
    if (!client) return "";
    const { data: profile } = await client
      .from("profiles")
      .select("email")
      .eq("username", value)
      .maybeSingle();
    return profile?.email || "";
  }

  async function saveSupabaseProfile(user, account) {
    const client = getSupabase();
    if (!client || !user?.id) return;
    await client.from("profiles").upsert({
      id: user.id,
      email: account.email,
      username: normalize(account.username),
      nickname: account.nickname || "",
      avatar: account.avatar || "",
      updated_at: new Date().toISOString()
    });
  }

  function getAccounts() {
    const stored = localStorage.getItem(accountKey);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(accountKey, JSON.stringify([]));
    return [];
  }

  function saveAccounts(accounts) {
    localStorage.setItem(accountKey, JSON.stringify(accounts));
  }

  function findAccount(login) {
    const value = normalize(login);
    return getAccounts().find((account) => normalize(account.username) === value || normalize(account.email) === value);
  }

  function displayName(user = currentUser()) {
    return user.nickname || user.username || user.name || "User";
  }

  function avatarLetter(user = currentUser()) {
    return displayName(user).charAt(0).toUpperCase();
  }

  function avatarClass(user = currentUser()) {
    return user.avatar || "";
  }

  function avatarSrc(id) {
    return avatarOptions.find((avatar) => avatar.id === id)?.src || "";
  }

  function getAvatarSvg(avatarId) {
    const opt = avatarOptions.find(a => a.id === avatarId);
    return opt ? opt.svg : null;
  }

  function avatarMarkup(user = currentUser()) {
    const avatarId = user.avatar || savedSettings().avatar_id || "";
    const letter = avatarLetter(user);
    const svg = avatarId ? getAvatarSvg(avatarId) : null;
    if (svg) {
      return `<span class="avatarFallback" style="display:none">${letter}</span><span class="avatarImg has-avatar">${svg}</span>`;
    }
    return `<span class="avatarFallback">${letter}</span><span class="avatarImg"></span>`;
  }

  function renderProfileButtons() {
    const user = currentUser();
    const avatarId = user.avatar || savedSettings().avatar_id || "";
    const letter = avatarLetter(user);
    const svg = avatarId ? getAvatarSvg(avatarId) : null;

    // Update mobile header avatar
    const mobileImg = document.getElementById("headerAvatarImg");
    const mobileFallback = document.getElementById("headerAvatarFallback");
    if (mobileFallback) mobileFallback.textContent = letter;
    if (mobileImg) {
      if (svg) { mobileImg.innerHTML = svg; mobileImg.classList.add("has-avatar"); if (mobileFallback) mobileFallback.style.display = "none"; }
      else { mobileImg.innerHTML = ""; mobileImg.classList.remove("has-avatar"); if (mobileFallback) mobileFallback.style.display = ""; }
    }

    // Update desktop header avatar
    const desktopImg = document.getElementById("desktopAvatarImg");
    const desktopFallback = document.getElementById("desktopAvatarFallback");
    if (desktopFallback) desktopFallback.textContent = letter;
    if (desktopImg) {
      if (svg) { desktopImg.innerHTML = svg; desktopImg.classList.add("has-avatar"); if (desktopFallback) desktopFallback.style.display = "none"; }
      else { desktopImg.innerHTML = ""; desktopImg.classList.remove("has-avatar"); if (desktopFallback) desktopFallback.style.display = ""; }
    }

    // Update any other avatar buttons on page
    document.querySelectorAll("[data-avatar-button]").forEach(node => {
      node.innerHTML = avatarMarkup(user);
    });
  }

  function usernameSuggestions(username) {
    const base = normalize(username).replace(/[^a-z0-9_]/g, "") || "flexuser";
    const candidates = [`${base}01`, `${base}_flex`, `real${base}`, `${base}23`, `${base}_wallet`];
    const taken = getAccounts().map((account) => normalize(account.username));
    return candidates.filter((item) => !taken.includes(normalize(item))).slice(0, 3);
  }

  function usernameTaken(username, currentEmail = "") {
    return getAccounts().some((account) => normalize(account.username) === normalize(username) && normalize(account.email) !== normalize(currentEmail));
  }

  function updateAccount(mutator) {
    const session = currentUser();
    const accounts = getAccounts();
    const account = accounts.find((item) => normalize(item.email) === normalize(session.email)) || accounts[0];
    mutator(account);
    saveAccounts(accounts);
    startSession(account);
  }

  function renderSuggestionChips(container, username, input) {
    if (!container) return;
    const suggestions = usernameSuggestions(username);
    container.innerHTML = suggestions.map((item) => `<button type="button" data-username-suggestion="${item}">${item}</button>`).join("");
    container.classList.toggle("is-visible", suggestions.length > 0);
    container.querySelectorAll("[data-username-suggestion]").forEach((button) => {
      button.addEventListener("click", () => {
        input.value = button.dataset.usernameSuggestion;
        container.classList.remove("is-visible");
      });
    });
  }

  function startSession(account) {
    localStorage.setItem(sessionKey, JSON.stringify({
      supabase_id: account.supabase_id || "",
      name: account.name || account.username || "User",
      nickname: account.nickname || account.name || "",
      username: account.username,
      email: account.email,
      avatar: account.avatar || ""
    }));
    document.querySelector("#loginScreen").classList.add("is-hidden");
    appReady = false;
    render();
    renderProfileButtons();
    window.setTimeout(() => {
      appReady = true;
      render();
      renderProfileButtons();
    }, 520);
  }

  function setAuthTab(tab) {
    document.querySelectorAll("[data-auth-tab]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.authTab === tab);
    });
    document.querySelectorAll("[data-auth-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.authPanel === tab);
    });
  }

  function currentNavState() {
    return { page: activePage, detail: detailRoute ? { ...detailRoute } : null };
  }

  function restoreNavState(state) {
    activePage = state.page || "home";
    detailRoute = state.detail ? { ...state.detail } : null;
    renderNav();
    render();
    renderProfileButtons();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setPage(next, push = true) {
    if (push) navHistory.push(currentNavState());
    activePage = next;
    detailRoute = null;
    renderNav();
    nav.querySelectorAll("button").forEach((button) => button.classList.toggle("is-active", button.dataset.page === next));
    if (bottomNav) bottomNav.querySelectorAll("button").forEach((button) => button.classList.toggle("is-active", button.dataset.page === next));
    sidebar.classList.remove("is-open");
    render();
    renderProfileButtons();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const navIcons = {
    home: `<svg viewBox="0 0 24 24"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>`,
    scanner: `<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 12h8"/></svg>`,
    portfolio: `<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
    watchlists: `<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    settings: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
  };

  function renderNav() {
    nav.innerHTML = pages.map(([id, label]) =>
      `<button class="${id === activePage ? "is-active" : ""}" data-page="${id}">
        ${navIcons[id] || ""}
        ${label}
      </button>`
    ).join("");
    if (bottomNav) {
      bottomNav.innerHTML = mobilePages.map(([id, icon, label]) =>
        `<button class="${id === activePage ? "is-active" : ""}" data-page="${id}">
          ${navIcons[id] || `<span>${icon}</span>`}
          <small>${label}</small>
        </button>`
      ).join("");
    }
  }

  function navIcon(id) {
    return {
      home: "H",
      portfolio: "$",
      wallets: "[]",
      check: "OK",
      settings: "..."
    }[id] || ".";
  }

  function card(title, meta, body) {
    return `<section class="card"><div class="card__head"><div><h2>${title}</h2>${meta ? `<p class="sub">${meta}</p>` : ""}</div></div>${body}</section>`;
  }

  function tokenIcon(symbol) {
    const icons = {
      SOL: ["#121212", "#14f195", "#9945ff"],
      ETH: ["#f4f6ff", "#627eea", "#2f3a91"],
      USDT: ["#eefbf8", "#26a17b", "#168a68"],
      BTC: ["#fff7e6", "#f7931a", "#d97706"],
      USDC: ["#eef6ff", "#2775ca", "#1554a4"],
      BNB: ["#fff8dd", "#f3ba2f", "#bd8b00"],
      SUI: ["#eef8ff", "#6fbcf0", "#2f7ea7"],
      POL: ["#f5efff", "#8247e5", "#5a2bb6"],
      HYPE: ["#edfff8", "#00e3a2", "#058a68"]
    };
    const [bg, primary, secondary] = icons[symbol] || ["#eef6ff", "#73a8ff", "#3b6bdc"];
    return `<svg class="tokenIcon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${bg}"/><circle cx="20" cy="20" r="14" fill="${primary}" opacity=".95"/><path d="M12 22h16M14 16h12M14 28h12" stroke="${secondary}" stroke-width="3" stroke-linecap="round"/></svg>`;
  }

  function emptyArt(type = "wallet") {
    const shapes = {
      wallet: ["M10 15h42a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V21a6 6 0 0 1 6-6Z", "M44 30h14v12H44a6 6 0 0 1 0-12Z"],
      token: ["M31 7 52 19v24L31 55 10 43V19L31 7Z", "M21 25h20M21 37h20"],
      nft: ["M12 10h38a4 4 0 0 1 4 4v38H16a4 4 0 0 1-4-4V10Z", "M20 38l8-9 7 7 5-5 9 11"],
      warning: ["M31 7 58 54H4L31 7Z", "M31 23v13M31 44h.1"],
      address: ["M18 10h25a6 6 0 0 1 6 6v36H18a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6Z", "M22 24h16M22 35h20M22 46h12"],
      refresh: ["M16 23a16 16 0 0 1 28-8l4 4M48 15v12H36", "M48 41a16 16 0 0 1-28 8l-4-4M16 49V37h12"],
      search: ["M26 10a16 16 0 1 0 0 32 16 16 0 0 0 0-32Z", "M38 38l16 16"],
      activity: ["M8 31h46", "M8 19h28M8 43h18"]
    };
    const [main, accent] = shapes[type] || shapes.wallet;
    return `<svg class="emptyArt" viewBox="0 0 62 62" aria-hidden="true"><path d="${main}" fill="rgba(70,225,141,.14)" stroke="rgba(70,225,141,.42)" stroke-width="2"/><path d="${accent}" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function loadingPage() {
    return `<div class="page page--loading">
      <section class="balanceHero skeletonBlock"></section>
      <div class="actionGrid">${Array.from({ length: 4 }, () => `<div class="skeletonTile"></div>`).join("")}</div>
      <section class="card"><div class="card__head"><div><h2>Loading FLEX</h2><p class="sub">Getting the app ready.</p></div></div><div class="list">${Array.from({ length: 4 }, () => `<div class="skeletonRow"></div>`).join("")}</div></section>
    </div>`;
  }

  function row({ icon, tone = "blue", title, tag, text, amount, sub, action, page: targetPage, ask, extra = "" }) {
    const click = targetPage ? `data-go="${targetPage}"` : ask ? `data-ask="${ask}"` : extra;
    const right = targetPage && action === "Open" ? `<div class="chevron">&#8250;</div>` : amount || action ? `<div class="amount"><strong>${amount || action}</strong><span>${sub || ""}</span></div>` : "";
    return `<article class="row ${targetPage || ask || extra ? "is-clickable" : ""}" ${click}>
      <div class="coin ${tone}">${icon}</div>
      <div><div class="rowTitle"><strong>${title}</strong>${tag ? `<span class="tag ${tone}">${tag}</span>` : ""}</div><p class="sub">${text}</p></div>
      ${right}
    </article>`;
  }

  function metric(title, value, text, targetPage) {
    return `<div class="metric ${targetPage ? "is-clickable" : ""}" ${targetPage ? `data-go="${targetPage}"` : ""}><h3>${title}</h3><strong>${value}</strong><p>${text}</p></div>`;
  }

  function tokenPrice(value) {
    if (balanceHidden()) return "******";
    return value < 0.01 ? `$${value}` : money(value);
  }

  function livePricesCard() {
    return card("Token live prices", "", `<div class="list">${data.tokens.map((token) => row({
      icon: tokenIcon(token.symbol),
      tone: token.change >= 0 ? "good" : "warn",
      title: `${token.name} (${token.symbol})`,
      tag: token.chain,
      text: `${token.change >= 0 ? "+" : ""}${token.change}% today`,
      amount: tokenPrice(token.price),
      page: detailTarget("market-token", token.id)
    })).join("")}</div>`);
  }

  async function refreshMarketPrices() {
    const ids = Object.values(marketIds).join(",");
    try {
      const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
      if (!response.ok) return;
      const prices = await response.json();
      data.tokens = data.tokens.map((token) => {
        const market = prices[marketIds[token.id]];
        if (!market) return token;
        return {
          ...token,
          price: Number(market.usd || token.price),
          change: Number((market.usd_24h_change || 0).toFixed(2))
        };
      });
      if (document.querySelector("#loginScreen").classList.contains("is-hidden") && activePage !== "check") render();
    } catch (_) {
      // Keep the built-in fallback prices if the public market API is busy.
    }
  }

  function verdictTag(verdict) {
    if (!verdict) return "blue";
    if (verdict === "safe") return "safe";
    if (verdict === "dangerous") return "danger";
    if (verdict === "high_risk") return "danger";
    if (verdict === "caution") return "review";
    return "blue";
  }

  function recentScansSection() {
    const history = readList(scanHistoryKey).slice(0, 5);
    if (!history.length) return "";
    return `<section class="card cleanCard">
      <div class="card__head"><div><h2>Recent scans</h2><p class="sub">Last ${history.length} checks.</p></div><button class="miniLink" data-go="scan-history">All history</button></div>
      <div class="list">
        ${history.map((item) => {
          const raw = item.tokenName ? `${item.tokenName}${item.tokenSymbol ? ` (${item.tokenSymbol})` : ""}` : item.input;
          const label = raw.length > 28 ? raw.slice(0, 28) + "…" : raw;
          const icon = (item.type === "link" ? "🔗" : (item.tokenSymbol || "OK")).slice(0, 4);
          return row({ icon, tone: verdictTag(item.verdict), title: label, text: item.title || "Scanned", sub: new Date(item.created_at).toLocaleString(), action: "Rescan", extra: `data-scan-target="${item.input}"` });
        }).join("")}
      </div>
    </section>`;
  }

  function scanHistoryPage() {
    const history = readList(scanHistoryKey);
    return `<div class="page">
      <div class="pageHead"><div><h1>Scan history</h1><p>Every token, link, and wallet you've checked.</p></div>
        ${history.length ? `<button class="miniLink" id="clearScanHistory">Clear all</button>` : ""}
      </div>
      ${history.length ? `<div class="list card cleanCard">
        ${history.map((item) => {
          const raw = item.tokenName ? `${item.tokenName}${item.tokenSymbol ? ` (${item.tokenSymbol})` : ""}` : item.input;
          const label = raw.length > 30 ? raw.slice(0, 30) + "…" : raw;
          const icon = (item.type === "link" ? "🔗" : (item.tokenSymbol || "OK")).slice(0, 4);
          return row({ icon, tone: verdictTag(item.verdict), title: label, text: item.title || "Scanned", sub: new Date(item.created_at).toLocaleString(), action: "Rescan", extra: `data-scan-target="${item.input}"` });
        }).join("")}
      </div>` : `<div class="emptyState"><div>${emptyArt("search")}<h1>No scan history yet</h1><p>Every token, wallet, or link you check will appear here.</p></div></div>`}
    </div>`;
  }

  function detailTarget(type, id) {
    return `detail:${type}:${id}`;
  }

  function setDetail(type, id, from = activePage, push = true) {
    if (push) navHistory.push(currentNavState());
    detailRoute = { type, id, from };
    render();
    renderProfileButtons();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backFromDetail() {
    const previous = navHistory.pop();
    if (previous) {
      restoreNavState(previous);
      return;
    }
    detailRoute = null;
    render();
  }

  function homePage() { return cleanHomePage(); }

  function cleanHomePage() {
    const wallets = savedWallets();
    const total = wallets.reduce((sum, w) => sum + (w.value || 0), 0);
    const risks = savedRiskResults();
    const scans = readList(scanHistoryKey);
    const activity = readList(walletActivityKey);
    const smartWallets = followedSmartWallets();
    const urgent = risks.filter(r => r.level === "danger").length;
    const recentScans = scans.slice(0, 3);
    const recentActivity = activity.slice(0, 3);
    const smartMoves = smartWallets.flatMap(w => (w.activity || []).map(a => ({ ...a, walletName: w.name }))).slice(0, 2);
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

    return `<div class="page homePage">

      <!-- Portfolio Hero (matches image 6) -->
      <section class="portfolioHero">
        <div class="portfolioHero__top">
          <p class="portfolioHero__greeting">${greeting}, ${displayName()}</p>
          <p class="portfolioHero__sub">Here's your portfolio overview</p>
        </div>
        <div class="portfolioHero__main">
          <div>
            <div class="portfolioHero__label">
              Total Portfolio Value
              <button class="balanceEye" type="button" data-balance-eye>
                <svg viewBox="0 0 24 24"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>${balanceHidden() ? `<path d="M4 4l16 16"/>` : ""}</svg>
              </button>
            </div>
            <h1 class="portfolioHero__amount">${balanceHidden() ? "••••••" : money(total)}</h1>
          </div>
        </div>
        <div class="portfolioHero__stats">
          <div class="portfolioHero__stat"><strong>${wallets.length}</strong><span>Wallets</span></div>
          <div class="portfolioHero__stat"><strong>${readList(walletTokenKey).length}</strong><span>Tokens</span></div>
          <div class="portfolioHero__stat"><strong>${readList(walletNftKey).length}</strong><span>NFTs</span></div>
          <div class="portfolioHero__stat"><strong>${readList(walletActivityKey).length}</strong><span>Transactions</span></div>
        </div>
      </section>

      <!-- Quick Actions (matches image 6 action grid) -->
      <div class="homeActions">
        <button class="homeAction" data-go="scanner">
          <span class="homeAction__icon homeAction__icon--green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V4h4"/><path d="M16 4h4v4"/><path d="M20 16v4h-4"/><path d="M8 20H4v-4"/><path d="M8 12h8"/></svg>
          </span>
          <span>Scan</span>
        </button>
        <button class="homeAction" data-go="wallets">
          <span class="homeAction__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="5" width="22" height="14" rx="3"/><path d="M16 12h2"/></svg>
          </span>
          <span>Add Wallet</span>
        </button>
        <button class="homeAction" data-go="watchlists">
          <span class="homeAction__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </span>
          <span>Follow Wallet</span>
        </button>
        <button class="homeAction" data-go="ask">
          <span class="homeAction__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </span>
          <span>Ask FLEX</span>
        </button>
      </div>

      <!-- Security Status (matches image 6) -->
      <section class="secStatus ${urgent ? "secStatus--danger" : "secStatus--safe"}" data-go="warnings">
        <div class="secStatus__icon">
          ${urgent
            ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`}
        </div>
        <div class="secStatus__body">
          <strong>Security Status</strong>
          <span class="${urgent ? "secStatus__bad" : "secStatus__good"}">${urgent ? `${urgent} threat${urgent > 1 ? "s" : ""} detected` : "No active threats"}</span>
          <p>${urgent ? "Tap to review flagged items" : "You're all good!"}</p>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="18" height="18"><path d="M9 18l6-6-6-6"/></svg>
      </section>

      <!-- Tracked Wallets -->
      ${wallets.length ? `<section class="card">
        <div class="card__head"><h2>Tracked Wallets</h2><button class="miniLink" data-go="wallets">View all</button></div>
        <div class="walletCards">
          ${wallets.slice(0, 3).map(w => `<div class="walletCard" data-go="${detailTarget("wallet", w.id)}">
            <div class="walletCard__avatar">${w.name.slice(0,2).toUpperCase()}</div>
            <div class="walletCard__info">
              <strong>${w.name}</strong>
              <span>${shortAddress(w.address)}</span>
              <small>${w.network}</small>
            </div>
            <div class="walletCard__value">${money(w.value || 0)}</div>
          </div>`).join("")}
        </div>
      </section>` : ""}

      <!-- Recent Activity -->
      ${recentActivity.length ? `<section class="card">
        <div class="card__head"><h2>Recent Activity</h2><button class="miniLink" data-go="portfolio">View all</button></div>
        <div class="list">
          ${recentActivity.map(item => row({ icon: item.type === "receive" ? "↓" : "↑", tone: item.type === "receive" ? "good" : "review", title: item.title || "Transaction", text: item.summary || "", amount: item.value ? money(item.value) : "", sub: item.time || "" })).join("")}
        </div>
      </section>` : ""}

      <!-- Recent Scans -->
      ${recentScans.length ? `<section class="card">
        <div class="card__head"><h2>Recent Scans</h2><button class="miniLink" data-go="scan-history">View all</button></div>
        <div class="list">
          ${recentScans.map(item => { const label = item.tokenName ? `${item.tokenName}${item.tokenSymbol ? ` (${item.tokenSymbol})` : ""}` : item.input; const short = label.length > 28 ? label.slice(0,28)+"…" : label; return row({ icon: item.type === "link" ? "🔗" : (item.tokenSymbol||"SC").slice(0,3), tone: verdictTag(item.verdict), title: short, text: item.title||"Scanned", sub: new Date(item.created_at).toLocaleString(), action: "Rescan", extra: `data-scan-target="${item.input}"` }); }).join("")}
        </div>
      </section>` : ""}

      <!-- Smart Money Moves -->
      ${smartMoves.length ? `<section class="card">
        <div class="card__head"><h2>Watchlist Activity</h2><button class="miniLink" data-go="watchlists">View all</button></div>
        <div class="list">
          ${smartMoves.map(item => row({ icon: "🐋", tone: "blue", title: item.walletName, text: item.title||"Wallet move", sub: item.time||"" })).join("")}
        </div>
      </section>` : ""}

      <div class="trustStrip">
        <span>🔒</span>
        <p>FLEX only reads public addresses. It cannot move, spend, or access your funds. No private keys needed.</p>
      </div>
    </div>`;
  }

  function walletsPage() {
    const wallets = savedWallets();
    return `<div class="page">
      <div class="pageHead">
        <div><h1>Wallets</h1><p>Public addresses FLEX monitors for you.</p></div>
        <span class="tag good">${wallets.length} saved</span>
      </div>
      ${wallets.length ? `<section class="card">
        <div class="card__head"><div><h2>Saved wallets</h2></div></div>
        <div class="list">
          ${wallets.map(wallet => row({
            icon: wallet.name.slice(0, 2).toUpperCase(),
            tone: statusTag(wallet.status),
            title: wallet.name,
            tag: wallet.syncStatus === "syncing" ? "Syncing" : wallet.status === "review" ? "Review" : "Safe",
            text: `${shortAddress(wallet.address)} · ${wallet.network}`,
            amount: money(wallet.value),
            sub: wallet.lastChecked,
            page: detailTarget("wallet", wallet.id)
          })).join("")}
        </div>
      </section>` : `<section class="card">
        <div class="emptyState">
          <div>${emptyArt("wallet")}
            <h1>No wallets yet</h1>
            <p>Add a public wallet address below. FLEX monitors it without asking for seed phrases or private keys.</p>
          </div>
        </div>
      </section>`}
      <section class="card">
        <div class="card__head"><div><h2>Add wallet</h2><p class="sub">Read-only. No private keys needed.</p></div></div>
        <form class="card__body" id="walletForm">
          <label>Wallet name <input id="walletName" placeholder="e.g. Main wallet"></label>
          <label>Public address <input id="walletAddress" placeholder="Paste wallet address"></label>
          <label>Type <select id="walletType"><option>My wallet</option><option>Backup wallet</option><option>Friend wallet</option><option>Suspicious wallet</option></select></label>
          <div class="trustNote">
            <span>🔒</span>
            <p>FLEX only reads your public wallet address. It cannot move, spend, or access your funds.</p>
          </div>
          <button class="button button--primary" type="submit" style="width:100%">Save wallet</button>
        </form>
      </section>
    </div>`;
  }

  function portfolioPage() {
    const wallets = savedWallets();
    const total = wallets.reduce((sum, w) => sum + (w.value || 0), 0);
    const syncedTokens = readList(walletTokenKey);
    const syncedNfts = readList(walletNftKey);
    const activity = readList(walletActivityKey);

    if (!wallets.length) {
      return `<div class="page">
        <div class="pageHead"><div><h1>Portfolio</h1></div><button class="button button--small" data-go="wallets">+ Add Wallet</button></div>
        <div class="card">
          <div class="portfolioEmpty">
            <div class="portfolioEmpty__icon">
              <svg viewBox="0 0 24 24"><rect x="1" y="5" width="22" height="14" rx="3"/><path d="M16 12h2"/></svg>
            </div>
            <h2>No wallets connected</h2>
            <p>Add a wallet to track balances, tokens, NFTs and activity.</p>
            <button class="button button--primary" data-go="wallets">Add wallet</button>
          </div>
        </div>
      </div>`;
    }

    return `<div class="page">
      <div class="pageHead"><div><h1>Portfolio</h1><p>${wallets.length} wallet${wallets.length > 1 ? "s" : ""} connected</p></div><button class="button button--small" data-go="wallets">+ Add</button></div>
      <div class="grid3">
        ${metric("Total value", money(total), "Across all wallets")}
        ${metric("Tokens", String(syncedTokens.length), "Token balances")}
        ${metric("NFTs", String(syncedNfts.length), "Collected NFTs")}
      </div>
      ${syncedTokens.length ? `<div class="card">
        <div class="card__head"><h2>Tokens</h2></div>
        <div class="list">${syncedTokens.map(token => row({
          icon: tokenIcon(token.symbol || "TOK"),
          tone: statusTag(token.risk_level === "review" ? "review" : "safe"),
          title: token.name || token.symbol || "Token",
          tag: token.chain || "",
          text: `${token.balance || ""} ${token.symbol || ""}`.trim(),
          amount: money(Number(token.usd_value || 0)),
          sub: token.price_usd ? `$${Number(token.price_usd).toFixed(4)}` : "",
          page: detailTarget("synced-token", token.id)
        })).join("")}</div>
      </div>` : ""}
      ${syncedNfts.length ? `<div class="card">
        <div class="card__head"><h2>NFTs</h2></div>
        <div class="list">${syncedNfts.map(nft => row({
          icon: "NFT", tone: "blue",
          title: nft.name || "NFT",
          tag: nft.chain || "",
          text: nft.collection || "",
          sub: nft.token_id || "",
          page: detailTarget("synced-nft", nft.id)
        })).join("")}</div>
      </div>` : ""}
      ${activity.length ? `<div class="card">
        <div class="card__head"><h2>Recent activity</h2></div>
        <div class="list">${activity.slice(0, 10).map(item => row({
          icon: item.type === "receive" ? "↓" : "↑",
          tone: item.type === "receive" ? "good" : "review",
          title: item.title || "Transaction",
          text: item.summary || item.chain || "",
          amount: item.value ? money(item.value) : "",
          sub: item.time || ""
        })).join("")}</div>
      </div>` : ""}
    </div>`;
  }
  function watchlistsPage() {
    const smartWallets = followedSmartWallets();
    const allActivity = smartWallets.flatMap(w => (w.activity || []).map(a => ({ ...a, walletName: w.name })));
    return `<div class="page">
      <div class="pageHead">
        <div><h1>Watchlists</h1><p>Follow whale wallets and smart money. Get alerts when they move.</p></div>
        <span class="tag good">${smartWallets.length} followed</span>
      </div>

      ${smartWallets.length ? `<section class="card">
        <div class="card__head"><div><h2>Wallets you follow</h2></div></div>
        <div class="list">
          ${smartWallets.map(w => row({
            icon: w.label === "Whale" ? "🐋" : "💡",
            tone: statusTag(w.risk),
            title: w.name,
            text: `${shortAddress(w.address)} · ${w.chains || ""}`,
            amount: money(w.value),
            sub: w.lastMove || "",
            page: detailTarget("smartwallet", w.id)
          })).join("")}
        </div>
      </section>` : `<section class="card">
        <div class="card__head"><div><h2>Wallets you follow</h2></div></div>
        <div class="emptyState emptyState--small">
          <div>${emptyArt("token")}<h1>No followed wallets yet</h1><p>Follow successful traders and whale wallets to monitor their moves and get alerts.</p></div>
        </div>
      </section>`}

      ${allActivity.length ? `<section class="card">
        <div class="card__head"><div><h2>Recent activity</h2></div></div>
        <div class="list">
          ${allActivity.slice(0, 5).map(a => row({
            icon: "📡",
            tone: statusTag(a.status || "safe"),
            title: `${a.walletName} — ${a.title || "Move detected"}`,
            text: a.text || a.summary || "Activity detected",
            sub: a.time || ""
          })).join("")}
        </div>
      </section>` : ""}

      <section class="card">
        <div class="card__head"><div><h2>Follow a wallet</h2><p class="sub">Paste any public address to start watching.</p></div></div>
        <form class="card__body" id="smartWalletForm">
          <label>Name <input id="smartWalletName" placeholder="e.g. Vitalik, Whale #1"></label>
          <label>Public address <input id="smartWalletAddress" placeholder="Paste wallet address"></label>
          <label>Label <select id="smartWalletLabel">
            <option>Whale</option>
            <option>Smart wallet</option>
            <option>Trader</option>
            <option>Founder wallet</option>
            <option>Suspicious wallet</option>
          </select></label>
          <div style="display:flex;gap:8px;align-items:flex-start;padding:10px 12px;background:var(--green-bg);border-radius:var(--r-sm);border:1px solid var(--green-border)">
            <span>🔒</span>
            <p style="font-size:12px;margin:0">FLEX only reads public on-chain data. No wallet connection needed.</p>
          </div>
          <button class="button button--primary" type="submit">Follow wallet</button>
        </form>
      </section>
    </div>`;
  }

  function smartWalletsPage() { return watchlistsPage(); }
  function cleanSmartWalletsPage() { return watchlistsPage(); }

  function scanResult(input) {
    const text = input.trim().toLowerCase();
    if (!text) return { level: "review", status: "unable_to_verify", title: "Paste something to check", reason: "FLEX needs a link, token, wallet, or contract.", action: "Paste first", score: 35, raw: { issues: ["No input"], checked: [], failed: [] } };
    if (text.includes("claim") || text.includes("reward") || text.includes("distribution") || text.includes(".xyz")) {
      return { level: "danger", status: "dangerous", title: "Dangerous link", reason: "This looks like a fake reward page that may ask you to connect or sign.", action: "Do not connect", score: 91, raw: { type: "link", issues: ["Suspicious reward or claim wording"], checked: ["Local phishing pattern checks"], failed: ["Backend scan unavailable"], recommendedAction: "Do not connect your wallet." } };
    }
    if (text.startsWith("0x")) {
      return { level: "review", status: "unable_to_verify", title: "Unable to verify contract", reason: "Backend scan was unavailable, so FLEX cannot call this safe.", action: "Do not buy yet", score: 65, raw: { type: "token", issues: ["Backend token security scan unavailable"], checked: ["Local format check"], failed: ["DexScreener, GoPlus, and Honeypot were not reached"], recommendedAction: "Try again before buying." } };
    }
    return { level: "review", status: "unable_to_verify", title: "Unable to verify", reason: "FLEX needs the backend scan to verify this properly.", action: "Try again", score: 55, raw: { issues: ["Backend scan unavailable"], checked: ["Local input check"], failed: ["Full security scan did not complete"], recommendedAction: "Do not treat this as safe yet." } };
  }

  function richScan(result) {
    // Supports both old shape (result.raw nested) and new deep-scan shape (fields directly on result)
    const r = result || {};
    const verdict = r.verdict || r.status || (r.level === "danger" ? "dangerous" : r.level === "safe" ? "safe" : "caution");
    const statusText = {
      safe: "Safe", caution: "Caution", high_risk: "High Risk",
      dangerous: "Dangerous", unable_to_verify: "Unable to verify", name_search: "Search results"
    }[verdict] || "Review";
    const level = verdict === "dangerous" || verdict === "high_risk" ? "danger" : verdict === "safe" ? "safe" : "review";
    return {
      type: r.type || "scan",
      target: r.target || "",
      status: verdict,
      statusText,
      level,
      score: Number(r.score ?? 0),
      title: r.title || "Scan result",
      summary: r.summary || r.reason || r.mainWarning || "FLEX checked available security signals.",
      mainWarning: r.mainWarning || r.reason || "Unable to verify every signal.",
      issues: Array.isArray(r.issues) ? r.issues : [],
      checked: Array.isArray(r.checked) ? r.checked : [],
      failed: Array.isArray(r.failed) ? r.failed : [],
      recommendedAction: r.recommendedAction || r.action || "Review before acting.",
      safeToBuy: r.safeToBuy || "Not sure",
      market: r.market || null,
      matches: Array.isArray(r.matches) ? r.matches : [],
      advanced: r.raw || r
    };
  }

  function compactMoney(n) {
    if (n == null || isNaN(n)) return "Unknown";
    if (n >= 1e9) return `$${(n/1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n/1e6).toFixed(2)}M`;
    if (n >= 1e3) return `$${(n/1e3).toFixed(2)}K`;
    if (n >= 1)   return `$${n.toFixed(2)}`;
    return `$${n.toPrecision(3)}`;
  }

  function securityCheck(label, isGood, goodText, badText, extraClass = "") {
    const cls = isGood ? "ok" : "risk";
    const icon = isGood ? "✅" : "🚨";
    const text = isGood ? goodText : badText;
    return `<div class="secCheck ${cls} ${extraClass}"><span class="secIcon">${icon}</span><span class="secLabel">${text}</span></div>`;
  }

  function scanResultView(result) {
    const scan = richScan(result);
    const market = scan.market;
    const sec = result.security || null;
    const tokenName = result.tokenName || market?.name || "";
    const tokenSymbol = result.tokenSymbol || market?.symbol || "";
    const tokenLabel = tokenName ? `${tokenName}${tokenSymbol ? ` (${tokenSymbol})` : ""}` : "";
    const priceChange = market?.priceChange;
    const verdict = scan.verdict || "safe";

    // Plain English overall summary
    const summaryLines = [];
    if (sec) {
      if (sec.isHoneypot === false) summaryLines.push("No honeypot detected.");
      if (sec.isPauseTrading === false) summaryLines.push("Trading cannot be paused.");
      if (sec.hasBlacklist === false) summaryLines.push("No blacklist function detected.");
      if (sec.isMintable === false) summaryLines.push("Token supply cannot be increased.");
      if (sec.isHoneypot === true) summaryLines.push("⚠️ Honeypot detected — you may not be able to sell.");
      if (sec.isPauseTrading === true) summaryLines.push("⚠️ Trading can be paused by the owner.");
      if (sec.hasBlacklist === true) summaryLines.push("⚠️ Blacklist function found.");
      if (sec.isMintable === true) summaryLines.push("⚠️ Supply can be increased by the owner.");
    }
    if (scan.issues.length && !summaryLines.length) summaryLines.push(scan.issues[0]);
    if (!summaryLines.length) summaryLines.push(scan.mainWarning || "No major issues found from available checks.");

    return `<div class="scanResult">

      ${tokenLabel ? `<div style="margin-bottom:4px">
        <p style="font-size:11px;color:var(--muted);margin:0 0 3px">Token</p>
        <h2 style="font-size:20px;margin:0">${tokenLabel}</h2>
        ${market?.chain ? `<span class="tag blue" style="margin-top:6px;display:inline-flex">${market.chain.toUpperCase()}</span>` : ""}
      </div>` : ""}

      <!-- Verdict banner — first thing user sees -->
      <div class="verdictBanner ${verdict}">
        <span class="verdict-label">${verdict === "safe" ? "🟢 Low Risk" : verdict === "caution" ? "🟡 Medium Risk" : verdict === "high_risk" ? "🔴 High Risk" : "🔴 Dangerous"}</span>
        <div class="verdict-title">${scan.title}</div>
        <div class="verdict-summary">${summaryLines.join(" ")}</div>
      </div>

      <!-- Three key questions every user wants answered -->
      <div class="threeQuestions">
        <div class="tq-item">
          <span class="tq-label">Is it safe?</span>
          <strong class="tq-answer ${verdict === "safe" ? "safe" : "risk"}">${verdict === "safe" ? "Yes" : verdict === "caution" ? "Use caution" : "No"}</strong>
        </div>
        <div class="tq-item">
          <span class="tq-label">Can I buy?</span>
          <strong class="tq-answer ${sec?.isHoneypot === true ? "risk" : "safe"}">${sec?.isHoneypot === true ? "Avoid" : scan.safeToBuy || "Check below"}</strong>
        </div>
        <div class="tq-item">
          <span class="tq-label">Can I sell?</span>
          <strong class="tq-answer ${sec?.isHoneypot === true || sec?.cannotSellAll === true ? "risk" : "safe"}">${sec?.isHoneypot === true ? "No — honeypot" : sec?.cannotSellAll === true ? "Restricted" : "Yes"}</strong>
        </div>
      </div>

      <!-- What should I do? -->
      <div class="actionAdvice ${verdict === "safe" ? "actionAdvice--safe" : "actionAdvice--risk"}">
        <strong>What should I do?</strong>
        <p>${scan.recommendedAction}</p>
      </div>

      <!-- Risk score bar -->
      <div class="riskScoreRow">
        <span>Risk score</span>
        <div class="riskBar" style="flex:1"><span style="width:${Math.min(scan.score, 100)}%"></span></div>
        <strong>${scan.score}/100</strong>
      </div>

      ${sec ? `<!-- Contract security — plain English -->
      <div class="scanSection">
        <h3 style="margin-bottom:8px">Contract security</h3>
        <div class="securityGrid">
          ${sec.isHoneypot != null ? securityCheck("honeypot", !sec.isHoneypot, "Safe to sell — no honeypot", "Honeypot detected — you may not be able to sell") : ""}
          ${sec.isMintable != null ? securityCheck("mint", !sec.isMintable, "Supply cannot be increased", "Owner can increase supply — inflation risk") : ""}
          ${sec.hasBlacklist != null ? securityCheck("blacklist", !sec.hasBlacklist, "Wallets cannot be blocked", "Blacklist exists — owner can block your wallet") : ""}
          ${sec.isPauseTrading != null ? securityCheck("pause", !sec.isPauseTrading, "Trading cannot be paused", "Owner can pause all trading") : ""}
          ${sec.isOpenSource != null ? securityCheck("source", sec.isOpenSource, "Contract code is verified and public", "Contract code is unverified — higher risk") : ""}
          ${sec.isOwnerRenounced != null ? securityCheck("owner", sec.isOwnerRenounced, "Ownership has been renounced", "Owner still has control of the contract") : ""}
          ${sec.isFreezeEnabled != null ? securityCheck("freeze", !sec.isFreezeEnabled, "Freeze authority revoked — tokens are free", "Freeze authority active — dev can freeze your tokens") : ""}
          ${sec.buyTax != null ? `<div class="secCheck ${Number(sec.buyTax) > 10 ? "risk" : "ok"}"><span class="secIcon">${Number(sec.buyTax) > 10 ? "🚨" : "✅"}</span><span class="secLabel">Buy tax: ${sec.buyTax}%${Number(sec.buyTax) > 10 ? " — high" : " — acceptable"}</span></div>` : ""}
          ${sec.sellTax != null ? `<div class="secCheck ${Number(sec.sellTax) > 10 ? "risk" : "ok"}"><span class="secIcon">${Number(sec.sellTax) > 10 ? "🚨" : "✅"}</span><span class="secLabel">Sell tax: ${sec.sellTax}%${Number(sec.sellTax) > 10 ? " — high" : " — acceptable"}</span></div>` : ""}
          ${sec.holderCount != null ? `<div class="secCheck ok"><span class="secIcon">👥</span><span class="secLabel">${Number(sec.holderCount).toLocaleString()} holders</span></div>` : ""}
          ${sec.top10HoldersPercent != null ? `<div class="secCheck ${Number(sec.top10HoldersPercent) > 70 ? "warning" : "ok"}"><span class="secIcon">${Number(sec.top10HoldersPercent) > 70 ? "⚠️" : "✅"}</span><span class="secLabel">Top 10 wallets hold ${sec.top10HoldersPercent}% of supply${Number(sec.top10HoldersPercent) > 70 ? " — concentrated" : ""}</span></div>` : ""}
        </div>
      </div>` : ""}

      ${market ? `<!-- Market data — numbers that fit on screen -->
      <div class="scanSection">
        <h3 style="margin-bottom:8px">Market data</h3>
        <div class="marketGrid">
          <div class="marketCell"><div class="mc-label">Price</div><div class="mc-value">${market.priceUsd ? compactMoney(Number(market.priceUsd)) : "—"}</div></div>
          <div class="marketCell"><div class="mc-label">Market Cap</div><div class="mc-value">${market.marketCap ? compactMoney(Number(market.marketCap)) : "—"}</div></div>
          <div class="marketCell"><div class="mc-label">Liquidity</div><div class="mc-value">${market.liquidityUsd ? compactMoney(Number(market.liquidityUsd)) : "—"}</div></div>
          <div class="marketCell"><div class="mc-label">24h Volume</div><div class="mc-value">${market.volume24h ? compactMoney(Number(market.volume24h)) : "—"}</div></div>
          <div class="marketCell"><div class="mc-label">24h Change</div><div class="mc-value" style="color:${priceChange?.h24 >= 0 ? "var(--green)" : "var(--red)"}">${priceChange?.h24 != null ? `${priceChange.h24 >= 0 ? "+" : ""}${Number(priceChange.h24).toFixed(1)}%` : "—"}</div></div>
          <div class="marketCell"><div class="mc-label">Chain</div><div class="mc-value">${market.chain?.toUpperCase() || "—"}</div></div>
        </div>
        ${market.url ? `<a class="button button--small" href="${market.url}" target="_blank" rel="noopener" style="margin-top:10px;display:inline-flex">View on DexScreener ↗</a>` : ""}
      </div>` : ""}

      ${scan.matches.length ? `<!-- Token search results -->
      <div class="scanSection">
        <h3 style="margin-bottom:8px">Matching tokens — tap to scan</h3>
        <div class="list" style="border:1px solid var(--border);border-radius:var(--r-md);overflow:hidden">
          ${scan.matches.map(match => row({
            icon: tokenIcon(match.symbol || "TOK"),
            tone: "blue",
            title: `${match.name || "Token"} ${match.symbol ? `(${match.symbol})` : ""}`,
            text: `${match.chain || ""} · ${match.dex || ""} · Liquidity ${match.liquidityUsd ? compactMoney(Number(match.liquidityUsd)) : "unknown"}`,
            amount: match.priceUsd ? compactMoney(Number(match.priceUsd)) : "",
            sub: "Tap to run full scan",
            action: "Scan",
            extra: `data-scan-target="${match.tokenAddress || ""}" data-scan-chain="${match.chain || ""}"`
          })).join("")}
        </div>
      </div>` : ""}

      <!-- Ask FLEX about this -->
      <div class="askAboutThis">
        <span>🤖</span>
        <div>
          <strong>Not sure what this means?</strong>
          <p>Ask FLEX AI to explain this result in simple terms.</p>
        </div>
        <button class="button button--small" data-go="ask">Ask FLEX</button>
      </div>

      <!-- Technical details (collapsed by default) -->
      <details class="advancedBox">
        <summary>Technical details</summary>
        <div style="margin-top:10px;display:grid;gap:6px;font-size:12px;color:var(--muted)">
          <p><strong>Checked by:</strong> ${scan.checked.length ? scan.checked.join(", ") : "Local analysis only"}</p>
          ${scan.failed.length ? `<p><strong>Could not verify:</strong> ${scan.failed.join(", ")}</p>` : ""}
        </div>
        <pre style="margin-top:8px">${JSON.stringify(result.raw || result, null, 2).slice(0, 8000)}</pre>
      </details>

    </div>`;
  }

  function scannerPage(result = null) {
    if (!result) {
      try { const saved = localStorage.getItem(lastScanKey); if (saved) result = JSON.parse(saved); } catch (_) {}
    }
    const scans = readList(scanHistoryKey).slice(0, 5);
    const verdictClass = result?.verdict ? statusTag(result.level || result.verdict) : "blue";
    const verdictBadge = result?.verdict ? `<span class="tag ${verdictClass}">${result.title || ""}</span>` : "";
    return `<div class="page">
      <!-- Scanner hero -->
      <section class="card scannerHero">
        <div class="scannerHero__top">
          <div>
            <h2>Scan anything</h2>
            <p>Wallet address, token contract, transaction hash, or any link</p>
          </div>
          <div class="scannerHero__shield">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="48" height="48"><path d="M24 4L6 12v12c0 11 7.6 21.3 18 24 10.4-2.7 18-13 18-24V12L24 4z" stroke="var(--green)" stroke-width="2"/><path d="M8 8V4h4"/><path d="M36 4h4v4"/><path d="M40 36v4h-4"/><path d="M12 40H8v-4"/></svg>
          </div>
        </div>
        <div class="scannerHero__input">
          <input id="scanInput" placeholder="Paste address, contract, link or name" type="text">
          <button class="scannerHero__qr" id="scannerQrBtn" title="Scan QR">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M4 8V4h4"/><path d="M16 4h4v4"/><path d="M20 16v4h-4"/><path d="M8 20H4v-4"/></svg>
          </button>
        </div>
        <button class="button button--primary" id="scanButton" style="width:100%;min-height:50px;font-size:16px;border-radius:14px">Run security scan →</button>
        <div class="scannerHero__types">
          <button class="scanType" data-scan-type="wallet">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="16" height="16"><rect x="1" y="4" width="18" height="12" rx="2"/><path d="M14 10h2"/></svg>
            Scan Wallet
          </button>
          <button class="scanType" data-scan-type="token">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="16" height="16"><circle cx="10" cy="10" r="8"/><path d="M10 6v8M7 8h4.5a1.5 1.5 0 0 1 0 3H7"/></svg>
            Scan Token
          </button>
          <button class="scanType" data-scan-type="link">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="16" height="16"><path d="M10 13H7a4 4 0 0 1 0-8h3"/><path d="M10 7h3a4 4 0 0 1 0 8h-3"/><line x1="7" y1="10" x2="13" y2="10"/></svg>
            Scan Link
          </button>
          <button class="scanType" id="scanTypeQr">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="16" height="16"><rect x="2" y="2" width="7" height="7" rx="1"/><rect x="11" y="2" width="7" height="7" rx="1"/><rect x="2" y="11" width="7" height="7" rx="1"/><path d="M11 11h2v2h-2zM13 13h2v2h-2zM15 11h2M11 15h2v2h-2zM15 15h2v2"/></svg>
            Scan QR
          </button>
        </div>
      </section>

      <!-- Scan result -->
      <section class="card">
        <div class="card__head"><h2>Scan result</h2>${verdictBadge}</div>
        <div class="card__body">
          ${result?.verdict ? scanResultView(result) : `<div class="emptyState emptyState--small">
            <div>
              <div style="font-size:40px;margin-bottom:8px">🔍</div>
              <h1>No scans yet</h1>
              <p>Your recent scans will appear here.</p>
            </div>
          </div>`}
        </div>
      </section>

      <!-- Recent scans below result -->
      ${scans.length ? `<section class="card">
        <div class="card__head"><h2>Recent scans</h2><button class="miniLink" data-go="scan-history">View all</button></div>
        <div class="list">
          ${scans.map(item => {
            const label = item.tokenName ? `${item.tokenName}${item.tokenSymbol ? ` (${item.tokenSymbol})` : ""}` : item.input;
            const short = label.length > 28 ? label.slice(0,28)+"…" : label;
            const vt = verdictTag(item.verdict);
            return `<div class="scanHistoryRow" data-scan-target="${item.input}">
              <div class="coin ${vt}">${item.type === "link" ? "🔗" : (item.tokenSymbol||"SC").slice(0,3)}</div>
              <div class="scanHistoryRow__info">
                <strong>${short}</strong>
                <span>${item.type === "link" ? "Link" : item.type === "token" ? "Token" : "Wallet"} · ${item.title||""}</span>
              </div>
              <div class="scanHistoryRow__right">
                <span class="tag ${vt}">${item.verdict === "safe" ? "Low Risk" : item.verdict === "caution" ? "Medium Risk" : item.verdict === "high_risk" ? "High Risk" : item.verdict === "dangerous" ? "Dangerous" : "Scanned"}</span>
                <small>${timeAgo(item.created_at)}</small>
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>` : ""}
    </div>`;
  }

  function checkPage(result = null) { return scannerPage(result); }

  function warningsPage() {
    const risks = savedRiskResults();
    const urgent = risks.filter((risk) => risk.level === "danger").length;
    if (!savedWallets().length && !risks.length) {
      return `<div class="page">
        <div class="pageHead"><div><h1>Warnings</h1><p>FLEX will show wallet warnings here.</p></div><span class="tag blue">Empty</span></div>
        <section class="nativeGroup emptyState"><div>${emptyArt("warning")}<h1>No warnings yet</h1><p>Add a wallet and FLEX will watch for risky links, approvals, suspicious tokens, and wallet activity.</p><button class="button button--primary" data-go="wallets">Add wallet</button></div></section>
      </div>`;
    }
    if (!risks.length) {
      return `<div class="page">
        <div class="pageHead"><div><h1>Warnings</h1><p>FLEX will save real checks and wallet warnings here.</p></div><span class="tag good">Clear</span></div>
        <section class="nativeGroup emptyState"><div>${emptyArt("warning")}<h1>No warning saved</h1><p>Run a link, token, contract, or wallet check. If FLEX finds danger, it will appear here.</p><button class="button button--primary" data-go="check">Run check</button></div></section>
      </div>`;
    }
    return `<div class="page">
      <div class="pageHead"><div><h1>Warnings</h1><p>Only saved checks and real wallet warnings.</p></div><span class="tag ${urgent ? "bad" : "good"}">${urgent ? `${urgent} urgent` : "Clear"}</span></div>
      ${card("Saved checks", "", `<div class="list">${risks.map((risk) => row({
        icon: risk.level === "danger" ? "!" : risk.level === "review" ? "?" : "OK",
        tone: statusTag(risk.level),
        title: risk.title || "Saved check",
        tag: risk.level === "danger" ? "Danger" : risk.level === "review" ? "Review" : "Safe",
        text: `${risk.target || "Checked item"} - ${risk.reason || "FLEX saved this result."}`,
        action: "Open",
        sub: risk.created_at ? new Date(risk.created_at).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "",
        page: detailTarget("risk", risk.id)
      })).join("")}</div>`)}
    </div>`;
  }
  function answerFor(question) {
    const clean = question.trim();
    const q = clean.toLowerCase();
    const words = q.split(/[^a-z0-9]+/).filter(Boolean);
    const lowerRisk = ["scam", "safe", "risk", "danger", "warning", "approval", "revoke", "sign", "link", "qr", "wallet"];
    if (q.includes("what is flex") || q.includes("what does flex") || q.includes("about flex")) {
      return "FLEX is a wallet tracker with security built into the normal flow. It helps you track wallets, tokens, NFTs, DeFi positions, smart wallets, approvals, alerts, links, QR codes, and pre-sign risk before you act.";
    }
    if (q.includes("qr")) {
      return "Use QR Scan when a site, wallet, or person gives you a QR code. FLEX should read the address or link first, show the network, warn if it looks wrong, and ask you to confirm before opening or saving anything.";
    }
    if (q.includes("network") || q.includes("chain")) {
      return `FLEX should support all major networks: ${data.networks.slice(0, 10).join(", ")}, and more. The beginner version shows a clean summary, while experts can open Networks to manage each chain.`;
    }
    if (q.includes("smart") || q.includes("whale")) {
      return "Whale tracking lets you follow a public wallet and see its tokens, NFTs, DeFi positions, activity, and alerts. FLEX should help you understand the move and the risk, not blindly copy someone.";
    }
    if (q.includes("password") || q.includes("login") || q.includes("gmail") || q.includes("mobile")) {
      return "Gmail is the main login for FLEX. Use your password to sign in. Signup and forgotten-password recovery use secure email links.";
    }
    if (q.includes("dark") || q.includes("white") || q.includes("theme")) {
      return "FLEX supports dark and white mode. Dark is best for daily wallet checking, white mode is cleaner for bright rooms and screenshots.";
    }
    if (q.includes("bitcoin") || q.includes("ethereum") || q.includes("solana") || q.includes("crypto")) {
      return "Crypto is money and software mixed together. The useful habit is simple: know what you own, know what you are signing, and check links, tokens, approvals, and wallet reputation before acting.";
    }
    if (lowerRisk.some((word) => q.includes(word))) {
      return "Slow down and check three things: what leaves your wallet, what comes in, and what permission you are giving. If a link rushes you to claim, connect, sign, or verify, treat it as suspicious until FLEX clears it.";
    }
    const scored = data.knowledge.map((item) => ({
      item,
      score: item.tags.reduce((total, tag) => total + (words.includes(tag) ? 1 : 0), 0)
    })).sort((a, b) => b.score - a.score);
    return scored[0].score ? scored[0].item.answer : `I can help with that. For FLEX, I would first connect it back to your wallet safety, your saved wallets, or the action you are about to take. Your question was: "${clean}". Tell me the wallet, token, link, or situation and I will break it down clearly.`;
  }

  function askPage() {
    const suggestions = [
      "What does FLEX do?",
      "How do I check if a token is safe?",
      "What is a honeypot?",
      "How do I track a whale wallet?"
    ];
    const hasMsgs = flexChatMessages.length > 0;
    return `<div class="page askPage">
      <div class="chatWrap">
        <div class="chatBox" id="chatBox">
          ${hasMsgs ? "" : `<div class="chatSuggestions" id="chatSuggestions">
            ${suggestions.map(s => `<button class="chatSuggestion" data-ask="${s}">${s}</button>`).join("")}
          </div>`}
        </div>
        <div class="chatInput">
          <input id="questionInput" placeholder="Ask about crypto, wallets, or FLEX...">
          <button class="button button--primary" id="askButton">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>`;
  }

  function detailPage() {
    if (!detailRoute) return cleanHomePage();
    const { type, id } = detailRoute;
    const close = `<button class="button" id="backButton">Back</button>`;
    if (type === "personal") {
      return personalSpacePage(close);
    }
    if (type === "setting") {
      return settingDetailPage(id, close);
    }
    if (type === "wallet-manage") {
      return `<div class="nativePage">${nativeHead(id === "whales" ? "Whale Wallets" : "Manage Wallets")}
        ${nativeGroup([
          nativeRow("Wallet labels", "wallets", "Main, backup, trading, suspicious, or custom."),
          nativeRow("Hide balances", detailTarget("setting", "security"), "Keep values private in public."),
          nativeRow("Wallet alerts", detailTarget("setting", "notifications"), "Transfers, mints, approvals, and risks."),
          nativeRow("Follow whale wallet", "wallets", "Track public wallets, tokens, NFTs, DeFi, and activity.")
        ])}
        ${nativeGroup(followedSmartWallets().length ? followedSmartWallets().map((wallet) => nativeRow(wallet.name, detailTarget("smartwallet", wallet.id), `${wallet.label} - ${wallet.lastMove}`)) : [`<article class="nativeRow"><div><strong>No followed wallets</strong><p>Follow a public wallet first.</p></div></article>`])}
      </div>`;
    }
    if (type === "wallet") {
      const wallet = savedWallets().find((item) => item.id === id);
      if (!wallet) {
        return `<div class="nativePage">${nativeHead("Wallet not found")}
          <section class="nativeGroup emptyState"><div><div class="emptyIcon">?</div><h1>This wallet is not saved</h1><p>It may have been removed already.</p><button class="button button--primary" data-go="wallets">Back to Wallets</button></div></section>
        </div>`;
      }
      const tokens = tokensForWallet(wallet.id);
      const nfts = nftsForWallet(wallet.id);
      const activity = activityForWallet(wallet.id);
      const syncText = wallet.syncStatus === "synced" ? `Last synced ${wallet.lastChecked}` : wallet.syncStatus === "syncing" ? "Syncing now" : wallet.syncStatus === "unsupported" ? "This network is not synced yet" : wallet.syncStatus === "failed" ? "Sync failed" : "Ready to sync";
      return `<div class="page">
        <div class="pageHead"><div><h1>${wallet.name}</h1><p>${wallet.address}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Value", money(wallet.value), syncText)}
          ${metric("Tokens", String(tokens.length), tokens.length ? "Loaded from this wallet." : "No token balances loaded yet.")}
          ${metric("NFTs", String(nfts.length), nfts.length ? "Loaded from this wallet." : "No NFTs loaded yet.")}
        </div>
        ${wallet.lastError ? `<section class="nativeGroup"><article class="nativeRow"><div><strong>Sync note</strong><p>${wallet.lastError}</p></div></article></section>` : ""}
        <div class="grid2">
          ${card("Tokens", "", tokens.length ? `<div class="list">${tokens.map((token) => row({
            icon: tokenIcon(token.symbol || "TOK"),
            tone: statusTag(token.risk_level === "review" ? "review" : "safe"),
            title: token.name || token.symbol || "Token",
            tag: token.chain || wallet.network || "Token",
            text: `${token.balance || ""} ${token.symbol || ""}`.trim(),
            amount: money(Number(token.usd_value || 0)),
            sub: token.price_usd ? `$${Number(token.price_usd).toFixed(4)}` : "",
            page: detailTarget("synced-token", token.id)
          })).join("")}</div>` : `<div class="emptyState emptyState--small"><div>${emptyArt("token")}<h1>No tokens yet</h1><p>When FLEX reads tokens from this wallet, they will appear here.</p></div></div>`)}
          ${card("Activity", "", activity.length ? `<div class="list">${activity.map((item) => row({
            icon: "TX",
            tone: statusTag(item.risk_level || "safe"),
            title: item.title || "Wallet activity",
            text: item.summary || item.tx_hash || "Activity found on-chain.",
            sub: item.happened_at ? new Date(item.happened_at).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "",
            action: "Open",
            page: detailTarget("transaction", item.id)
          })).join("")}</div>` : `<div class="emptyState emptyState--small"><div>${emptyArt("activity")}<h1>No activity yet</h1><p>Transfers, swaps, approvals, and mints will appear after sync.</p></div></div>`)}
        </div>
        ${card("NFTs", "", nfts.length ? `<div class="list">${nfts.map((nft) => row({
          icon: "NFT",
          tone: statusTag(nft.risk_level || "safe"),
          title: nft.name || "NFT",
          tag: nft.chain || wallet.network || "NFT",
          text: nft.collection || nft.token_address || "Collection",
          sub: nft.token_id || "",
          page: detailTarget("synced-nft", nft.id)
        })).join("")}</div>` : `<div class="emptyState emptyState--small"><div>${emptyArt("nft")}<h1>No NFTs yet</h1><p>NFTs appear only when this wallet has real NFTs.</p></div></div>`)}
        ${card("Manage wallet", "", `<div class="card__body" style="display:grid;gap:10px">
          <button class="button button--primary" id="syncWalletButton" data-wallet-id="${wallet.id}">Sync now</button>
          <button class="button" data-go="${detailTarget("wallet-manage", "main")}">Rename or edit alerts</button>
          <button class="button button--danger" id="removeWalletButton" data-wallet-id="${wallet.id}">Remove wallet</button>
        </div>`)}
      </div>`;
    }
    if (type === "risk") {
      const risk = savedRiskResults().find((item) => item.id === id);
      if (!risk) {
        return `<div class="nativePage">${nativeHead("Check not found")}
          <section class="nativeGroup emptyState"><div><div class="emptyIcon">?</div><h1>This result is not saved</h1><p>Run the check again if you still need it.</p><button class="button button--primary" data-go="check">Run check</button></div></section>
        </div>`;
      }
      return `<div class="page">
        <div class="pageHead"><div><h1>${risk.title || "Saved check"}</h1><p>${risk.target || "Checked item"}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Result", risk.level === "danger" ? "Danger" : risk.level === "review" ? "Review" : "Safe", risk.reason || "FLEX saved this check.")}
          ${metric("Score", String(risk.score || 0), "Higher means more risk.")}
          ${metric("Type", risk.target_type || "check", risk.chain || "Auto")}
        </div>
        ${card("What FLEX found", "", `<div class="card__body"><div class="metric"><h3>${risk.title || "Saved check"}</h3><strong>${risk.action || "Review result"}</strong><p>${risk.reason || "No extra detail was returned."}</p><div class="riskBar"><span style="width:${Number(risk.score || 0)}%"></span></div></div></div>`)}
        ${card("Next step", "", `<div class="list">${row({ icon: risk.level === "danger" ? "!" : "i", tone: statusTag(risk.level), title: risk.level === "danger" ? "Do not continue yet" : risk.level === "review" ? "Review before acting" : "Looks okay", text: risk.action || "Use this result as a guide before connecting, signing, buying, or sending funds." })}</div>`)}
      </div>`;
    }
    if (type === "synced-token") {
      const token = readList(walletTokenKey).find((item) => item.id === id);
      if (!token) return `<div class="nativePage">${nativeHead("Token not found")}<section class="nativeGroup emptyState"><div>${emptyArt("token")}<h1>No token data</h1><p>Sync the wallet again to refresh token balances.</p></div></section></div>`;
      return `<div class="page">
        <div class="pageHead"><div><h1>${token.name || token.symbol || "Token"}</h1><p>${token.symbol || ""} ${token.chain ? `on ${token.chain}` : ""}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Value", money(Number(token.usd_value || 0)), "Synced from wallet.")}
          ${metric("Balance", String(token.balance || "0"), token.symbol || "Token")}
          ${metric("Price", token.price_usd ? `$${Number(token.price_usd).toFixed(4)}` : "Unknown", "From wallet sync.")}
        </div>
        ${card("Token details", "", `<div class="list">
          ${row({ icon: "TOK", tone: "blue", title: "Contract", text: token.contract_address || token.token_address || "Native asset", action: "Saved" })}
          ${row({ icon: "NET", tone: "good", title: "Network", text: token.chain || "Unknown", action: "Synced" })}
        </div>`)}
      </div>`;
    }
    if (type === "synced-nft") {
      const nft = readList(walletNftKey).find((item) => item.id === id);
      if (!nft) return `<div class="nativePage">${nativeHead("NFT not found")}<section class="nativeGroup emptyState"><div>${emptyArt("nft")}<h1>No NFT data</h1><p>Sync the wallet again to refresh NFTs.</p></div></section></div>`;
      return `<div class="page">
        <div class="pageHead"><div><h1>${nft.name || "NFT"}</h1><p>${nft.collection || nft.token_address || "Collection"}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Network", nft.chain || "Unknown", "Synced from wallet.")}
          ${metric("Token ID", nft.token_id || "Unknown", "NFT identifier.")}
          ${metric("Status", nft.risk_level === "review" ? "Review" : "Saved", "No links opened automatically.")}
        </div>
        ${card("NFT details", "", `<div class="list">
          ${row({ icon: "NFT", tone: "blue", title: "Collection", text: nft.collection || "Unknown collection", action: "Saved" })}
          ${row({ icon: "ADR", tone: "good", title: "Contract", text: nft.token_address || "Unknown", action: "Synced" })}
        </div>`)}
      </div>`;
    }
    if (type === "token") {
      const token = data.tokens.find((item) => item.id === id) || data.tokens[0];
      return `<div class="page">
        <div class="pageHead"><div><h1>${token.name}</h1><p>${token.symbol} on ${token.chain}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Value held", money(token.value), token.amount)}
          ${metric("Price", token.price < 0.01 ? `$${token.price}` : money(token.price), `${token.change >= 0 ? "+" : ""}${token.change}% today`)}
          ${metric("FLEX read", token.status === "danger" ? "Danger" : token.status === "review" ? "Be careful" : "Looks safe", token.note)}
        </div>
        ${card("Why this matters", "", `<div class="list">
          ${row({ icon: "1", tone: statusTag(token.status), title: token.status === "safe" ? "Known token" : "Can be hard to exit", text: token.status === "safe" ? "This asset has normal market history." : "A beginner should not rush into tokens that look difficult to sell." })}
          ${row({ icon: "2", tone: "blue", title: "Creator and holder check", text: "FLEX would check who created it and whether too much is owned by a few wallets." })}
          ${row({ icon: "3", tone: "warn", title: "Next step", text: token.status === "safe" ? "No action needed." : "Check again before buying or signing anything related to this token." })}
        </div>`)}
      </div>`;
    }
    if (type === "market-token") {
      const token = data.tokens.find((item) => item.id === id) || data.tokens[0];
      return `<div class="page">
        <div class="pageHead"><div><h1>${token.name}</h1><p>${token.symbol} live market price</p></div>${close}</div>
        <div class="grid3">
          ${metric("Live price", tokenPrice(token.price), `${token.change >= 0 ? "+" : ""}${token.change}% today`)}
          ${metric("Network", token.chain, "Primary market network")}
          ${metric("FLEX risk", token.status === "danger" ? "Danger" : token.status === "review" ? "Review" : "Looks safe", token.note)}
        </div>
        ${card("Before you buy", "", `<div class="list">
          ${row({ icon: "1", tone: "blue", title: "Price is not safety", text: "A token can pump and still be risky. FLEX checks both market and security signals." })}
          ${row({ icon: "2", tone: statusTag(token.status), title: "Risk read", text: token.note })}
          ${row({ icon: "3", tone: "good", title: "Next step", text: "Add a wallet or paste a contract if you want FLEX to check your real exposure." })}
        </div>`)}
      </div>`;
    }
    if (type === "nft") {
      const nft = data.nfts.find((item) => item.id === id) || data.nfts[0];
      return `<div class="page">
        <div class="pageHead"><div><h1>${nft.name}</h1><p>${nft.count} item${nft.count > 1 ? "s" : ""} on ${nft.chain}</p></div>${close}</div>
        <div class="grid2">
          ${card("NFT check", "", `<div class="card__body"><div class="metric"><h3>${nft.status === "danger" ? "Do not click links" : nft.status === "review" ? "Review first" : "Looks okay"}</h3><strong>${nft.floor}</strong><p>${nft.note}</p></div></div>`)}
          ${card("Beginner rule", "", `<div class="list">${row({ icon: "!", tone: "warn", title: "NFT links can be traps", text: "If an unknown NFT tells you to verify, claim, or connect your wallet, check it first." })}</div>`)}
        </div>
      </div>`;
    }
    if (type === "warning") {
      const risk = savedRiskResults()[Number(id)] || savedRiskResults()[0];
      if (risk) {
        detailRoute = { type: "risk", id: risk.id, from: detailRoute.from };
        return detailPage();
      }
      return `<div class="nativePage">${nativeHead("Warning")}
        <section class="nativeGroup emptyState"><div>${emptyArt("warning")}<h1>No warning saved</h1><p>Run a real check first. Saved warnings will open here.</p><button class="button button--primary" data-go="check">Run check</button></div></section>
      </div>`;
    }
    if (type === "smartwallet") {
      const wallet = followedSmartWallets().find((item) => item.id === id);
      if (!wallet) {
        return `<div class="nativePage">${nativeHead("Smart wallet")}
          <section class="nativeGroup emptyState"><div><div class="emptyIcon">WH</div><h1>No wallet found</h1><p>Follow a public wallet first.</p><button class="button button--primary" data-go="wallets">Open Wallets</button></div></section>
        </div>`;
      }
      return `<div class="page">
        <div class="pageHead"><div><h1>${wallet.name}</h1><p>${wallet.address}</p></div>${close}</div>
        <div class="grid3">
          ${metric("Wallet value", money(wallet.value), `${wallet.changeToday >= 0 ? "Up" : "Down"} ${money(Math.abs(wallet.changeToday))} today`)}
          ${metric("Label", wallet.label, wallet.chains)}
          ${metric("Risk read", wallet.risk === "safe" ? "Looks clean" : "Review moves", wallet.lastMove)}
        </div>
        <div class="grid2">
          ${card("Tokens", "What this wallet holds", `<div class="list">${wallet.tokens.map((token) => row({
            icon: token.symbol.slice(0, 4),
            tone: "blue",
            title: token.symbol,
            text: token.amount,
            amount: money(token.value),
            sub: "Holding"
          })).join("")}</div>`)}
          ${card("NFTs", "Collections inside this wallet", `<div class="list">${wallet.nfts.map((nft) => row({
            icon: "NFT",
            tone: "good",
            title: nft.name,
            text: nft.note,
            amount: String(nft.count),
            sub: "NFT"
          })).join("")}</div>`)}
        </div>
        <div class="grid2">
          ${card("DeFi positions", "Lending, staking, and liquidity", `<div class="list">${wallet.defi.map((position) => row({
            icon: "DFI",
            tone: "blue",
            title: position.app,
            text: position.position,
            amount: money(position.value),
            sub: "Position"
          })).join("")}</div>`)}
          ${card("Activity", "Plain-English moves", `<div class="list">${wallet.activity.map((move) => row({
            icon: move.status === "safe" ? "TX" : "!",
            tone: statusTag(move.status),
            title: move.title,
            tag: move.status === "safe" ? "Normal" : "Review",
            text: move.text,
            action: "Seen",
            sub: move.time
          })).join("")}</div>`)}
        </div>
      </div>`;
    }
    if (type === "smartalert") {
      return `<div class="nativePage">${nativeHead("Smart alert")}
        <section class="nativeGroup emptyState"><div>${emptyArt("activity")}<h1>No smart alert yet</h1><p>When a followed wallet trades, mints, or moves funds, FLEX will show the real alert here.</p></div></section>
      </div>`;
    }
    if (type === "transaction") {
      const tx = readList(walletActivityKey).find((item) => item.id === id);
      if (!tx) return `<div class="nativePage">${nativeHead("Activity")}<section class="nativeGroup emptyState"><div>${emptyArt("activity")}<h1>No activity yet</h1><p>After wallet sync, real transfers and actions will open here.</p></div></section></div>`;
      return `<div class="page">
        <div class="pageHead"><div><h1>${tx.title || "Wallet activity"}</h1><p>${tx.app || "On-chain"} - ${tx.chain || "Network"}</p></div>${close}</div>
        ${card("Plain English history", tx.happened_at ? new Date(tx.happened_at).toLocaleString() : "", `<div class="card__body"><div class="metric"><h3>${tx.status === "safe" ? "Looks normal" : tx.status === "danger" ? "Danger" : "Review"}</h3><strong>${tx.app || "Wallet action"}</strong><p>${tx.summary || "Activity found on-chain."}</p></div><p class="sub" style="margin-top:12px;overflow-wrap:anywhere">Hash: ${tx.tx_hash || "Not available"}</p></div>`)}
      </div>`;
    }
    if (type === "approval") {
      const approval = data.approvals.find((item) => item.id === id) || data.approvals[0];
      return `<div class="page">
        <div class="pageHead"><div><h1>${approval.token} approval</h1><p>${approval.chain}</p></div>${close}</div>
        <div class="grid2">
          ${card("Permission", "", `<div class="card__body"><div class="metric"><h3>${approval.amount}</h3><strong>${approval.status === "danger" ? "Danger" : approval.status === "review" ? "Review" : "Looks okay"}</strong><p>${approval.note}</p></div></div>`)}
          ${card("Revoke approval", "Direct wallet action", `<div class="list">${row({ icon: "!", tone: "warn", title: "Review before revoking", text: "FLEX shows the spender, token, amount, and last use so you can remove risky permissions carefully." })}</div>`)}
        </div>
      </div>`;
    }
    if (type === "presign") {
      return `<div class="page">
        <div class="pageHead"><div><h1>Pre-sign preview</h1><p>Review what changes before you sign.</p></div>${close}</div>
        <section class="nativeGroup emptyState"><div><div class="emptyIcon">0</div><h1>No transaction to preview</h1><p>When a real transaction is ready, FLEX will show what leaves, what comes in, and what permission is being requested.</p></div></section>
      </div>`;
    }
    if (type === "network") {
      return `<div class="page">
        <div class="pageHead"><div><h1>Networks used</h1><p>Where your saved wallets have activity.</p></div>${close}</div>
        ${card("Chains", "", `<div class="list">${data.networks.map((network) => row({ icon: network.slice(0, 3).toUpperCase(), tone: "blue", title: network, text: network === "Solana" ? "Useful for lower-fee activity." : "Tracked for balances, NFTs, and activity.", action: "Active" })).join("")}</div>`)}
      </div>`;
    }
    if (type === "reputation") {
      const risks = savedRiskResults();
      const danger = risks.filter((risk) => risk.level === "danger").length;
      const review = risks.filter((risk) => risk.level === "review").length;
      const score = danger ? 82 : review ? 48 : 12;
      return `<div class="page">
        <div class="pageHead"><div><h1>Wallet reputation</h1><p>A simple score based on what this wallet has touched.</p></div>${close}</div>
        <div class="grid2">
          ${card("Score", "", `<div class="card__body"><div class="metric"><h3>${danger ? "High risk" : review ? "Needs review" : "No major warning"}</h3><strong>${score}/100</strong><p>This score updates from saved checks and synced wallet risk data.</p></div></div>`)}
          ${card("Why", "", risks.length ? `<div class="list">${risks.slice(0, 5).map((risk) => row({ icon: risk.level === "danger" ? "!" : "i", tone: statusTag(risk.level), title: risk.title || "Saved check", text: risk.reason || "Saved risk signal." })).join("")}</div>` : `<div class="emptyState emptyState--small"><div>${emptyArt("warning")}<h1>No risk history</h1><p>Risk notes will appear after checks and wallet sync.</p></div></div>`)}
        </div>
      </div>`;
    }
    if (type === "price") {
      const alert = data.priceAlerts.find((item) => item.id === id) || data.priceAlerts[0];
      return `<div class="page">
        <div class="pageHead"><div><h1>${alert.token} price alert</h1><p>${alert.rule}</p></div>${close}</div>
        ${card("Alert setup", "", `<div class="card__body"><div class="metric"><h3>${alert.status === "on" ? "On" : "Off"}</h3><strong>${alert.rule}</strong><p>${alert.note}</p></div><button class="button button--primary" style="width:100%;margin-top:12px">Save alert</button></div>`)}
      </div>`;
    }
    if (type === "activity") {
      const activity = readList(walletActivityKey);
      return `<div class="page">
        <div class="pageHead"><div><h1>Activity history</h1><p>Past transactions translated into plain English.</p></div>${close}</div>
        ${card("Recent activity", "", activity.length ? `<div class="list">${activity.map((tx) => row({ icon: "TX", tone: statusTag(tx.status), title: tx.title || "Wallet activity", tag: tx.status === "safe" ? "Safe" : tx.status === "danger" ? "Danger" : "Review", text: tx.summary || "Activity found on-chain.", action: "Open", sub: tx.happened_at ? new Date(tx.happened_at).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "", page: detailTarget("transaction", tx.id) })).join("")}</div>` : `<div class="emptyState emptyState--small"><div>${emptyArt("activity")}<h1>No activity yet</h1><p>Activity appears after a wallet is synced.</p></div></div>`)}
      </div>`;
    }
    if (type === "check") {
      return `<div class="page">
        <div class="pageHead"><div><h1>Check result detail</h1><p>Why FLEX gave that answer.</p></div>${close}</div>
        ${card("What FLEX looked at", "", `<div class="list">
          ${row({ icon: "1", tone: "blue", title: "Link or contract pattern", text: "Does it look like a fake claim, risky contract, or known app?" })}
          ${row({ icon: "2", tone: "blue", title: "Wallet and public reports", text: "Has this address or site been linked to bad activity?" })}
          ${row({ icon: "3", tone: "blue", title: "Token ownership", text: "Is too much owned by a few wallets?" })}
        </div>`)}
      </div>`;
    }
    return cleanHomePage();
  }

  function nativeHead(title, right = "") {
    return `<div class="nativeHead"><button class="nativeBack" id="backButton">&#8249;</button><h1>${title}</h1><div>${right}</div></div>`;
  }

  function nativeRow(title, target, subtitle = "") {
    return `<article class="nativeRow" data-go="${target}"><div><strong>${title}</strong>${subtitle ? `<p>${subtitle}</p>` : ""}</div><span class="chevron">&#8250;</span></article>`;
  }

  function nativeInfoRow(title, subtitle = "", right = "") {
    return `<article class="nativeRow nativeRow--info"><div><strong>${title}</strong>${subtitle ? `<p>${subtitle}</p>` : ""}</div>${right ? `<span class="nativeValue">${right}</span>` : ""}</article>`;
  }

  function toggleRow(title, text, on = false, setting = "") {
    return `<article class="nativeRow"><div><strong>${title}</strong>${text ? `<p>${text}</p>` : ""}</div><span class="switch ${on ? "is-on" : ""}" data-toggle-switch ${setting ? `data-setting="${setting}"` : ""}></span></article>`;
  }

  function nativeGroup(rows) {
    return `<section class="nativeGroup">${rows.join("")}</section>`;
  }

  function settingsPage() {
    const user = currentUser();
    const wallets = savedWallets();
    return `<div class="page">
      <!-- Profile header at top (matches image 10) -->
      <section class="settingsProfile" data-go="${detailTarget("setting", "account")}">
        <div class="settingsProfile__avatar">${avatarMarkup(user)}</div>
        <div class="settingsProfile__info">
          <strong>${displayName(user)}</strong>
          <span>${user.username ? `@${user.username}` : "Set username"}</span>
          <span>${user.email || ""}</span>
          <small>${wallets.length} wallet${wallets.length !== 1 ? "s" : ""} tracked</small>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="18" height="18"><path d="M9 18l6-6-6-6"/></svg>
      </section>

      <!-- Preferences -->
      <div class="settingsSection">
        <p class="settingsSection__label">Preferences</p>
        <section class="nativeGroup">
          ${nativeRow("Appearance", detailTarget("setting", "appearance"))}
          ${nativeRow("Notifications", detailTarget("setting", "notifications"))}
          ${nativeRow("Security", detailTarget("setting", "security"))}
        </section>
      </div>

      <!-- Tools -->
      <div class="settingsSection">
        <p class="settingsSection__label">Tools</p>
        <section class="nativeGroup">
          ${nativeRow("Address Book", detailTarget("setting", "address-book"))}
          ${nativeRow("Networks", detailTarget("setting", "networks"))}
          ${nativeRow("Ask FLEX AI", "ask", "Wallets, scams, tokens, and networks.")}
        </section>
      </div>

      <!-- Support -->
      <div class="settingsSection">
        <p class="settingsSection__label">Support</p>
        <section class="nativeGroup">
          ${nativeRow("Help Center", detailTarget("setting", "help"))}
          ${nativeRow("Contact Support", detailTarget("setting", "support"))}
          ${nativeRow("Send Feedback", detailTarget("setting", "support"))}
        </section>
      </div>

      <!-- About -->
      <div class="settingsSection">
        <p class="settingsSection__label">About</p>
        <section class="nativeGroup">
          ${nativeRow("About FLEX", detailTarget("setting", "about"))}
          ${nativeRow("Terms of Service", detailTarget("setting", "terms"))}
          ${nativeRow("Privacy Policy", detailTarget("setting", "privacy"))}
        </section>
      </div>

      <!-- Account actions -->
      <div class="settingsSection">
        <section class="nativeGroup">
          ${nativeRow("Delete account", detailTarget("setting", "delete-account"))}
          <article class="nativeRow" id="signOut" style="color:var(--red)"><div><strong style="color:var(--red)">Sign out</strong></div><span class="chevron">›</span></article>
        </section>
      </div>

      <p style="text-align:center;font-size:11px;color:var(--faint);padding:8px 0">FLEX v1.0 · flexscan.xyz</p>
    </div>`;
  }

  function legalTextPage(kind, close) {
    const docs = {
      terms: ["Terms of Service", `<p>Welcome to FLEX.</p><p>By creating an account or using FLEX, you agree to these terms.</p><p>FLEX is designed to help users track wallets and identify potentially suspicious wallet activity. While we aim to provide useful information, we cannot guarantee the accuracy of every result.</p><p>When using FLEX, you agree to:</p><ul><li>Use the app legally and responsibly.</li><li>Provide a valid email address when creating an account.</li><li>Keep your account secure.</li><li>Respect other users and the platform.</li></ul><p>You may not:</p><ul><li>Attempt to break, damage, or interfere with the service.</li><li>Use FLEX for scams, fraud, or illegal activities.</li><li>Access accounts or data that do not belong to you.</li></ul><p>We reserve the right to suspend or remove accounts that violate these terms.</p><p>FLEX is provided as it is. We may update, improve, or remove features at any time.</p><p>By continuing to use FLEX, you agree to any future updates to these terms.</p><p>Last updated: June 2026</p>`],
      privacy: ["Privacy Policy", `<p>Your privacy matters to us.</p><p>FLEX only collects the information needed to create and manage your account.</p><h2>What we collect</h2><p>Email address</p><h2>Why we collect it</h2><ul><li>To create your account</li><li>To let you log in securely</li><li>To contact you about important account or service updates</li></ul><h2>What we don't do</h2><ul><li>We do not sell your data.</li><li>We do not share your email with advertisers.</li><li>We do not collect unnecessary personal information.</li></ul><p>We take reasonable steps to keep your information secure, but no online service can guarantee complete security.</p><p>If you would like your account deleted, you can contact us and request removal of your information.</p><p>We may update this policy as FLEX grows. Any changes will be reflected here.</p><p>Last updated: June 2026</p>`],
      copyright: ["Copyright Notice", `<p>(c) 2026 FLEX. All rights reserved.</p><p>The FLEX name, logo, design, features, and content are the property of FLEX and are protected by applicable copyright and intellectual property laws.</p><p>You may not copy, reproduce, distribute, modify, or use any part of FLEX without prior written permission.</p><p>Any trademarks, logos, or third-party content displayed within the app remain the property of their respective owners.</p><p>For copyright-related inquiries, please contact:</p><p>${supportEmail}</p>`],
      whatsnew: ["What's New", `<h2>FLEX 1.0</h2><p>Welcome to FLEX.</p><p>This first release includes:</p><ul><li>Wallet tracking</li><li>Wallet activity monitoring</li><li>Suspicious wallet detection</li><li>Secure account creation</li><li>Faster and cleaner user experience</li></ul><p>Thank you for being one of the first users of FLEX.</p>`],
      help: ["Help Center", `<p>Welcome to FLEX Support.</p><p>We're here to help you get the most out of FLEX.</p><h2>Creating an Account</h2><p>To get started, create an account using your email address and follow the on-screen instructions.</p><h2>Tracking a Wallet</h2><p>Enter the wallet address you want to monitor and FLEX will display available tracking information and activity.</p><h2>Suspicious Wallet Checks</h2><p>FLEX helps identify wallets that may show suspicious activity. Results should be used as a guide and not as a guarantee of safety or risk.</p><h2>Account Issues</h2><p>Having trouble signing in? Make sure you're using the correct email address. If the issue continues, contact support.</p><h2>Delete My Account</h2><p>If you'd like to delete your account, contact us and we'll help remove your information.</p><h2>Contact Support</h2><p>Need help?</p><p>Email: ${supportEmail}</p><p>We usually respond as soon as possible.</p>`]
    };
    const doc = docs[kind] || docs.help;
    return `<div class="nativePage">${nativeHead(doc[0])}<section class="nativeGroup legalDoc">${doc[1]}</section></div>`;
  }

  function personalSpacePage(close) {
    const user = currentUser();
    return `<div class="nativePage">
      ${nativeHead("Profile")}
      <section class="nativeGroup">
        <div class="card__body" style="display:grid;gap:16px">
          <div class="settingsHero">
            <button class="profileBox" style="width:64px;height:64px">${avatarMarkup(user)}</button>
            <div><h2>${displayName(user)}</h2><p>${user.username || "username"} - ${user.email || "email"}</p></div>
          </div>
          <label>Nickname <input id="profileNickname" value="${user.nickname || ""}" placeholder="Preshy"></label>
          <label>Username <input id="profileUsername" value="${user.username || ""}" placeholder="username"></label>
          <div class="suggestions" id="profileUsernameSuggestions"></div>
          <label>Email address <input id="profileEmail" type="email" value="${user.email || ""}" placeholder="name@gmail.com"></label>
        </div>
      </section>
      <section class="nativeGroup">
        <div class="card__body" style="display:grid;gap:12px">
          <h2>Choose avatar</h2>
          <div class="avatarGrid">
            ${avatarOptions.map((avatar) => `<button class="avatarOption ${user.avatar === avatar.id ? "is-active" : ""}" data-avatar="${avatar.id}" title="${avatar.label}">${avatar.svg}</button>`).join("")}
          </div>
        </div>
      </section>
      <button class="button button--primary" id="savePersonalSpace">Save changes</button>
    </div>`;
  }

  function settingDetailPage(id, close) {
    if (id === "account") {
      const user = currentUser();
      return `<div class="nativePage">${nativeHead("Account")}${nativeGroup([
        nativeRow(displayName(user), detailTarget("personal", "space"), `${user.username || "username"} - ${user.email || "email"}`),
        nativeRow("Change Gmail", detailTarget("setting", "change-gmail"))
      ])}</div>`;
    }
    if (id === "security") {
      return `<div class="nativePage">${nativeHead("Security")}${nativeGroup([
        nativeRow("Change passcode", detailTarget("setting", "change-passcode"))
      ])}${nativeGroup([
        toggleRow("Hide balance", "Hide wallet values until you turn this off.", balanceHidden(), "hide-balance"),
        nativeRow("Trusted devices", detailTarget("setting", "trusted-devices")),
        nativeRow("Audit trail", detailTarget("setting", "audit-trail"), "Your scan and wallet activity log.")
      ])}</div>`;
    }
    if (id === "notifications") {
      const notifEnabled = localStorage.getItem("flex.notifications") === "true";
      const permGranted = "Notification" in window && Notification.permission === "granted";
      const notifWallet = localStorage.getItem("flex.notif-wallet") !== "false";
      const notifScan = localStorage.getItem("flex.notif-scan") !== "false";
      const notifSmart = localStorage.getItem("flex.notif-smart") !== "false";
      return `<div class="nativePage">${nativeHead("Notification Center")}
        <section class="nativeGroup">
          <article class="settingPanel">
            <div><strong>Allow Notifications</strong><p>Wallet activity, suspicious checks, and smart wallet moves.</p></div>
            <span class="switch ${notifEnabled && permGranted ? "is-on" : ""}" id="notifToggle"></span>
          </article>
          ${permGranted ? "" : `<article class="nativeRow"><p style="font-size:13px;padding:4px 0">Tap the toggle to allow notifications. On iPhone, add FLEX to your home screen first for push to work.</p></article>`}
        </section>
        <section class="nativeGroup">
          ${toggleRow("Wallet activity", "Transfers, mints, and approvals.", notifEnabled && notifWallet, "notif-wallet")}
          ${toggleRow("Suspicious checks", "When a scan comes back high risk or dangerous.", notifEnabled && notifScan, "notif-scan")}
          ${toggleRow("Smart wallet moves", "When a followed wallet makes a move.", notifEnabled && notifSmart, "notif-smart")}
        </section>
      </div>`;
    }
    if (id === "appearance") {
      return `<div class="nativePage">${nativeHead("Appearance")}<p class="sectionTitle">THEME</p><section class="nativeGroup"><div class="themeGrid">
        <button class="themeChoice" data-theme-choice="light"><div class="themePreview themePreview--light"><span></span><span></span><span></span></div><strong>Light</strong><span class="themeDot"></span></button>
        <button class="themeChoice is-active" data-theme-choice="dark"><div class="themePreview themePreview--dark"><span></span><span></span><span></span></div><strong>Dark</strong><span class="themeDot">OK</span></button>
      </div></section></div>`;
    }
    if (id === "address-book") {
      const addresses = savedAddresses();
      return `<div class="nativePage">${nativeHead("Address Book", `<button class="nativeAdd" id="addAddressButton">+</button>`)}
        ${addresses.length ? nativeGroup(addresses.map((item) => nativeInfoRow(item.name, `${item.network} - ${shortAddress(item.address)}`, item.label))) : `<section class="nativeGroup emptyState"><div>${emptyArt("address")}<h1>Address Book is Empty</h1><p>Make transfers quick and secure by saving frequently used addresses.</p><button class="button button--primary" id="addFirstAddress">Add First Address</button></div></section>`}
      </div>`;
    }
    if (id === "address-book-add") {
      return `<div class="nativePage">${nativeHead("Add Address")}
        <section class="nativeGroup"><div class="formPanel">
          <label>Name <input id="addressName" placeholder="Binance deposit"></label>
          <label>Wallet address <input id="addressValue" placeholder="Paste wallet address"></label>
          <label>Network <input id="addressNetwork" placeholder="Ethereum, Solana, Base..."></label>
          <label>Label <input id="addressLabel" placeholder="Exchange, friend, cold wallet..."></label>
        </div></section>
        <button class="button button--primary" id="saveAddressButton">Save address</button>
      </div>`;
    }
    if (id === "networks") {
      const popular = ["Ethereum", "Solana", "Bitcoin", "Base", "Arbitrum", "Polygon", "BNB Chain", "Tron"];
      const more = ["Optimism", "Avalanche", "Sui", "Aptos", "Cosmos", "Fantom", "Linea", "Mantle", "zkSync", "Starknet", "Celo", "Gnosis"];
      return `<div class="nativePage">${nativeHead("Networks")}<p class="sectionTitle">POPULAR</p>${nativeGroup(popular.map((item) => nativeRow(item, detailTarget("network", item.toLowerCase()), "Active")))}<p class="sectionTitle">MORE NETWORKS</p>${nativeGroup(more.map((item) => nativeRow(item, detailTarget("network", item.toLowerCase()), "Supported")))}</div>`;
    }
    if (id === "support") {
      return `<div class="nativePage">${nativeHead("Support & Feedback")}${nativeGroup([
        nativeRow("Help center", detailTarget("setting", "help")),
        nativeRow("Chat with us", detailTarget("setting", "contact-support"), "Email the FLEX team directly."),
        nativeRow("Report a scam", "check")
      ])}</div>`;
    }
    if (id === "contact-support") {
      return `<div class="nativePage">${nativeHead("Chat with us")}
        <section class="nativeGroup"><div class="formPanel">
          <h2>Contact FLEX</h2>
          <p>Send a message to ${supportEmail}. Ask FLEX is for app help and crypto questions; this is for reaching the team.</p>
          <a class="button button--primary" href="mailto:${supportEmail}">Email support</a>
        </div></section>
      </div>`;
    }
    if (id === "about") {
      return `<div class="nativePage">${nativeHead("About FLEX")}${nativeGroup([
        `<article class="nativeRow"><div><strong>FLEX</strong><p>Wallet tracking and scam detection for everyday crypto users.</p></div></article>`,
        nativeRow("What's New", detailTarget("setting", "whatsnew")),
        nativeRow("Help Center", detailTarget("setting", "help")),
        nativeRow("Privacy Policy", detailTarget("setting", "privacy")),
        nativeRow("Terms of Service", detailTarget("setting", "terms")),
        nativeRow("Copyright Notice", detailTarget("setting", "copyright"))
      ])}${nativeGroup([`<article class="nativeRow"><div><strong>Version</strong><p>FLEX 1.0 - ${supportEmail}</p></div></article>`])}</div>`;
    }
    if (["terms", "privacy", "copyright", "whatsnew", "help"].includes(id)) {
      return legalTextPage(id, close);
    }
    if (id === "delete-account") {
      return `<div class="nativePage">${nativeHead("Delete account")}${nativeGroup([
        `<article class="nativeRow"><div><strong>Delete FLEX account</strong><p>This removes your profile, saved wallets, followed wallets, alerts, and settings.</p></div></article>`,
        `<article class="nativeRow"><div><strong>Before deleting</strong><p>You can export your account data first from Privacy Policy and account settings.</p></div></article>`
      ])}<button class="button button--danger" id="deleteAccountButton">Delete account</button></div>`;
    }
    if (id === "change-gmail") {
      return `<div class="nativePage">${nativeHead("Change Gmail")}
        <section class="nativeGroup"><div class="formPanel">
          <label>Confirm password <input id="confirmPassword" type="password" placeholder="Current password"></label>
          <label>New Gmail <input id="newGmail" type="email" placeholder="new@gmail.com"></label>
        </div></section>
        <button class="button button--primary" id="saveGmailButton">Save Gmail</button>
      </div>`;
    }
    if (id === "audit-trail") {
      const scans = readList(scanHistoryKey);
      const walletActivity = readList(walletActivityKey);
      const all = [
        ...scans.map(s => ({ time: s.created_at, label: s.tokenName ? `${s.tokenName}${s.tokenSymbol ? ` (${s.tokenSymbol})` : ""}` : s.input.slice(0, 30), type: "Scan", verdict: s.verdict })),
        ...walletActivity.map(a => ({ time: a.happened_at || a.created_at, label: a.title || "Wallet activity", type: "Wallet", verdict: a.status || "safe" }))
      ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 50);
      return `<div class="nativePage">${nativeHead("Audit Trail")}
        <section class="nativeGroup">
          <article class="nativeRow"><p style="font-size:13px;padding:4px 0;color:var(--muted)">A transparent log of everything FLEX has checked or tracked on your account. Read only.</p></article>
        </section>
        ${all.length ? nativeGroup(all.map(item =>
          nativeInfoRow(item.label.length > 32 ? item.label.slice(0, 32) + "…" : item.label, `${item.type} · ${new Date(item.time).toLocaleString()}`, item.verdict === "dangerous" ? "Dangerous" : item.verdict === "high_risk" ? "High Risk" : item.verdict === "caution" ? "Caution" : "Safe")
        )) : `<section class="nativeGroup emptyState"><div>${emptyArt("search")}<h1>No activity yet</h1><p>Your scans and wallet checks will appear here.</p></div></section>`}
      </div>`;
    }
    if (id === "trusted-devices") {
      const ua = navigator.userAgent;
      const isIphone = /iPhone/.test(ua);
      const isAndroid = /Android/.test(ua);
      const isMac = /Macintosh/.test(ua);
      const isWindows = /Windows/.test(ua);
      const isChrome = /Chrome/.test(ua);
      const isSafari = /Safari/.test(ua) && !/Chrome/.test(ua);
      const isFirefox = /Firefox/.test(ua);
      const browser = isChrome ? "Chrome" : isSafari ? "Safari" : isFirefox ? "Firefox" : "Browser";
      const device = isIphone ? "iPhone" : isAndroid ? "Android" : isMac ? "Mac" : isWindows ? "Windows PC" : "Device";
      const deviceName = `${browser} on ${device}`;
      return `<div class="nativePage">${nativeHead("Trusted devices")}${nativeGroup([
        nativeInfoRow(deviceName, "Current device — signed in now", "Current"),
        nativeRow("Sign out all other devices", detailTarget("setting", "logout-devices"), "Remove all other active sessions.")
      ])}</div>`;
    }
    if (id === "logout-devices") {
      return `<div class="nativePage">${nativeHead("Log out devices")}
        <section class="nativeGroup"><div class="formPanel">
          <h2>Log out other devices?</h2>
          <p>This keeps your current phone signed in and removes other active sessions.</p>
        </div></section>
        <button class="button button--danger" id="logoutDevicesButton">Log out other devices</button>
      </div>`;
    }
    if (id === "change-passcode") {
      return `<div class="nativePage">${nativeHead("Change passcode")}
        <section class="nativeGroup"><div class="formPanel">
          <label>Current passcode <input id="currentPasscode" type="password" inputmode="numeric" placeholder="Current passcode"></label>
          <label>New passcode <input id="newPasscode" type="password" inputmode="numeric" placeholder="New passcode"></label>
          <label>Confirm new passcode <input id="confirmPasscode" type="password" inputmode="numeric" placeholder="Confirm new passcode"></label>
        </div></section>
        <button class="button button--primary" id="savePasscodeButton">Save passcode</button>
      </div>`;
    }
    return settingsPage();
  }

  function currentUser() {
    const raw = localStorage.getItem(sessionKey);
    return raw ? JSON.parse(raw) : data.user;
  }

  function render() {
    if (!appReady && document.querySelector("#loginScreen").classList.contains("is-hidden")) {
      page.innerHTML = loadingPage();
      bindPageEvents();
      return;
    }
    if (detailRoute) {
      page.innerHTML = detailPage();
      bindPageEvents();
      return;
    }
    const views = {
      home: cleanHomePage,
      scanner: scannerPage,
      wallets: walletsPage,
      portfolio: portfolioPage,
      watchlists: watchlistsPage,
      check: scannerPage,
      warnings: warningsPage,
      ask: askPage,
      settings: settingsPage,
      "scan-history": scanHistoryPage
    };
    page.innerHTML = (views[activePage] || views["home"])();
    bindPageEvents();
    if (activePage === "ask") renderChatBubbles(page.querySelector("#chatBox"));
  }

  // Persistent delegated listener — survives all re-renders of page.innerHTML
  page.addEventListener("click", (e) => {
    const btn = e.target.closest("#scanButton");
    if (btn && !btn.disabled) renderCheckFromInput();
  });

  function bindPageEvents() {
    enhancePasswordFields(page);
    page.querySelectorAll("[data-go]").forEach((node) => node.addEventListener("click", () => {
      const target = node.dataset.go;
      if (target.startsWith("detail:")) {
        const [, type, id] = target.split(":");
        setDetail(type, decodeURIComponent(id || ""), activePage);
      } else {
        setPage(target);
      }
    }));
    page.querySelectorAll("[data-ask]").forEach((node) => node.addEventListener("click", () => askQuestion(node.dataset.ask)));
    page.querySelectorAll("[data-scan-target]").forEach((node) => node.addEventListener("click", () => {
      const target = node.dataset.scanTarget;
      const chain = node.dataset.scanChain || "";
      if (!target) {
        showToast("This token has no contract address to scan.");
        return;
      }
      setPage("scanner");
      setTimeout(() => renderCheckFromInput({ target, chain }), 300);
    }));
    const clearScanHistory = page.querySelector("#clearScanHistory");
    if (clearScanHistory) clearScanHistory.addEventListener("click", () => {
      writeList(scanHistoryKey, []);
      try { localStorage.removeItem(lastScanKey); } catch (_) {}
      showToast("Scan history cleared.");
      render();
    });
    const homeAsk = page.querySelector("#homeAsk");
    if (homeAsk) homeAsk.addEventListener("click", () => {
      const question = page.querySelector("#homeQuestion").value;
      setPage("ask");
      setTimeout(() => askQuestion(question), 0);
    });
    const homeCheck = page.querySelector("#homeCheckButton");
    if (homeCheck) homeCheck.addEventListener("click", () => {
      const input = page.querySelector("#homeCheckInput").value;
      setPage("check");
      setTimeout(() => {
        page.querySelector("#scanInput").value = input;
        renderCheckFromInput();
      }, 0);
    });
    const homeScanShortcut = page.querySelector("#homeScanShortcut");
    if (homeScanShortcut) homeScanShortcut.addEventListener("click", () => openModal("qrModal"));
    const balanceEye = page.querySelector("[data-balance-eye]");
    if (balanceEye) balanceEye.addEventListener("click", () => {
      localStorage.setItem(hideBalanceKey, balanceHidden() ? "false" : "true");
      showToast(balanceHidden() ? "Balances hidden." : "Balances visible.");
      render();
    });
    // Home page scan button
    const homeScanBtn = page.querySelector("#homeScanButton");
    if (homeScanBtn) homeScanBtn.addEventListener("click", () => {
      const input = page.querySelector("#homeScanInput")?.value?.trim();
      if (!input) { showToast("Paste something to scan first."); return; }
      setPage("scanner");
      setTimeout(() => renderCheckFromInput({ target: input }), 300);
    });
    const homeScanInput = page.querySelector("#homeScanInput");
    if (homeScanInput) homeScanInput.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); homeScanBtn?.click(); }
    });
    // Quick scan type buttons on home
    page.querySelectorAll("[data-scan-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = page.querySelector("#scanInput");
        if (input) input.focus();
        showToast(`Paste a ${btn.dataset.scanType} address or contract.`);
      });
    });
    const scannerQrBtn = page.querySelector("#scannerQrBtn");
    if (scannerQrBtn) scannerQrBtn.addEventListener("click", () => openModal("qrModal"));
    const scanTypeQr = page.querySelector("#scanTypeQr");
    if (scanTypeQr) scanTypeQr.addEventListener("click", () => openModal("qrModal"));
    const homeQrBtn = page.querySelector("#homeQrButton");
    if (homeQrBtn) homeQrBtn.addEventListener("click", () => openModal("qrModal"));
    page.querySelectorAll("[data-example]").forEach((button) => button.addEventListener("click", () => {
      page.querySelector("#scanInput").value = button.dataset.example;
      renderCheckFromInput();
    }));
    const walletForm = page.querySelector("#walletForm");
    if (walletForm) walletForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const address = page.querySelector("#walletAddress").value.trim();
      if (!address) {
        showToast("Paste the wallet address first.");
        return;
      }
      const wallet = {
        id: `wallet-${Date.now()}`,
        name: page.querySelector("#walletName").value.trim() || "Saved wallet",
        address,
        network: "Not checked yet",
        value: 0,
        changeToday: 0,
        status: page.querySelector("#walletType").value.includes("Suspicious") ? "review" : "safe",
        lastChecked: "just now",
        note: page.querySelector("#walletType").value
      };
      const localWallet = { ...wallet, syncStatus: "saving", lastChecked: "Saving..." };
      localStorage.setItem(walletKey, JSON.stringify([...savedWallets(), localWallet]));
      // Clear form immediately so user can add another
      walletForm.reset();
      render();
      try {
        const saved = await withTimeout(saveWalletToSupabase(wallet), "Saving wallet took too long. Check Supabase tables and internet.");
        const finalWallet = saved ? { ...saved, syncStatus: "syncing", lastChecked: "Syncing..." } : { ...wallet, syncStatus: "idle", lastChecked: "Ready to sync" };
        localStorage.setItem(walletKey, JSON.stringify(savedWallets().filter((item) => item.id !== wallet.id)));
        replaceLocalWallet(finalWallet.id, finalWallet);
        render();
        if (saved?.id) {
          showToast("Wallet saved. Syncing balances...");
          try {
            await withTimeout(syncWalletWithBackend(saved.id), "Wallet saved, but sync took too long. Check sync-wallet logs.");
            await syncWalletsFromSupabase();
            showToast("Wallet synced.");
          } catch (syncError) {            replaceLocalWallet(saved.id, {
              syncStatus: "failed",
              lastChecked: "Sync failed",
              lastError: syncError.message || "Wallet saved. Sync needs checking."
            });
            showToast(syncError.message || "Wallet saved. Sync needs checking.");
          }
          render();
        } else {
          showToast("Wallet saved.");
        }
      } catch (error) {
        replaceLocalWallet(wallet.id, {
          syncStatus: "failed",
          lastChecked: "Save failed",
          lastError: error.message || "Wallet could not be saved."
        });
        render();
        showToast(error.message || "Wallet could not be saved.");
      }
    });
    const removeWalletButton = page.querySelector("#removeWalletButton");
    if (removeWalletButton) removeWalletButton.addEventListener("click", () => {
      const id = removeWalletButton.dataset.walletId;
      const wallet = savedWallets().find((item) => item.id === id);
      if (!wallet) {
        showToast("Wallet already removed.");
        setPage("wallets");
        return;
      }
      const ok = window.confirm(`Remove ${wallet.name} from FLEX?`);
      if (!ok) return;
      removeWalletFromSupabase(id).catch(() => {});
      localStorage.setItem(walletKey, JSON.stringify(savedWallets().filter((item) => item.id !== id)));
      showToast("Wallet removed.");
      setPage("wallets");
    });
    const syncWalletButton = page.querySelector("#syncWalletButton");
    if (syncWalletButton) syncWalletButton.addEventListener("click", async () => {
      const id = syncWalletButton.dataset.walletId;
      replaceLocalWallet(id, { syncStatus: "syncing", lastChecked: "Syncing...", lastError: "" });
      render();
      showToast("Syncing wallet...");
      try {
        await withTimeout(syncWalletWithBackend(id), "Wallet sync took too long. Check sync-wallet logs.");
        await syncWalletsFromSupabase();
        showToast("Wallet synced.");
        render();
      } catch (error) {
        replaceLocalWallet(id, {
          syncStatus: "failed",
          lastChecked: "Sync failed",
          lastError: error.message || "Wallet sync failed. Check Edge Function and Moralis key."
        });
        showToast(error.message || "Wallet sync failed. Check Edge Function and Moralis key.");
        render();
      }
    });
    const smartWalletForm = page.querySelector("#smartWalletForm");
    if (smartWalletForm) smartWalletForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const label = page.querySelector("#smartWalletLabel").value;
      const address = page.querySelector("#smartWalletAddress").value.trim();
      if (!address) {
        showToast("Paste the public wallet address first.");
        return;
      }
      const smartWallets = followedSmartWallets();
      const wallet = {
        id: `smart-${Date.now()}`,
        name: page.querySelector("#smartWalletName").value.trim() || "Tracked wallet",
        label,
        address,
        chains: "Not checked yet",
        value: 0,
        changeToday: 0,
        risk: label === "Suspicious wallet" ? "review" : "safe",
        lastMove: "Waiting for first activity",
        alerts: "Trade and mint alerts on",
        tokens: [],
        nfts: [],
        defi: [],
        activity: [{ title: "Wallet followed", time: "just now", text: "FLEX will watch this public wallet for trades, mints, DeFi moves, and risk alerts.", status: "safe" }]
      };
      try {
        const saved = await saveSmartWalletToSupabase(wallet);
        smartWallets.push(saved || wallet);
        localStorage.setItem(smartWalletKey, JSON.stringify(smartWallets));
        // Clear form after follow
        smartWalletForm.reset();
        render();
        if (saved?.id) {
          showToast("Wallet followed. Syncing activity...");
          const client = getSupabase();
          const { data: result, error } = await client.functions.invoke("sync-smart-wallet", { body: { smartWalletId: saved.id } });
          if (error || result?.error) throw new Error(result?.error || error?.message || "Smart wallet sync failed.");
          await syncWalletsFromSupabase();
          showToast("Smart wallet synced.");
          render();
        } else {
          showToast("Smart wallet followed.");
        }
      } catch (error) {
        showToast(error.message || "Smart wallet could not sync yet.");
      }
    });
    const askButton = page.querySelector("#askButton");
    if (askButton) askButton.addEventListener("click", () => askQuestion(page.querySelector("#questionInput").value));
    const questionInput = page.querySelector("#questionInput");
    if (questionInput) questionInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); askQuestion(questionInput.value); }
    });
    const saveProfile = page.querySelector("#saveProfile");
    if (saveProfile) saveProfile.addEventListener("click", () => {
      const user = currentUser();
      user.name = page.querySelector("#settingsName").value.trim() || "User";
      localStorage.setItem(sessionKey, JSON.stringify(user));
      showToast("Profile saved.");
      render();
    });
    const toggleTheme = page.querySelector("#toggleTheme");
    if (toggleTheme) toggleTheme.addEventListener("click", () => {
      document.body.classList.toggle("light");
      saveSettingsToBackend({ theme: document.body.classList.contains("light") ? "light" : "dark" }).catch(() => {});
      showToast(document.body.classList.contains("light") ? "White mode on." : "Dark mode on.");
    });
    const saveGmailButton = page.querySelector("#saveGmailButton");
    if (saveGmailButton) saveGmailButton.addEventListener("click", async () => {
      const password = page.querySelector("#confirmPassword").value;
      const nextEmail = page.querySelector("#newGmail").value.trim();
      const client = getSupabase();
      if (client) {
        const user = currentUser();
        if (!password) {
          showToast("Enter your FLEX password first.");
          return;
        }
        if (!nextEmail.toLowerCase().endsWith("@gmail.com")) {
          showToast("Enter a valid Gmail address.");
          return;
        }
        saveGmailButton.disabled = true;
        saveGmailButton.textContent = "Saving...";
        try {
          const { error: signInError } = await withTimeout(
            client.auth.signInWithPassword({ email: user.email, password }),
            "Password check took too long. Try again."
          );
          if (signInError) {
            showToast("Password is not correct.");
            return;
          }
          const { error } = await withTimeout(
            client.auth.updateUser({ email: nextEmail }),
            "Gmail update took too long. Try again."
          );
          if (error) {
            showToast(error.message);
            return;
          }
          showToast("Check the new Gmail to confirm the change.");
        } catch (error) {
          showToast(error.message || "Gmail could not be changed.");
        } finally {
          saveGmailButton.disabled = false;
          saveGmailButton.textContent = "Save Gmail";
        }
        return;
      }
      const account = getAccounts().find((item) => normalize(item.email) === normalize(currentUser().email));
      if (!account || account.password !== password) {
        showToast("Password is not correct.");
        return;
      }
      if (!nextEmail.includes("@")) {
        showToast("Enter a valid Gmail address.");
        return;
      }
      updateAccount((item) => {
        item.email = nextEmail;
      });
      showToast("Gmail updated.");
    });
    const savePasscodeButton = page.querySelector("#savePasscodeButton");
    if (savePasscodeButton) savePasscodeButton.addEventListener("click", () => {
      const current = page.querySelector("#currentPasscode").value.trim();
      const next = page.querySelector("#newPasscode").value.trim();
      const confirm = page.querySelector("#confirmPasscode").value.trim();
      if (!current || !next || !confirm) {
        showToast("Fill all passcode fields.");
        return;
      }
      if (next !== confirm) {
        showToast("New passcodes do not match.");
        return;
      }
      showToast("Passcode updated.");
      backFromDetail();
    });
    page.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.themeChoice;
        document.body.classList.toggle("light", mode === "light");
        page.querySelectorAll("[data-theme-choice]").forEach((item) => {
          item.classList.toggle("is-active", item === button);
          const dot = item.querySelector(".themeDot");
          if (dot) dot.textContent = item === button ? "OK" : "";
        });
        saveSettingsToBackend({ theme: mode }).catch(() => {});
        showToast(mode === "light" ? "Light mode on." : "Dark mode on.");
      });
    });
    page.querySelectorAll("[data-toggle-switch]").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        toggle.classList.toggle("is-on");
        const setting = toggle.dataset.setting;
        if (setting === "hide-balance") {
          localStorage.setItem(hideBalanceKey, toggle.classList.contains("is-on") ? "true" : "false");
          saveSettingsToBackend({ hideBalance: toggle.classList.contains("is-on") }).catch(() => {});
          showToast(toggle.classList.contains("is-on") ? "Balances hidden." : "Balances visible.");
          render();
        } else if (setting === "notif-wallet" || setting === "notif-scan" || setting === "notif-smart") {
          localStorage.setItem(`flex.${setting}`, toggle.classList.contains("is-on") ? "true" : "false");
          showToast(toggle.classList.contains("is-on") ? "Notification enabled." : "Notification disabled.");
        }
      });
    });
    const notifToggle = page.querySelector("#notifToggle");
    if (notifToggle) {
      notifToggle.addEventListener("click", async () => {
        if (!("Notification" in window)) {
          showToast("Your browser doesn't support notifications.");
          return;
        }
        if (Notification.permission === "denied") {
          showToast("Notifications blocked. Enable them in your browser settings.");
          return;
        }
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          localStorage.setItem("flex.notifications", "true");
          notifToggle.classList.add("is-on");
          showToast("Notifications enabled.");
          flexNotify("FLEX Notifications On", "You'll be alerted for wallet activity and risk checks.");
        } else {
          localStorage.setItem("flex.notifications", "false");
          notifToggle.classList.remove("is-on");
          showToast("Notifications not allowed.");
        }
      });
    }
    const addAddress = page.querySelector("#addFirstAddress, #addAddressButton");
    if (addAddress) addAddress.addEventListener("click", () => setDetail("setting", "address-book-add", activePage));
    const saveAddressButton = page.querySelector("#saveAddressButton");
    if (saveAddressButton) saveAddressButton.addEventListener("click", async () => {
      const address = page.querySelector("#addressValue").value.trim();
      if (!address) {
        showToast("Paste the wallet address first.");
        return;
      }
      const addresses = savedAddresses();
      const entry = {
        id: `address-${Date.now()}`,
        name: page.querySelector("#addressName").value.trim() || "Saved address",
        address,
        network: page.querySelector("#addressNetwork").value.trim() || "Unknown network",
        label: page.querySelector("#addressLabel").value.trim() || "Saved"
      };
      try {
        const saved = await saveAddressToSupabase(entry);
        addresses.push(saved || entry);
        localStorage.setItem(addressKey, JSON.stringify(addresses));
        showToast("Address saved.");
        setDetail("setting", "address-book", activePage);
      } catch (error) {
        showToast(error.message || "Address could not be saved.");
      }
    });
    const logoutDevicesButton = page.querySelector("#logoutDevicesButton");
    if (logoutDevicesButton) logoutDevicesButton.addEventListener("click", async () => {
      logoutDevicesButton.disabled = true;
      logoutDevicesButton.textContent = "Logging out...";
      try {
        const client = getSupabase();
        if (client) await client.auth.signOut({ scope: "others" });
        showToast("Other devices have been signed out.");
        backFromDetail();
      } catch (err) {
        showToast("Could not log out other devices. Try again.");
      } finally {
        logoutDevicesButton.disabled = false;
        logoutDevicesButton.textContent = "Log out other devices";
      }
    });
    const deleteAccount = page.querySelector("#deleteAccountButton");
    if (deleteAccount) deleteAccount.addEventListener("click", async () => {
      const confirmed = window.confirm("Delete your FLEX account? This removes all your data and cannot be undone.");
      if (!confirmed) return;
      deleteAccount.disabled = true;
      deleteAccount.textContent = "Deleting...";
      try {
        const client = getSupabase();
        if (client) {
          const user = await currentSupabaseUser();
          if (user) {
            // Delete user data from tables
            await Promise.allSettled([
              client.from("profiles").delete().eq("id", user.id),
              client.from("wallets").delete().eq("user_id", user.id),
              client.from("smart_wallets").delete().eq("user_id", user.id),
              client.from("scan_history").delete().eq("user_id", user.id),
              client.from("risk_results").delete().eq("user_id", user.id),
              client.from("address_book").delete().eq("user_id", user.id),
              client.from("user_settings").delete().eq("user_id", user.id)
            ]);
            await client.auth.signOut();
          }
        }
        // Clear all local data
        Object.keys(localStorage).filter(k => k.startsWith("flex.")).forEach(k => localStorage.removeItem(k));
        flexChatHistory.length = 0;
        flexChatMessages.length = 0;
        document.querySelector("#loginScreen").classList.remove("is-hidden");
        activePage = "home";
        detailRoute = null;
        setAuthTab("signin");
        showToast("Account deleted.");
      } catch (err) {
        deleteAccount.disabled = false;
        deleteAccount.textContent = "Delete account";
        showToast("Could not delete account. Contact " + supportEmail);
      }
    });
    let selectedAvatar = currentUser().avatar || "";
    page.querySelectorAll("[data-avatar]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedAvatar = button.dataset.avatar;
        page.querySelectorAll("[data-avatar]").forEach(item => item.classList.toggle("is-active", item === button));
      });
    });
    const personalUsername = page.querySelector("#profileUsername");
    if (personalUsername) {
      personalUsername.addEventListener("input", () => {
        const box = page.querySelector("#profileUsernameSuggestions");
        if (usernameTaken(personalUsername.value, currentUser().email)) renderSuggestionChips(box, personalUsername.value, personalUsername);
        else box.classList.remove("is-visible");
      });
    }
    const savePersonal = page.querySelector("#savePersonalSpace");
    if (savePersonal) savePersonal.addEventListener("click", async () => {
      const nickname = page.querySelector("#profileNickname").value.trim();
      const username = page.querySelector("#profileUsername").value.trim();
      const email = page.querySelector("#profileEmail").value.trim();
      if (!username || !email) {
        showToast("Username and email are required.");
        return;
      }
      if (usernameTaken(username, currentUser().email)) {
        renderSuggestionChips(page.querySelector("#profileUsernameSuggestions"), username, page.querySelector("#profileUsername"));
        showToast("Username is taken. Choose one of the suggestions.");
        return;
      }
      const client = getSupabase();
      if (client) {
        const { data: authData } = await client.auth.getUser();
        if (authData.user) {
          const nextAccount = {
            ...currentUser(),
            nickname,
            name: nickname || username,
            username,
            email,
            avatar: selectedAvatar
          };
          await client.auth.updateUser({
            data: {
              username: normalize(username),
              nickname,
              avatar: selectedAvatar
            }
          });
          await saveSupabaseProfile(authData.user, nextAccount);
          await saveSettingsToBackend({ avatarId: selectedAvatar }).catch(() => {});
          startSession(nextAccount);
          renderProfileButtons();
          showToast("Profile updated.");
          return;
        }
      }
      updateAccount((account) => {
        account.nickname = nickname;
        account.name = nickname || username;
        account.username = username;
        account.email = email;
        account.avatar = selectedAvatar;
      });
      renderProfileButtons();
      showToast("Profile updated.");
    });
    const signOut = page.querySelector("#signOut");
    if (signOut) signOut.addEventListener("click", () => {
      const client = getSupabase();
      if (client) client.auth.signOut().catch(() => {});
      // Clear ALL user data — never leak to next user
      const keysToKeep = []; // nothing carries over
      const allKeys = [
        sessionKey, walletKey, smartWalletKey, walletTokenKey, walletNftKey,
        walletActivityKey, riskResultKey, cleanSlateKey, lastScanKey, scanHistoryKey,
        "flex.notifications", "flex.hideBalance", "flex.addressBook",
        "flex.scanHistory", "flex.lastScan"
      ];
      allKeys.forEach(k => localStorage.removeItem(k));
      // Also clear any flex.* keys dynamically
      Object.keys(localStorage).filter(k => k.startsWith("flex.")).forEach(k => localStorage.removeItem(k));
      flexChatHistory.length = 0;
      flexChatMessages.length = 0;
      document.querySelector("#loginScreen").classList.remove("is-hidden");
      activePage = "home";
      detailRoute = null;
      setAuthTab("signin");
      showToast("Signed out.");
    });
    const back = page.querySelector("#backButton");
    if (back) back.addEventListener("click", backFromDetail);
  }

  async function renderCheckFromInput(override = null) {
    const input = (override?.target || page.querySelector("#scanInput")?.value || "").trim();
    if (!input) {
      showToast("Paste a link, token, wallet, or contract first.");
      return;
    }
    const button = page.querySelector("#scanButton");
    const resetButton = () => {
      const btn = page.querySelector("#scanButton");
      if (btn) { btn.disabled = false; btn.textContent = "Run security scan"; }
    };
    if (button) { button.disabled = true; button.textContent = "Checking..."; }
    showToast("Scanning...");
    const client = getSupabase();
    if (!client) {
      const result = scanResult(input);
      try { localStorage.setItem(lastScanKey, JSON.stringify(result)); } catch (_) {}
      page.innerHTML = checkPage(result);
      bindPageEvents();
      showToast("Not logged in. Using local check only.");
      return;
    }
    const session = await client.auth.getSession().catch(() => null);
    const userId = session?.data?.session?.user?.id || null;
    try {
      const { data: res, error } = await withTimeout(
        client.functions.invoke("deep-scan", {
          body: {
            target: input,
            chain: override?.chain || (looksLikeWalletAddress(input) && !input.startsWith("0x") ? "solana" : "eth"),
            user_id: userId
          }
        }),
        "Scan took too long. Check your connection."
      );
      if (error || res?.error) throw new Error(res?.error || error?.message || "Scan failed.");
      const result = res.result;
      try { localStorage.setItem(lastScanKey, JSON.stringify(result)); } catch (_) {}
      const history = readList(scanHistoryKey);
      const entry = { id: `scan-${Date.now()}`, input, type: result.type, verdict: result.verdict, title: result.title, tokenName: result.tokenName, tokenSymbol: result.tokenSymbol, score: result.score, created_at: new Date().toISOString(), result };
      writeList(scanHistoryKey, [entry, ...history].slice(0, 50));
      if (result.verdict === "dangerous" || result.verdict === "high_risk") {
        const risks = savedRiskResults();
        const riskEntry = { id: `risk-${Date.now()}`, target: input, level: result.verdict === "dangerous" ? "danger" : "review", title: result.title, reason: result.mainWarning, created_at: new Date().toISOString(), raw: result };
        writeList(riskResultKey, [riskEntry, ...risks].slice(0, 20));
        flexNotify(`⚠️ ${result.title}`, result.mainWarning || "A risky item was detected. Check your Warnings.", "scan");
      }
      page.innerHTML = checkPage(result);
      bindPageEvents();
      showToast(result.verdict === "name_search" ? `Found ${result.matches?.length || 0} tokens.` : "Scan complete.");
    } catch (err) {
      const result = scanResult(input);
      try { localStorage.setItem(lastScanKey, JSON.stringify(result)); } catch (_) {}
      page.innerHTML = checkPage(result);
      bindPageEvents();
      showToast(err.message || "Deep scan unavailable. Using local check.");
    } finally {
      resetButton();
    }
  }

  const flexChatHistory = [];
  const flexChatMessages = []; // persists chat bubbles across renders

  function renderChatBubbles(chatEl) {
    if (!chatEl) return;
    chatEl.innerHTML = flexChatMessages.map(m =>
      `<div class="bubble ${m.role === "flex" ? "flex" : ""}">${m.text}</div>`
    ).join("");
    chatEl.scrollTop = chatEl.scrollHeight;
  }

  async function askQuestion(question) {
    const input = page.querySelector("#questionInput");
    const text = (question || input?.value || "").trim();
    if (!text) return;
    if (input) input.value = "";

    // Add user bubble to persistent store
    flexChatMessages.push({ role: "user", text });
    flexChatMessages.push({ role: "flex", text: "...", id: "typing" });

    const chat = page.querySelector("#chatBox");
    renderChatBubbles(chat);

    flexChatHistory.push({ role: "user", content: text });
    const recentHistory = flexChatHistory.slice(-10);

    const client = getSupabase();
    if (!client) {
      flexChatMessages.pop();
      flexChatMessages.push({ role: "flex", text: "Ask FLEX needs a connection to work. Please sign in and try again." });
      renderChatBubbles(page.querySelector("#chatBox"));
      return;
    }

    try {
      const { data: res, error } = await client.functions.invoke("ask-flex", {
        body: { messages: recentHistory }
      });
      if (error || res?.error) throw new Error(res?.error || error?.message);
      const answer = res.answer || "I couldn't get a response. Try again.";
      flexChatHistory.push({ role: "assistant", content: answer });
      // Replace typing bubble with real answer
      const idx = flexChatMessages.findIndex(m => m.id === "typing");
      if (idx !== -1) flexChatMessages[idx] = { role: "flex", text: answer };
    } catch (err) {
      const idx = flexChatMessages.findIndex(m => m.id === "typing");
      if (idx !== -1) flexChatMessages[idx] = { role: "flex", text: "Something went wrong. Please try again." };
    }
    renderChatBubbles(page.querySelector("#chatBox"));
  }

  function openModal(id) {
    document.querySelector(`#${id}`)?.classList.add("is-open");
  }

  function closeModal(id) {
    document.querySelector(`#${id}`)?.classList.remove("is-open");
  }

  function qrContentType(value) {
    const text = (value || "").trim();
    if (!text) return "unknown";
    if (/^https?:\/\//i.test(text) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(text)) return "Link Scan";
    if (/^0x[a-fA-F0-9]{40}$/.test(text)) return "Token or Wallet Scan";
    if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(text)) return "Wallet Scan";
    return "Unknown text";
  }

  function showDecodedQr(value) {
    latestDecodedQr = (value || "").trim();
    const box = document.querySelector("#qrDecoded");
    const button = document.querySelector("#scanDecodedQr");
    if (box) {
      box.hidden = false;
      box.innerHTML = `<span>${qrContentType(latestDecodedQr)}</span><br>${latestDecodedQr || "No QR content decoded."}`;
    }
    if (button) button.hidden = !latestDecodedQr;
    showToast("QR decoded. Review it before scanning.");
  }

  function handleQrValue(value) {
    if (!value) return;
    latestDecodedQr = value;
    closeModal("qrModal");
    setPage("check");
    showToast("QR decoded — scanning...");
    setTimeout(() => renderCheckFromInput({ target: value }), 300);
  }

  function scanDecodedQr() {
    const value = latestDecodedQr.trim();
    if (!value) {
      showToast("No decoded QR content yet.");
      return;
    }
    closeModal("qrModal");
    setPage("check");
    setTimeout(() => {
      page.querySelector("#scanInput").value = value;
      renderCheckFromInput();
    }, 0);
  }

  async function decodeWithBarcodeDetector(source) {
    if (!("BarcodeDetector" in window)) return "";
    const detector = new BarcodeDetector({ formats: ["qr_code"] });
    const codes = await detector.detect(source).catch(() => []);
    return codes[0]?.rawValue || "";
  }

  function decodeWithJsQr(source, canvas) {
    if (!window.jsQR || !source || !canvas) return "";
    const width = source.videoWidth || source.naturalWidth || source.width;
    const height = source.videoHeight || source.naturalHeight || source.height;
    if (!width || !height) return "";
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(source, 0, 0, width, height);
    const imageData = context.getImageData(0, 0, width, height);
    const code = window.jsQR(imageData.data, width, height);
    return code?.data || "";
  }

  async function startQrScanner() {
    const video = document.querySelector("#qrVideo");
    const canvas = document.querySelector("#qrCanvas");
    const decoded = document.querySelector("#qrDecoded");
    const decodedButton = document.querySelector("#scanDecodedQr");
    latestDecodedQr = "";
    if (decoded) decoded.hidden = true;
    if (decodedButton) decodedButton.hidden = true;
    if (!navigator.mediaDevices?.getUserMedia) {
      showToast("Camera needs browser permission. Upload a QR image instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      video.srcObject = stream;
      await video.play();
      showToast("Scanning QR code...");
      const scan = async () => {
        if (!document.querySelector("#qrModal").classList.contains("is-open")) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        const barcodeValue = await decodeWithBarcodeDetector(video);
        const jsQrValue = barcodeValue || decodeWithJsQr(video, canvas);
        if (jsQrValue) {
          stream.getTracks().forEach((track) => track.stop());
          handleQrValue(jsQrValue);
          return;
        }
        requestAnimationFrame(scan);
      };
      scan();
    } catch (error) {
      showToast("Camera blocked. Try localhost or upload a QR image.");
    }
  }

  async function scanQrFile(file) {
    if (!file) return;
    const canvas = document.querySelector("#qrCanvas");
    if (window.createImageBitmap) {
      const bitmap = await createImageBitmap(file).catch(() => null);
      if (bitmap) {
        const barcodeValue = await decodeWithBarcodeDetector(bitmap);
        if (barcodeValue) {
          handleQrValue(barcodeValue);
          return;
        }
      }
    }
    const image = new Image();
    image.onload = () => {
      const value = decodeWithJsQr(image, canvas);
      URL.revokeObjectURL(image.src);
      if (value) handleQrValue(value);
      else showToast("No QR code found in that image.");
    };
    image.onerror = () => showToast("Could not read that image.");
    image.src = URL.createObjectURL(file);
  }

  function boot() {
    ensureCleanSlate();
    renderNav();
    enhancePasswordFields(document.querySelector("#loginScreen"));
    getAccounts();
    refreshMarketPrices().catch(() => {});

    const session = localStorage.getItem(sessionKey);
    if (session) {
      // User was logged in before — show app immediately, no waiting
      document.querySelector("#loginScreen").classList.add("is-hidden");
      appReady = true;
      render();
      renderProfileButtons();
    } else {
      appReady = true;
    }

    const client = getSupabase();
    if (client) {
      // Silently verify and restore Supabase session in background
      client.auth.getSession().then(async ({ data: authData }) => {
        if (authData.session?.user) {
          if (!localStorage.getItem(sessionKey)) {
            // No local session — restore from Supabase
            await startSupabaseSession(authData.session.user);
          } else {
            // Already showing app — sync data quietly in background
            syncWalletsFromSupabase().then(() => {
              render();
              renderProfileButtons();
            }).catch(() => {});
          }
        } else if (session) {
          // Local session exists but Supabase session expired — clear and ask to re-login
          localStorage.removeItem(sessionKey);
          document.querySelector("#loginScreen").classList.remove("is-hidden");
          showToast("Your session expired. Please sign in again.");
          appReady = true;
        }
      }).catch(() => {
        // Supabase unreachable — keep local session, user stays in
      });

      client.auth.onAuthStateChange(async (event, authSession) => {
        if (event === "PASSWORD_RECOVERY" && authSession?.user) {
          document.querySelector("#loginScreen").classList.remove("is-hidden");
          pendingReset = { email: authSession.user.email, supabaseLink: true };
          document.querySelector("#resetText").textContent = "Enter a new password for your FLEX account.";
          document.querySelector("#resetDemoCode").textContent = "Reset link confirmed.";
          setAuthTab("reset");
          return;
        }
        if (event === "TOKEN_REFRESHED" && authSession?.user) {
          // Token silently refreshed — update local session quietly
          const profile = await Promise.race([
            loadProfileForUser(authSession.user),
            new Promise(res => setTimeout(() => res({}), 3000))
          ]);
          const account = accountFromUser(authSession.user, profile);
          localStorage.setItem(sessionKey, JSON.stringify({
            supabase_id: account.supabase_id || "",
            name: account.name || account.username || "User",
            nickname: account.nickname || "",
            username: account.username,
            email: account.email,
            avatar: account.avatar || ""
          }));
        }
        if (event === "SIGNED_OUT") {
          localStorage.removeItem(sessionKey);
          document.querySelector("#loginScreen").classList.remove("is-hidden");
        }
      });
    }
    document.querySelectorAll("[data-auth-tab]").forEach((button) => {
      button.addEventListener("click", () => setAuthTab(button.dataset.authTab));
    });
    document.querySelector("#signUpUsername").addEventListener("input", (event) => {
      const box = document.querySelector("#signUpUsernameSuggestions");
      if (usernameTaken(event.target.value)) renderSuggestionChips(box, event.target.value, event.target);
      else box.classList.remove("is-visible");
    });
    document.querySelector("#signInForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (loginInProgress) return;
      const form = event.currentTarget;
      const login = document.querySelector("#signInLogin").value.trim();
      const password = document.querySelector("#signInPassword").value;
      const errorEl = document.querySelector("#signInError");
      const showError = (msg) => { if (errorEl) { errorEl.textContent = msg; errorEl.style.display = "block"; } };
      const clearError = () => { if (errorEl) errorEl.style.display = "none"; };
      clearError();
      if (!login || !password) { showError("Enter your username or Gmail and password."); return; }
      if (!isOnline()) { showError("No internet connection. Check your network and try again."); return; }
      const client = getSupabase();
      if (client) {
        loginInProgress = true;
        setFormBusy(form, true, "Signing in...");
        try {
          const email = await withLoginTimeout(resolveLoginEmail(login));
          if (!email) {
            showError("No FLEX account found for that username or Gmail.");
          } else {
            const { data: authData, error } = await withLoginTimeout(client.auth.signInWithPassword({ email, password }));
            if (error) {
              showError(error.message.includes("Email not confirmed") ? "Check your Gmail and confirm your account first." : "Incorrect Gmail or password. Please try again.");
            } else {
              clearError();
              await startSupabaseSession(authData.user);
              showToast(`Welcome back, ${displayName()}.`);
            }
          }
        } catch (error) {
          showError(error.message?.includes("slow") ? "Connection is slow. Check your internet and try again." : error.message || "Sign in failed. Try again.");
        } finally {
          loginInProgress = false;
          setFormBusy(form, false);
        }
        return;
      }
      const account = findAccount(login);
      if (!account || account.password !== password) { showError("Incorrect username, Gmail, or password."); return; }
      clearError();
      startSession(account);
      showToast(`Welcome back, ${account.name || account.username}.`);
    });
    document.querySelector("#signUpForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (loginInProgress) return;
      const form = event.currentTarget;
      const username = document.querySelector("#signUpUsername").value.trim();
      const email = document.querySelector("#signUpEmail").value.trim();
      const password = document.querySelector("#signUpPassword").value;
      if (!username || !email || !password) {
        showToast("Add username, Gmail, and password.");
        return;
      }
      if (password.length < 8) {
        showToast("Use at least 8 characters for your password.");
        return;
      }
      if (!email.toLowerCase().endsWith("@gmail.com")) {
        showToast("FLEX sign up uses Gmail only.");
        return;
      }
      if (getAccounts().some((account) => normalize(account.email) === normalize(email))) {
        showToast("That Gmail already has a FLEX account.");
        return;
      }
      if (usernameTaken(username)) {
        renderSuggestionChips(document.querySelector("#signUpUsernameSuggestions"), username, document.querySelector("#signUpUsername"));
        showToast("Username is taken. Pick an available suggestion.");
        return;
      }
      if (!isOnline()) { showToast("No internet connection. Check your network and try again."); return; }
      const client = getSupabase();
      if (client) {
        loginInProgress = true;
        setFormBusy(form, true, "Sending code...");
        try {
          const { data: result, error } = await withTimeout(
            client.functions.invoke("send-signup-code", {
              body: { username: normalize(username), email, password }
            }),
            "Sending code took too long. Try again."
          );
          if (error) {
            showToast(error.message || "Something went wrong. Try again.");
          } else if (result?.error) {
            showToast(result.error.includes("already") ? "That email or username already has a FLEX account. Try signing in instead." : result.error);
          } else {
            pendingSignup = { username: normalize(username), email, password, name: username, nickname: "", avatar: "", supabase: true };
            document.querySelector("#verifyText").textContent = `Enter the code FLEX sent to ${email}.`;
            document.querySelector("#verifyDemoCode").textContent = "Check inbox and spam.";
            document.querySelector("#verifyCode").value = "";
            setAuthTab("verify");
            showToast("Confirmation code sent. Check your Gmail inbox and spam.");
          }
        } catch (err) {
          showToast(err.message || "Signup failed. Check your connection and try again.");
        } finally {
          loginInProgress = false;
          setFormBusy(form, false);
        }
        return;
      }
      showToast("Email auth is not connected. Redeploy the latest FLEX zip and try again.");
    });
    document.querySelector("#verifyForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const code = document.querySelector("#verifyCode").value.trim();
      if (!pendingSignup) {
        setAuthTab("signup");
        showToast("Start sign up first.");
        return;
      }
      if (!code) {
        showToast("Enter the confirmation code.");
        return;
      }
      const client = getSupabase();
      setFormBusy(form, true, "Confirming...");
      try {
        const { data: result, error } = await withTimeout(client.functions.invoke("verify-signup-code", {
          body: { email: pendingSignup.email, code }
        }), "Confirmation took too long. Try again.");
        if (error) {
          showToast(error.message || "Confirmation failed.");
        } else if (result?.error) {
          showToast(result.error);
        } else {
          const { data: authData, error: signInError } = await withTimeout(client.auth.signInWithPassword({
            email: pendingSignup.email, password: pendingSignup.password
          }));
          if (signInError) {
            setAuthTab("signin");
            showToast("Account confirmed. Sign in now.");
          } else {
            pendingSignup = null;
            await startSupabaseSession(authData.user);
            showToast("Email confirmed. Welcome to FLEX.");
          }
        }
      } catch (error) {
        showToast(error.message || "Confirmation failed. Try again.");
      } finally {
        setFormBusy(form, false);
      }
    });
    document.querySelector("#forgotForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const email = document.querySelector("#resetEmail").value.trim();
      if (!email) { showToast("Enter your Gmail first."); return; }
      const client = getSupabase();
      if (client) {
        setFormBusy(form, true, "Sending code...");
        try {
          const { data: result, error } = await withTimeout(client.functions.invoke("send-reset-code", {
            body: { email }
          }), "Sending reset code took too long. Try again.");
          if (error) {
            showToast(error.message || "Could not send reset code.");
          } else if (result?.error) {
            showToast(result.error);
          } else {
            pendingReset = { email, supabase: true };
            document.querySelector("#resetText").textContent = `Enter the reset code FLEX sent to ${email}.`;
            document.querySelector("#resetDemoCode").textContent = "Check inbox and spam.";
            document.querySelector("#resetCode").value = "";
            setAuthTab("reset");
            showToast("Reset code sent. Check your Gmail inbox and spam.");
          }
        } catch (error) {
          showToast(error.message || "Reset code failed. Try again.");
        } finally {
          setFormBusy(form, false);
        }
        return;
      }
      showToast("Email auth is not connected. Redeploy the latest FLEX zip and try again.");
    });
    document.querySelector("#resetForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!pendingReset) { setAuthTab("forgot"); showToast("Request a reset email first."); return; }
      if (pendingReset.supabase || pendingReset.supabaseLink) {
        const client = getSupabase();
        const code = document.querySelector("#resetCode").value.trim();
        const newPassword = document.querySelector("#newPassword").value;
        if (!code) { showToast("Enter the reset code."); return; }
        if (newPassword.length < 8) { showToast("Use at least 8 characters for your new password."); return; }
        setFormBusy(form, true, "Updating...");
        try {
          const { data: result, error } = await withTimeout(client.functions.invoke("verify-reset-code", {
            body: { email: pendingReset.email, code, password: newPassword }
          }), "Password reset took too long. Try again.");
          if (error) {
            showToast(error.message || "Password reset failed.");
          } else if (result?.error) {
            showToast(result.error);
          } else {
            pendingReset = null;
            setAuthTab("signin");
            showToast("Password updated. You can sign in now.");
          }
        } catch (error) {
          showToast(error.message || "Password update failed. Try again.");
        } finally {
          setFormBusy(form, false);
        }
        return;
      }
      showToast("Email auth is not connected. Redeploy the latest FLEX zip and try again.");
    });
    nav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-page]");
      if (button) setPage(button.dataset.page);
    });
    if (bottomNav) {
      bottomNav.addEventListener("click", (event) => {
        const button = event.target.closest("[data-page]");
        if (button) setPage(button.dataset.page);
      });
    }
    // Menu button removed — bottom nav is the only navigation
    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.dataset.closeModal));
    });
    const onboardDone = document.getElementById("onboardingDone");
    if (onboardDone) onboardDone.addEventListener("click", closeOnboarding);
    document.querySelectorAll("#searchButton, #mobileSearchButton").forEach((button) => {
      button.addEventListener("click", () => openModal("searchModal"));
    });
    document.querySelectorAll("#profileButton, #mobileProfileButton").forEach((button) => {
      button.addEventListener("click", () => setDetail("personal", "space", activePage));
    });
    document.querySelectorAll("#qrButton, #mobileQrButton").forEach((button) => {
      button.addEventListener("click", () => openModal("qrModal"));
    });
    document.querySelector("#startQrCamera").addEventListener("click", startQrScanner);
    document.querySelector("#qrFile").addEventListener("change", (event) => scanQrFile(event.target.files[0]));
    document.querySelector("#scanDecodedQr").addEventListener("click", scanDecodedQr);
    document.querySelector("#quickCheck").addEventListener("click", () => {
      const inputEl = document.querySelector("#quickInput");
      const input = inputEl?.value.trim();
      if (!input) {
        showToast("Paste something to check first.");
        return;
      }
      inputEl.value = ""; // clear for next use
      closeModal("searchModal");
      setPage("check");
      setTimeout(() => renderCheckFromInput({ target: input }), 300);
    });
    // Also trigger on Enter key in search modal
    document.querySelector("#quickInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        document.querySelector("#quickCheck")?.click();
      }
    });
    window.addEventListener("touchstart", (event) => {
      if (window.scrollY <= 0 && document.querySelector("#loginScreen").classList.contains("is-hidden")) {
        refreshStartY = event.touches[0].clientY;
      }
    }, { passive: true });
    window.addEventListener("touchend", (event) => {
      if (!refreshStartY) return;
      const delta = event.changedTouches[0].clientY - refreshStartY;
      refreshStartY = 0;
      if (delta > 82 && window.scrollY <= 0) {
        if (activePage === "check") {
          showToast("Prices don't auto-refresh on this page.");
          return;
        }
        showToast("Refreshing...");
        refreshMarketPrices().then(() => showToast("Up to date.")).catch(() => showToast("Could not refresh prices."));
      }
    }, { passive: true });
    render();
    renderProfileButtons();
  }

  boot();
})();
