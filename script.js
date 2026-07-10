window.onload = function() {
    var checkCookie = localStorage.getItem("consent");
    
    if(checkCookie == "yes") {
        document.getElementById("cookieBox").style.display = "none";
    } else {
        document.getElementById("cookieBox").style.display = "block";
    }
}

function hidePopup() {
    var popup = document.getElementById("cookieBox");
    popup.style.display = "none";
    
    localStorage.setItem("consent", "yes");
}