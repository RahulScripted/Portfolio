try {
  if (sessionStorage.getItem("intro_seen")) document.documentElement.classList.add("intro-seen");
} catch (e) {
}
