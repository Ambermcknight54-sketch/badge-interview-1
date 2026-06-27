try {
  debugger;
  console.log("Attempting to access browser features...");
  localStorage.setItem("userame", "Amber");
  const pTag = document.querySelector("pTag");
} catch (error) {
  console.log(
    "F5 to start the debugging, you can step in to look at a line in the code.",
  );
}
