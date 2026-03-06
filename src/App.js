import logo from "./logo.svg";
import "./App.css";

import { useEffect, useState } from "react";
import JobFilter from "./components/JobFilter";
import JobForm from "./components/JobForm";
import { Filtercomps } from "./components/Filtercomps";
import Login from "./components/Login";

function App() {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("Applied");
  const [jobfilter, setJobfilter] = useState("");
  const [searchterm, setSearchterm] = useState("");
  const [IsLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  let new_jobs;
  const Addjob = () => {
    if (!jobTitle.trim() || !company.trim()) {
      alert("Job Title and Company cannot be empty!");
      return;
    }
    if (jobTitle && company)
      new_jobs = {
        id: Date.now(),
        Title: jobTitle,
        Company: company,
        Status: status,
        date: new Date().toLocaleDateString(),
      };
    setJobs([...jobs, new_jobs]);
    setJobTitle("");
    setCompany("");
  };

  const deleteJob = (j) => {
    new_jobs = jobs.filter((jobitem) => jobitem.id !== j.id);
    setJobs(new_jobs);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesStatus = jobfilter === "" || job.Status === jobfilter;
    const matchesSearch =
      (job.Title || "").toLowerCase().includes(searchterm.toLowerCase()) ||
      (job.Company || "").toLowerCase().includes(searchterm.toLowerCase());
    return matchesSearch && matchesStatus;
  });

  /* locally store the jobs*/
  useEffect(() => {
    const savedJobs = localStorage.getItem("jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    }
  }, []);

  /* Save jobs whenever they change */
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedLoggedIn = localStorage.getItem("IsLoggedIn") === "true";
    if (savedUser && savedLoggedIn) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (IsLoggedIn && user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("IsLoggedIn", "true");
    } else {
      localStorage.removeItem("user");
      localStorage.setItem("IsLoggedIn", "false");
    }
  }, [IsLoggedIn, user]);

  return (
    <div className="App">
      {IsLoggedIn ? (
        <>
          {" "}
          <h1> Job Application Tracker</h1>
          {IsLoggedIn && (
            <button
              onClick={() => {
                setIsLoggedIn(false);
                setUser(null);
                setJobs([]); // optional: clear jobs from state
              }}
            >
              Logout
            </button>
          )}
          <div>
            <JobForm
              jobTitle={jobTitle}
              setJobTitle={setJobTitle}
              company={company}
              setCompany={setCompany}
              status={status}
              setStatus={setStatus}
              Addjob={Addjob}
              user={user}
            />
          </div>
          <Filtercomps
            jobfilter={jobfilter}
            searchterm={searchterm}
            setSearchterm={setSearchterm}
            setJobfilter={setJobfilter}
          />
          <JobFilter filteredJobs={filteredJobs} deleteJob={deleteJob} />
        </>
      ) : (
        <Login onLogin={setIsLoggedIn} setUser={setUser} />
      )}
    </div>
  );
}

export default App;
