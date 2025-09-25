document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("busqueda");
  const buscarBtn = document.getElementById("buscar");
  const suerteBtn = document.getElementById("suerte");

  buscarBtn.addEventListener("click", function () {
    const query = input.value.trim();
    if (query) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
  });

  suerteBtn.addEventListener("click", function () {
    const query = input.value.trim();
    if (query) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
    }
  });

  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      buscarBtn.click();
    }
  });
});