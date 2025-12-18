function showGreeting() {
  let name = document.getElementById("name").value;
  let mood = document.getElementById("mood").value;
  let greeting = document.getElementById("greeting");

  // Check for empty input
  if (name === "" || mood === "") {
    greeting.innerHTML = " enter your name and select your mood";
    greeting.className = "show";
    return;
  }

  // Set message based on mood
  let message = "";
  if (mood === "happy") {
    message = "Hello " + name + "! Stay happy ";
  } else if (mood === "sad") {
    message = "Hi " + name + ". Hope you feel better soon ";
  } else if (mood === "excited") {
    message = "Hey " + name + "! Enjoy your excitement ";
  }

  // Display message
  greeting.innerHTML = message;
  greeting.className = "show " + mood;
}
