// tombol muncul saat scroll
window.onscroll = function(){

let btn = document.getElementById("topBtn");

if(document.documentElement.scrollTop > 200){
btn.style.display = "block";
}else{
btn.style.display = "none";
}

}

// scroll ke atas
function topFunction(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}

function validateForm(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name=="" || email=="" || message==""){
alert("Please fill all fields");
return false;
}

alert("Message sent successfully!");
return true;

}

// animasi angka stats
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

counter.innerText = '0';

const updateCounter = () => {

const target = +counter.getAttribute('data-target');
const current = +counter.innerText;

const increment = target / 100;

if(current < target){

counter.innerText = Math.ceil(current + increment);
setTimeout(updateCounter, 20);

}else{

counter.innerText = target + "+";

}

};

updateCounter();

});