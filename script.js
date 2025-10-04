document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const name     = document.getElementById("name").value.trim(),
        email    = document.getElementById("email").value.trim(),
        subject  = document.getElementById("subject").value.trim(),
        message  = document.getElementById("message").value.trim(),
        file     = document.getElementById("file").files[0],
        success  = document.getElementById("successMessage");

  // reset errors
  ["name","email","subject","message"].forEach(id => {
    document.getElementById(id+"Error").classList.add("hidden");
  });

  let ok = true;
  if(!name)  showErr("nameError","Enter your name"), ok=false;
  if(!email) showErr("emailError","Enter your email"), ok=false;
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) 
         showErr("emailError","Invalid email"), ok=false;
  if(!subject) showErr("subjectError","Enter subject"), ok=false;
  if(!message) showErr("messageError","Enter message"), ok=false;

  if(!ok) return;

  // save in localStorage
  const data = {name,email,subject,message,file:file?file.name:"None",time:new Date().toISOString()};
  const store = JSON.parse(localStorage.getItem("contactFormData")||"[]");
  store.push(data);
  localStorage.setItem("contactFormData", JSON.stringify(store));

  // show success
  success.textContent = "✅ Message sent successfully!";
  success.classList.remove("hidden");
  setTimeout(()=>success.classList.add("hidden"),3000);

  e.target.reset();
});

function showErr(id,msg){
  const el=document.getElementById(id);
  el.textContent=msg;
  el.classList.remove("hidden");
}



// slaider 

 const slider = document.getElementById('slider');
const slides = slider.children;
const totalSlides = slides.length;
let index = 0;
const dots = document.querySelectorAll('.dot');

function updateSlider() {
  slider.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
    dot.classList.toggle('bg-white', i === index);
    dot.classList.toggle('bg-white/50', i !== index);
  });
}

document.getElementById('next').addEventListener('click', () => {
  index = (index + 1) % totalSlides;
  updateSlider();
});

document.getElementById('prev').addEventListener('click', () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlider();
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    updateSlider();
  });
});

setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlider();
}, 5000);

updateSlider();
