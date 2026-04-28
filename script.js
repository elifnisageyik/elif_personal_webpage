function sendMessage(event) {
  event.preventDefault(); 
  
  const btn = event.target.querySelector('button');
  const originalText = btn.innerText;


  btn.innerText = "Sending...";
  btn.style.opacity = "0.7";
  btn.disabled = true;


  setTimeout(() => {
    alert("Hi! Your message has been received.");
    
    
    btn.innerText = originalText;
    btn.style.opacity = "1";
    btn.disabled = false;
    
   
    event.target.reset();
  }, 1000);
}


window.onload = function() {
  const hour = new Date().getHours();
  let message = "Welcome to my website!";
  
  if (hour < 12) message = "Good morning! Welcome to my website.";
  else if (hour < 18) message = "Good afternoon! Welcome to my website.";
  else message = "Good evening! Welcome to my website.";
  
  console.log(message); 
};
function showDetails(title, description) {
  const modal = document.getElementById("myModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");

  modalTitle.innerText = title;
  modalDescription.innerText = description;
  modal.style.display = "block";
}

function closeModal() {
  const modal = document.getElementById("myModal");
  modal.style.display = "none";
}


window.onclick = function(event) {
  const modal = document.getElementById("myModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}