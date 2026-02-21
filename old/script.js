let count = 0;

function increment() {
  count++;

  const heading = document.getElementById("count");
  heading.innerText = count;
}
