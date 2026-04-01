async function analyzeResumeAPI(file) {

  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://localhost:8082/candidate/upload", {
    method: "POST",
    body: formData
  });

  const text = await res.text();
  console.log("RAW:", text);

  try {
    return JSON.parse(text);
  } catch {
    return {
      score: 0,
      skills: [],
      suggestions: ["Backend error"]
    };
  }
}