export async function downloadResumePdf(e, resumeUrl, resumeName) {
  e.preventDefault();
  try {
    let blob;

    if (resumeUrl && resumeUrl.startsWith("data:")) {
      const base64 = resumeUrl.split(",")[1];
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      blob = new Blob([bytes], { type: "application/pdf" });
    } else {
      const res = await fetch(resumeUrl || "/resume.pdf");
      const contentType = res.headers.get("content-type") || "";

      if (!res.ok || !contentType.includes("pdf")) {
        alert(
          "Resume PDF innum upload aagala! #admin page-la PDF upload pannu illa public/resume.pdf podu."
        );
        return;
      }
      blob = await res.blob();
    }

    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = resumeName || "Aathisakthi_T_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
  } catch {
    alert("PDF download error. #admin page-la thirumba valid PDF upload pannu.");
  }
}