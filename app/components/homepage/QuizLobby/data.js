export const generateDummyData = () => {
  const data = [];
  
  const categories = [
    { type: "Frontend", techs: ["React", "Vue", "Angular", "Svelte", "Next.js", "Tailwind CSS", "Redux", "HTML5/CSS3"] },
    { type: "Backend", techs: ["Node.js", "Express", "Django", "Spring Boot", "GoLang", "Ruby on Rails", "FastAPI", "NestJS"] },
    { type: "Database", techs: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Cassandra", "Firebase", "DynamoDB", "Prisma"] },
    { type: "DevOps", techs: ["Docker", "Kubernetes", "Jenkins", "AWS", "Terraform", "CI/CD", "Linux", "Nginx"] },
    { type: "Language", techs: ["JavaScript", "Python", "Java", "C++", "Rust", "TypeScript", "C#", "PHP"] },
    { type: "Mobile", techs: ["React Native", "Flutter", "Swift", "Kotlin", "Android", "iOS"] },
    { type: "AI/ML", techs: ["TensorFlow", "PyTorch", "OpenAI API", "Machine Learning", "Data Science", "NLP"] }
  ];

  const modifiers = [
    "Basics", "Advanced Patterns", "Mastery", "Interview Prep", 
    "Architecture", "Challenge", "Deep Dive", "Best Practices", 
    "Crash Course", "Real-world Scenarios", "System Design", "Optimization"
  ];

  for (let i = 1; i <= 100; i++) {
    // Randomly pick a category
    const category = categories[Math.floor(Math.random() * categories.length)];
    // Randomly pick a tech from that category
    const tech = category.techs[Math.floor(Math.random() * category.techs.length)];
    // Randomly pick a modifier title
    const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
    
    // Random status (70% chance of 'live' for better UI feel)
    const status = Math.random() > 0.3 ? "live" : "ended";
    
    // Random participants logic
    const max = Math.floor(Math.random() * 200) + 50; // Max between 50 and 250
    const participants = status === "ended" ? max : Math.floor(Math.random() * max);

    data.push({
      id: i,
      name: `${tech}: ${modifier}`,
      status: status,
      type: category.type,
      participants: participants,
      max: max,
    });
  }

  return data;
};