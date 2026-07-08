const skillCategories = [
  { title: "Mobile Development", skills: ["Flutter", "Dart", "Android SDK", "iOS"] },
  { title: "Architecture & State", skills: ["BLoC", "Provider", "Riverpod", "Clean Architecture", "MVVM"] },
  { title: "Backend & Data", skills: ["Firebase", "Firestore", "SQLite", "REST API", "WebSocket"] },
  { title: "Payments & DevOps", skills: ["Razorpay", "In-App Purchases", "Codemagic", "GitHub Actions"] },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-5 bg-light">
      <div className="container-lg">
        <h2 className="text-center mb-5 fw-bold">Technical Skills</h2>
        <div className="row g-4">
          {skillCategories.map((category) => (
            <div className="col-lg-3 col-md-6" key={category.title}>
              <div className="skill-card p-4 bg-white rounded shadow-sm">
                <h5 className="mb-3">{category.title}</h5>
                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill} className="badge bg-light text-dark me-2 mb-2">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
