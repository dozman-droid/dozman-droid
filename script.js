function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const formattedTime = `${hours}:${minutes}:${seconds}`;
    document.getElementById("liveTime").textContent = formattedTime;
  }

  updateClock();
  setInterval(updateClock, 1000);

  const avatarImage = document.getElementById("avatarImage");
  const avatarUpload = document.getElementById("avatarUpload");

  avatarImage.addEventListener("click", () => {
    avatarUpload.click();
  });

  avatarUpload.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        avatarImage.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });



