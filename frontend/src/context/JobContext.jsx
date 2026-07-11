import { createContext, useContext, useState } from "react";

const JobContext = createContext();

export const JobProvider = ({ children }) => {

  const [jobFile, setJobFile] = useState(null);

  const [jobAnalysis, setJobAnalysis] = useState(null);

  const [rankedCandidates, setRankedCandidates] = useState([]);

  const [totalCandidates, setTotalCandidates] = useState(0);

  return (

    <JobContext.Provider
      value={{

        jobFile,
        setJobFile,

        jobAnalysis,
        setJobAnalysis,

        rankedCandidates,
        setRankedCandidates,

        totalCandidates,
        setTotalCandidates

      }}
    >

      {children}

    </JobContext.Provider>

  );

};

export const useJob = ()=>useContext(JobContext);