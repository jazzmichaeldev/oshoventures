console.log("Hello, World!");
(() => {
  const init = () => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "↑";
    btn.setAttribute("aria-label", "Back to top");
    btn.style.cssText =
      "position:fixed;right:20px;bottom:20px;width:44px;height:44px;" +
      "border:none;border-radius:50%;background:#222;color:#fff;" +
      "font-size:20px;cursor:pointer;display:none;z-index:9999;";

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
      btn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    document.body.appendChild(btn);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
