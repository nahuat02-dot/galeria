(() => {
  const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{10,120}$/;

  const params = new URLSearchParams(window.location.search);
  const fileId = (params.get("id") || "").trim();
  const folderId = (params.get("folder") || "").trim();
  const eventName = (params.get("event") || "").trim();

  const eventPill = document.getElementById("event-name");
  const photoStage = document.getElementById("photo-stage");
  const loader = document.getElementById("loader");
  const photoPreview = document.getElementById("photo-preview");
  const errorBox = document.getElementById("error-box");
  const downloadBtn = document.getElementById("download-btn");
  const driveViewBtn = document.getElementById("drive-view-btn");
  const galleryBtn = document.getElementById("gallery-btn");

  if (eventName) {
    eventPill.textContent = eventName;
    eventPill.hidden = false;
    document.title = `${eventName} — Tu Foto`;
  }

  if (DRIVE_ID_PATTERN.test(folderId)) {
    galleryBtn.href = `https://drive.google.com/drive/folders/${encodeURIComponent(folderId)}`;
    galleryBtn.hidden = false;
  }

  // Demo mode when opened without ?id=... so you can preview your logo and styling right away
  if (!DRIVE_ID_PATTERN.test(fileId)) {
    loader.hidden = true;
    photoStage.classList.remove("is-loading");
    errorBox.hidden = false;
    errorBox.querySelector(".error-title").textContent = "Plantilla lista para tus eventos";
    errorBox.querySelector(".error-desc").textContent =
      "Cuando un invitado escanee un QR generado por tu app, aquí aparecerá su foto con marco y el botón de descarga.";
    downloadBtn.style.opacity = "0.55";
    downloadBtn.style.pointerEvents = "none";
    return;
  }

  const encodedId = encodeURIComponent(fileId);
  const primaryPreviewURL = `https://lh3.googleusercontent.com/d/${encodedId}=w1600`;
  const fallbackPreviewURL = `https://drive.google.com/thumbnail?id=${encodedId}&sz=w1600`;
  const directDownloadURL = `https://drive.usercontent.google.com/download?id=${encodedId}&export=download`;
  const driveViewURL = `https://drive.google.com/file/d/${encodedId}/view`;

  downloadBtn.href = directDownloadURL;
  driveViewBtn.href = driveViewURL;

  let triedFallback = false;

  photoPreview.addEventListener("load", () => {
    loader.hidden = true;
    photoPreview.hidden = false;
    photoStage.classList.remove("is-loading");
  });

  photoPreview.addEventListener("error", () => {
    if (!triedFallback) {
      triedFallback = true;
      photoPreview.src = fallbackPreviewURL;
      return;
    }
    loader.hidden = true;
    errorBox.hidden = false;
    driveViewBtn.hidden = false;
    photoStage.classList.remove("is-loading");
  });

  photoPreview.src = primaryPreviewURL;
})();
