import { useEffect, useState } from "react";

import { getCandidates } from "../api/candidateApi";

import CandidateCard from "./CandidateCard";

function CandidateList() {

  const [candidates, setCandidates] = useState([]);

  useEffect(() => {

    fetchCandidates();

  }, []);

  const fetchCandidates = async () => {

    try {

      const data = await getCandidates();

      setCandidates(data.candidates);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div
      style={{
        width: "600px",
        margin: "20px auto",
      }}
    >
      <h2>Candidate List</h2>

      {candidates.map((candidate) => (

        <CandidateCard
          key={candidate._id}
          candidate={candidate}
        />

      ))}
    </div>
  );
}

export default CandidateList;