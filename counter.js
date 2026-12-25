let count = 0;
const display = document.getElementById("count");
function update() {
  display.textContent = count;
}
document.getElementById("plus").addEventListener("click", function () {
  count++;
  update();
});
document.getElementById("minus").addEventListener("click", function () {
  count--;
  update();
});
document.getElementById("reset").addEventListener("click", function () {
  count = 0;
  update();
});
