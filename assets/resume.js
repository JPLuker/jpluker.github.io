const printButton = document.getElementById("print");
if (printButton) { printButton.hidden = false; printButton.addEventListener("click", () => window.print()); }
