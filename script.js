

document.getElementById("checkBtn").addEventListener("click", () => {
  document.getElementById("result").textContent =
    `Served over ${window.location.protocol.toUpperCase()} from ${window.location.hostname}`;
});