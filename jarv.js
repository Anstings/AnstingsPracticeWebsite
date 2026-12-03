document.getElementbyId("clickable").onclick = (event) => {
    event.currentTarget.innerHTML = "You clicked the element";
    event.currentTarget.classList.add("some-css-class");
    event.currentTarget.setAttribute("href://exanple.com");
}


