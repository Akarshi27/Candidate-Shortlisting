function MatchResults({ results }) {

  return (
    <div
      style={{
        width: "700px",
        margin: "20px auto",
      }}
    >
      <h2>Match Results</h2>

      {results.map((candidate) => (

        <div
          key={candidate._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{candidate.name}</h3>

          <p>
            Match Score:
            {" "}
            {candidate.matchScore}%
          </p>

          <p>
            Matched Skills:
            {" "}
            {candidate.matchedSkills.join(", ")}
          </p>

        </div>

      ))}
    </div>
  );
}

export default MatchResults;