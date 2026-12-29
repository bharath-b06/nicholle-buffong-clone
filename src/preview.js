// Marks the deployment as an unofficial preview. Delete this file and its
// import in main.jsx once the owner takes the site over.
const banner = document.createElement('div');
banner.textContent = 'Preview only: this is not the official website.';
banner.style.cssText =
  'position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#111;color:#fff;border:1px solid #fff;border-radius:8px;padding:8px 12px;font:600 12px/1.3 sans-serif;max-width:calc(100vw - 24px)';
document.body.appendChild(banner);
