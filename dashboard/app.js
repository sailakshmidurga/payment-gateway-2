async function loadJobs() {

  const res = await fetch(
    "http://localhost:8000/api/v1/jobs/status"
  );

  const data = await res.json();

  document.getElementById("output")
    .textContent =
      JSON.stringify(data, null, 2);
}

loadJobs();