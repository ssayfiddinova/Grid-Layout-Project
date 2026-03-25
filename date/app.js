const hours = document.querySelector('#hours')
const minutes = document.querySelector('#minutes')
const seconds = document.querySelector('#seconds') 
const day = document.querySelector('#day') 
const month = document.querySelector('#month') 
const year = document.querySelector('#year') 

setInterval(showTime, 1000);

function showTime() {
const date = new Date();


hours.innerHTML = date.getHours();
minutes.innerHTML = date.getMinutes();
seconds.innerHTML = date.getSeconds();
day.innerHTML = date.getDate();
month.innerHTML = date.getMonth() + 1;
year.innerHTML = date.getFullYear();
}