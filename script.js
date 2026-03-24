document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress");

  bars.forEach(bar => {
    const width = bar.dataset.width;
    setTimeout(() => {
      bar.style.transition = "width 2s ease-in-out";
      bar.style.width = width;
    }, 500);
  });
});