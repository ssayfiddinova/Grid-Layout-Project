
// url chaqirish
window.addEventListener('DOMContentLoaded', (e) => {
    // console.log(e.target.location.pathname);
    // scroll----qanchadur scroll bolganda nmadur qilish
    document.addEventListener('scroll', (e) => {
        console.log(window.scrollY);
        if (window.scrollY > 200) {
            document.querySelector('main').style.backgroundColor = '#A8BBA3'
        } else {
            document.querySelector('main').style.backgroundColor = '#fff'
        }
    })
})


// resize----window hajmi ozgarganda
window.addEventListener('resize', (e) => {
    document.querySelector('body').style.fontFamily = 'bold'
    console.log('Resized!');
})


