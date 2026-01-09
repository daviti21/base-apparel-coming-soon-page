 const desLog = document.getElementById('deslog');
 const mobLog = document.getElementById('moblog');
 let emailInput = document.getElementById('email');
 const arrBox = document.getElementById('arrbox');
 const arrow = document.getElementById('arrow');
const errtext = document.getElementById('errtext');
 const err = document.getElementById('err');
 const profile = document.getElementsByClassName('profileimg');
function handleResize() {
  const width = window.innerWidth;

  if (width <= 768) {
    mobLog.style.display = "block";
    desLog.style.display = "none";
    profile.src = "hero-mobile.jpg";
  } else {
    mobLog.style.display = "none";
    desLog.style.display = "block";
    profile.src = "hero-desktop.jpg";
    
  }
}

 
handleResize();

 
window.addEventListener('resize', handleResize);

    
    emailInput.style.paddingLeft = "1rem";

 arrBox.addEventListener('click', function() {
const simbol = /^[a-zA-Z0-9]+@(gmail|email)\.com$/;
      if (!simbol.test(emailInput.value)) {
            emailInput.style.border = "2px solid red";
            errtext.style.display = "block";
            err.style.display = "block";
      }

      setTimeout(function() {
             errtext.style.display = "none";
           err.style.display = "none";
            emailInput.style.border = "2px solid hsl(0, 36%, 70%)";
            emailInput.value = "";
      }, 2000);
 }) 


 if(window.innerWidth >= 1000){
profile[0].src = "hero-desktop.jpg";
 }

   
     
     
 