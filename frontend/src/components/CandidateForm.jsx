import { useState } from "react";

import { addCandidate } from "../api/candidateApi";

function CandidateForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    projects: "",
    bio: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const candidateData = {
        ...formData,

        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim()),

        experience: Number(formData.experience),
      };

      await addCandidate(candidateData);

      alert("Candidate Added Successfully");

      setFormData({
        name: "",
        email: "",
        skills: "",
        experience: "",
        projects: "",
        bio: "",
      });

    } catch (error) {

      console.log(error);

      alert("Error Adding Candidate");
    }
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "20px auto",
      }}
    >
      <h2>Add Candidate</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          value={formData.skills}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="experience"
          placeholder="Experience"
          value={formData.experience}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="projects"
          placeholder="Projects"
          value={formData.projects}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="bio"
          placeholder="Bio"
          value={formData.bio}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Candidate
        </button>

      </form>
    </div>
  );
}

export default CandidateForm;