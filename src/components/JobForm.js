import React from 'react'

const JobForm = ({       jobTitle,
        setJobTitle,
        company,
        setCompany,
        status,
        setStatus,
        Addjob,
      user}) => {
  return (
    <div>
        <div>
          <p style={{}}>
           <img src={user.picture} height="150px" width="150px"></img> 
            <p>Hello {user.name}</p></p>
            
        <p>
          <input
            type="text"
            value={jobTitle}
            placeholder="Enter the job title"
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </p>
        <p>
          <input
            type="text"
            value={company}
            placeholder="Enter the company"
            onChange={(e) => setCompany(e.target.value)}
          />
        </p>
        <p>
          <label>
            <input
              type="radio"
              value="Applied"
              checked={status === "Applied"}
              onChange={(e) => setStatus(e.target.value)}
            />{" "}
            Applied
          </label>
          <label>
            <input
              type="radio"
              value="Interview"
              checked={status === "Interview"}
              onChange={(e) => setStatus(e.target.value)}
            />{" "}
            Interview
          </label>
          <label>
            <input
              type="radio"
              value="Offer"
              checked={status === "Offer"}
              onChange={(e) => setStatus(e.target.value)}
            />
            Offer
          </label>

          <label>
            <input
              type="radio"
              value="Rejected"
              checked={status === "Rejected"}
              onChange={(e) => setStatus(e.target.value)}
            />
            Rejected
          </label>
        </p>
        {/* <label>Status:</label>
        <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}>
          <option value="Applied">Applied</option>
             <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Offer">Offer</option>
    <option value="Rejected">Rejected</option>
        </select> 
       */}
      </div>
      <p>
        <button onClick={() => Addjob()}> Add Job</button>
      </p>
    </div>
  )
}

export default JobForm