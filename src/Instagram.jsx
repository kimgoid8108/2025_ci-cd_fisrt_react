const Instagram = (props) => {
  const name = {
    first: "Martini_rond",
    second: "maxjacobson",
    third: "mis_potter",
  };
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginTop: "10px",
      }}
    >
      <img
        style={{ borderRadius: "50%", width: "100px", height: "100px" }}
        src="man.jpg"
      />
      <div style={{ width: "160px" }}>
        <span style={{ fontWeight: "bold" }}>Martini_rond</span> started
        following you.<span style={{ color: "gray", opacity: "0.8" }}>3d</span>
      </div>
      <button
        style={{
          backgroundColor: "white",
          color: "black",
          width: "100px",
          height: "20px",
          border: "1px solid gray",
          borderRadius: "5px",
        }}
      >
        Message
      </button>
    </section>
  );
};

export default Instagram;
