import React, { useState } from "react";

function App() {
  const jobs = [
    {
      id: 1,
      title: "React Developer",
      company: "Infosys",
      location: "Chennai",
    },
    {
      id: 2,
      title: "Java Developer",
      company: "TCS",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "Python Developer",
      company: "Wipro",
      location: "Hyderabad",
    },
    {
      id: 4,
      title: "UI Designer",
      company: "HCL",
      location: "Chennai",
    },
  ];

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (location === "" || job.location === location)
  );

  const applyJob = (title) => {
    alert(`Applied for ${title} Successfully!`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "#fff",
          borderRadius: "20px",
          padding: "25px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#4a4a4a",
            marginBottom: "20px",
          }}
        >
          💼 Job Portal
        </h1>

        <div
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "25px",
          }}
        >
          <input
            type="text"
            placeholder="🔍 Search Job"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "12px",
              width: "250px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{
              padding: "12px",
              width: "200px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          >
            <option value="">All Locations</option>
            <option value="Chennai">Chennai</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div
                key={job.id}
                style={{
                  background: "#f8f9ff",
                  padding: "20px",
                  borderRadius: "15px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  transition: "0.3s",
                }}
              >
                <h2 style={{ color: "#5a4fcf" }}>{job.title}</h2>

                <p>
                  <strong>🏢 Company:</strong> {job.company}
                </p>

                <p>
                  <strong>📍 Location:</strong> {job.location}
                </p>

                <button
                  onClick={() => applyJob(job.title)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#5a4fcf",
                    color: "#fff",
                    fontSize: "16px",
                    cursor: "pointer",
                    marginTop: "10px",
                  }}
                >
                  Apply Now
                </button>
              </div>
            ))
          ) : (
            <h3 style={{ textAlign: "center", width: "100%" }}>
              No Jobs Found 😔
            </h3>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;