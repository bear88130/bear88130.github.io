const placeholder = new URL("assets/noPicture3.png", document.baseURI).href;

function showImageFallback(event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest("app-root")) return;

  if (image.src !== placeholder && event.type === "load") {
    if (image.hasAttribute("data-image-fallback")) {
      image.alt = image.dataset.imageFallback;
      delete image.dataset.imageFallback;
    }
    return;
  }

  if (!image.hasAttribute("data-image-fallback")) image.dataset.imageFallback = image.alt;
  image.alt = "暫無照片";
  if (image.src !== placeholder) image.src = placeholder;
}

// Image events do not bubble. Capture them before the app renders its cards.
document.addEventListener("error", showImageFallback, true);
document.addEventListener("load", showImageFallback, true);
