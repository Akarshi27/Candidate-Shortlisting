import { useState } from "react";

import JobRequirementForm from "../components/JobRequirementForm";

import MatchResults from "../components/MatchResults";

import { matchCandidates } from "../api/matchApi";

function Shortlist() {

  const [results, setResults] = useState([]);

  const handleMatch = async (jobData) => {

    try {

      const data =
        await matchCandidates(jobData);

      setResults(data.matched);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div>

      <JobRequirementForm
        onMatch={handleMatch}
      />

      <MatchResults
        results={results}
      />

    </div>
  );
}

export default Shortlist;