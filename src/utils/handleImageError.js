export function handleImageError(e) {
  const img = e.currentTarget;


  img.onerror = null;


  if (img.src.endsWith("/team/nopic.png")) {
    img.style.display = "none";
    return;
  }

  img.src = "/team/nopic.png";
}