import { useState } from "react";

function JobRequirementForm({ onMatch }) {

  const [requiredSkills, setRequiredSkills] =
    useState("");

  const [minExperience, setMinExperience] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    onMatch({
      requiredSkills:
        requiredSkills.split(",").map((s) => s.trim()),

      minExperience: Number(minExperience),
    });
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "20px auto",
      }}
    >
      <h2>Job Requirements</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Required Skills"
          value={requiredSkills}
          onChange={(e) =>
            setRequiredSkills(e.target.value)
          }
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Minimum Experience"
          value={minExperience}
          onChange={(e) =>
            setMinExperience(e.target.value)
          }
          required
        />

        <br /><br />

        <button type="submit">
          Match Candidates
        </button>

      </form>
    </div>
  );
}

export default JobRequirementForm;