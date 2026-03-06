import React from 'react'

export const Filtercomps = ({jobfilter, searchterm, setSearchterm, setJobfilter}) => {
  return (
    <div>
              <input
        type="text"
        placeholder="Enter search keywords"
        value={searchterm}
        onChange={(e) => setSearchterm(e.target.value)}
      />

      <label>Filter job by: </label>
      <select
        type="text"
        value={jobfilter}
        onChange={(e) => setJobfilter(e.target.value)}
      >
        <option value="">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  )
}
