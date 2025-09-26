/** Services.jsx - Emily Kotsis-Wilder - 301505192 200925 **/

export default function Services() {
  const services = [
    {
      title: "Web Development",
      img: "./web-dev.jpg",
      desc: "Building modern, responsive websites and web apps tailored to your needs."
    },
    {
      title: "Mobile App Development",
      img: "./mobile-app.jpg",
      desc: "Designing and developing cross-platform mobile apps with seamless user experiences."
    },
    {
      title: "Database Solutions",
      img: "./database.jpg",
      desc: "Providing efficient and secure database design, setup, and management."
    },
    {
      title: "Cloud Integration",
      img: "./cloud.png",
      desc: "Helping businesses leverage cloud platforms for scalability and reliability."
    },
  ];

  return (
    <section style={{ padding: "2rem" }}>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>My Services</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {services.map((service, index) => (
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
              src={service.img}
              alt={service.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "1rem"
              }}
            />
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}