// Handle Reservation Form
document.getElementById("reservationForm").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  document.getElementById("confirmation").textContent =
    `Thank you, ${name}! Your table for ${guests} on ${date} at ${time} has been reserved.`;
  
  this.reset();
});

// Handle Review Form
document.getElementById("reviewForm").addEventListener("submit", function(event) {
  event.preventDefault();
  
  const reviewer = document.getElementById("reviewer").value;
  const reviewText = document.getElementById("reviewText").value;

  const newReview = document.createElement("p");
  newReview.innerHTML = `<strong>${reviewer}:</strong> ${reviewText}`;
  
  document.getElementById("reviewList").appendChild(newReview);
  
  this.reset();
});