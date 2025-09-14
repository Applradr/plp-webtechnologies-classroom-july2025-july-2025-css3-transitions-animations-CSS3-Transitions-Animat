const button = document.getElementById("productbtn");
const container = document.getElementById("prods");

button.addEventListener("click", () => {
  container.style.display = container.style.display === 'none' ? 'block': 'none';
});
