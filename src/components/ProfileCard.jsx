import React from "react";

function ProfileCard({ name = "Anonymous", age, bio = "No bio available." }) {
  const truncatedBio =
    bio.length > 100 ? bio.substring(0, 100) + "… Read More" : bio;

  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p>{truncatedBio}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "20px",
    maxWidth: "400px",
    margin: "auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial",
    backgroundColor: "#f9f9f9"
  },
  name: {
    color: "#2c3e50"
  }
};

export default ProfileCard;
