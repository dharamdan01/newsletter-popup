const popup2 = document.querySelector('.popup2');
const letterBtn = document.querySelector('.get-letter');
const closeBtn = document.querySelector('.close-icon');
const input = document.querySelector('.input-div input');
const subscribeBtn = document.querySelector('.subscribe-btn');
const popupContainer = document.querySelector('.popup-container');




letterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    popup2.classList.add('show-popup');
    popupContainer.style.backgroundColor = "rgba(0, 0, 0, 0.3)";
});

closeBtn.addEventListener('click', () => {
    popup2.classList.remove('show-popup');
    popupContainer.style.backgroundColor = "transparent";

});



subscribeBtn.addEventListener('click', () => {
    popup2.classList.remove('show-popup');
    popupContainer.style.backgroundColor = "transparent";
});

popupContainer.addEventListener('click', (e) => {
    popup2.classList.remove('show-popup');
    popupContainer.style.backgroundColor = "transparent";
    
});

popup2.addEventListener('click', (e) => {
    e.stopPropagation();
}); 

