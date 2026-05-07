function searchGoogle() {
  const query = document.getElementById("searchInput").value;

  if(query.trim() !== "") {
    window.open(`https://www.google.com/search?q=${query}`, "_blank");
  }
}