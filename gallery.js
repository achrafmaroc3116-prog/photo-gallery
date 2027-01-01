function upDate(previewPic) {
  console.log("upDate", previewPic.alt, previewPic.src);
  const image = document.getElementById("image");
  image.textContent = previewPic.alt;
  image.style.backgroundImage = 'url("' + previewPic.src + '")';
  image.classList.add("active");
}

function undo() {
  const image = document.getElementById("image");
  image.style.backgroundImage = "url('')";
  image.textContent = "Hover over an image below to display here.";
  image.classList.remove("active");
}
