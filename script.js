const items = document.querySelectorAll('.box');
itemList.forEach((item) => {
    item.addEventListener('click', () =>{
    item.classList.toggle('active');
});
});
