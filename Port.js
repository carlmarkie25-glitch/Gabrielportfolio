// Get elements
const pic1 = document.getElementById("My-pic");
const pic2 = document.getElementById("second-pic");
const picModal = document.getElementById("picModal");
const closePicBtn = document.getElementById("closePicModal");

// Function to open modal
function openPicModal() {
  picModal.classList.add("active");
}

// Attach click events to BOTH images
pic1.addEventListener("click", openPicModal);
pic2.addEventListener("click", openPicModal);

// Close modal with button
closePicBtn.addEventListener("click", () => {
  picModal.classList.remove("active");
});

// Close modal by clicking outside the box
picModal.addEventListener("click", (e) => {
  if (e.target === picModal) {
    picModal.classList.remove("active");
  }
});
