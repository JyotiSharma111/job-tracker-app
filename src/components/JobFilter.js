import React from 'react'

const JobFilter = ({filteredJobs,deleteJob}) => {
  return (
    <div>      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Company</th>
            <th>Status</th>
            <th>Date applied</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredJobs.map((j) => (
            <tr key={j.id} className={j.Status}>
              <td>{j.Title}</td>
              <td>{j.Company}</td>
              <td>{j.Status}</td>
              <td>{j.date}</td>
              <td>
                <button onClick={() => deleteJob(j)}> Delete job</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
  )
}

export default JobFilter