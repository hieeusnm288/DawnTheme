document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("overlay");
  const popup = document.getElementById("popup");
  const err = document.getElementById("err-message");
  const valueInput = document.getElementById("input_email");

  valueInput.addEventListener("input", () => {
    err.innerText = "";
  });

  if (!getCookie("popupClosed")) {
    overlay.classList.add("backgroud");
    popup.classList.remove("close");
  } else {
    overlay.classList.remove("backgroud");
    popup.classList.add("close");
  }

  const onSubmit = () => {
    const valueInput = document.getElementById("input_email").value;
    if (!valueInput.trim()) {
      err.innerText = "Please enter email";
      err.style.color = "red";
    } else if (!isValidEmail(valueInput)) {
      err.innerText = "Invalid email";
      err.style.color = "red";
    } else {
      setCookie("popupClosed", "true", 30);
      popup.classList.add("close");
      overlay.classList.remove("backgroud");
    }
  };
  document.getElementById("submit").addEventListener("click", onSubmit);

  function noThanks() {
    setCookie("popupClosed", "true", 30);
    popup.classList.add("close");
    overlay.classList.remove("backgroud");
  }
  document.getElementById("no-thanks").addEventListener("click", noThanks);

  function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
  }

  function getCookie(name) {
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookieArr = decodedCookie.split(";");
    for (let i = 0; i < cookieArr.length; i++) {
      let cookie = cookieArr[i].trim();
      if (cookie.indexOf(name + "=") == 0) {
        return cookie.substring((name + "=").length, cookie.length);
      }
    }
    return "";
  }
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
});
