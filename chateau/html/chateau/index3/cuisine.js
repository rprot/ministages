document.body.style.userSelect = "none";

const DIV = document.querySelector("div");
const BUTTON = document.querySelector("button");

DIV.style.alignItems = "start";
BUTTON.addEventListener("mouseenter", move);
BUTTON.addEventListener("click", changerPage);


function changerPage()
{
	window.location.href = "cuisine.html";
}

function move()
{
	switch(DIV.style.alignItems)
	{
		case "start": DIV.style.alignItems = "end"; break;
		case "end": DIV.style.alignItems = "start"; break;
	}
}

