// const user = {
//     name: 'sevinch',
//     surname: 'sayfiddionva',
//     age: 15,
// }

// const data = JSON.stringify(user);
// // stringga aylantiryapmiz
// localStorage.setItem('user_info', data);
// // localStorageda key beryapmiz "user_info"
// const objData = localStorage.getItem('user_info');
// // uni chiqaryapmiz
// const parseData = JSON.parse(objData)




// console.log(parseData);

// const usersList = ['sevinch', 'sayfiddionva', 15];

// const data = JSON.stringify(usersList);
// localStorage.setItem('user_info', data);
// const arrData = localStorage.getItem('user_info');
// const parseData = JSON.parse(arrData);

// console.log(parseData);






// const form = document.querySelector("form");
// const int = document.querySelector('input');
// const submitBtn = document.getElementById('submit');
// const clearBtn = document.getElementById('clear');
// clearBtn.style.display = "none";


// form.addEventListener("submit", (e) => {
//     e.preventDefault();
// });

// int.addEventListener("input", (e) => {
//     localStorage.setItem('inputValue', e.target.value);
// });



// submitBtn.addEventListener("click", () => {
//     if (clearBtn) {
//         setTimeout(() => {
//             clearBtn.style.display = "block";
//             clearBtn.addEventListener('click', () => {
//                 localStorage.clear();
//             });
//         }, 2000);
//     };
// });





// // cookie

// function setCookie(name, value, days) {
//     const date = new Date();
//     date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
//     let expires = "expires=" + date.toUTCString();
//     document.cookie = `${name}=${value}; ${expires}; path=/`
// }


// setCookie("token", "ajdbjab132", 7)


// lampPic.src = './asset/picOff.jpg'
// btn.textContent = "O'chirish"


// chiroq boladi click bosilganda chiroq yonishi kerak, button bosilganda ochishi kerak faqat buttondagi yozuv ham ozgaradi

const lampPic = document.querySelector("img");
const btn = document.querySelector("button");

btn.addEventListener('click', () => {
    lampPic.src = './asset/picOff.jpg'
    btn.textContent = "O'chirish"
})

