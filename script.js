let uploadedFilePath = null;
let datasetId = null;

document.getElementById("uploadBtn").addEventListener("click", async () => {
  const fileInput = document.getElementById("fileInput");
  const target = document.getElementById("target").value;

  if (!fileInput.files.length) return alert("Select a CSV file first!");

  const form = new FormData();
  form.append("file", fileInput.files[0]);
  form.append("target", target);

  const res = await fetch("/api/upload", { method: "POST", body: form });
  const data = await res.json();

  uploadedFilePath = data.filePath;
  datasetId = data.datasetId;
  document.getElementById("conclusion").textContent = data.conclusion;
});

document.getElementById("askBtn").addEventListener("click", async () => {
  if (!uploadedFilePath) return alert("Upload a dataset first!");
  const question = document.getElementById("question").value;

  const res = await fetch("/api/question", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, filePath: uploadedFilePath, datasetId })
  });

  const data = await res.json();
  document.getElementById("answer").textContent = data.answer;
});
