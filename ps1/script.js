var orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
  button.onclick = function () {
    var chosenItem = this.getAttribute("data-product");
    alert("You clicked Buy Now for: " + chosenItem);
  };
});
