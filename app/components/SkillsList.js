export default function SkillsList() {

  const skills = [
    "React",
    "Next.js",
    "Tailwind CSS",
    "Supabase"
  ];

  return (
    <div>
      <h2>My Skills</h2>

      <ul>
        {skills.map((skill) => (
          <li key={skill}>
            {skill}
          </li>
        ))}
      </ul>

    </div>
  );
}