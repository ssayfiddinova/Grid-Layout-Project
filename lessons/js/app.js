


// const inp = document.querySelector("input")
// const word = document.querySelector('h1')

// inp.addEventListener('input', (e)  => {
//     word.innerHTML = e.target.value;
//     if (e.target.value === 'sevinch') {
//         word.innerHTML = 'Salom sevinch!'
//     } 
// })



// const inp = document.querySelector('#inp')

// inp.addEventListener('input', (e) => {
//     if (e.target.value > 20 || e.target.value < 0) {
//         inp.style.color = 'red'
//     } else {
//         inp.style.color = "black"
//     }
// })



const inp1 = document.querySelector('#inp');
const inp2 = document.querySelector('#inp2');
const result = document.querySelector('h1');
const plusBtn = document.querySelector('#plus');
const minusBtn = document.querySelector('#minus');

plusBtn.addEventListener('click', (e) => {
    if (inp1.value === "" || inp2.value === "") {
        alert('Raqam kiriting!')
    }
    result.innerHTML = parseInt(inp1.value, 10) + parseInt(inp2.value, 10)                                                                                  
});


minusBtn.addEventListener('click', (e) => {
    if (inp1.value === "" || inp2.value === "") {
        alert('Raqam kiriting!')
    }
    result.innerHTML = inp1.value - inp2.value;
});
