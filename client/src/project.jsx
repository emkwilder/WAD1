/** project.jsx - Emily Kotsis-Wilder - 301505192 - 200925 **/

export default function Project() {
  const projectData = [
    {
      title: "Project One",
      img: "./project1.jpg",
      desc: "This is my current passion project. It involves building a desktop application to import, organize and lookup my various libraries of content."
    },
    {
      title: "Project Two",
      img: "./project2.jpg",
      desc: "This is the second project description. It highlights key features and outcomes."
    },
    {
      title: "Project Three",
      img: "./project3.jpg",
      desc: "This is the third project description. It shows what was built and why it matters."
    }
  ];

  return (
    <>
      

      <section style={{ padding: "2rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>My Projects</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem"
          }}
        >
          {projectData.map((project, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "12px",
                padding: "1rem",
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={project.img}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                
                }}
              />
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <p> Project 1 is my current passion project of mine. It involves building a desktop application to import, organize and lookup my various libraries of content.</p>
      <p>Project 2 is a past project of mine featuring a Membership registration website that saves all info and sends and email to administration</p>
        <p>Project 3 is a past project of mine featuring a website with a calendar for a resaurant with the corresponding menu items and deals of the day</p>
    </>
  );
}
