function CandidateCard({ candidate }) {

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
      }}
    >
      <h3>{candidate.name}</h3>

      <p>Email: {candidate.email}</p>

      <p>
        Skills: {candidate.skills.join(", ")}
      </p>

      <p>
        Experience: {candidate.experience} years
      </p>

      <p>
        Projects: {candidate.projects}
      </p>

      <p>
        Bio: {candidate.bio}
      </p>
    </div>
  );
}

export default CandidateCard;