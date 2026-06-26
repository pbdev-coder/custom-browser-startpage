function updateClock() {
  const clock = document.querySelector("div.clock");

  const now = new Date();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  hour = hour < 10 ? "0" + hour : hour;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const timeString = `${hour}:${minutes}:${seconds}`;
  clock.textContent = timeString;
}

updateClock();
setInterval(updateClock, 1000);

const input = document.querySelector("#search-input");

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const query = input.value;

    document.body.style.animation = "toGoogle 0.4s forwards";

    setTimeout(() => {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }, 400);
  }
});
