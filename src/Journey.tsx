const milestones = [
  {
    year: "2022",
    date: "2022–2023",
    title: "Ghent University",
    role: "Dutch B2 · Language course",
    description:
      "Learning Dutch to B2 level: the first step in my path in Belgium.",
    logo: "ugent",
  },
  {
    year: "2023",
    date: "Sep 2023–Jun 2025",
    title: "HOGENT",
    role: "Associate Degree in Programming",
    description:
      "120 ECTS across software engineering, web development, databases and team projects. Graduated with distinction.",
    logo: "hogent",
  },
  {
    year: "2026",
    date: "2026–present",
    title: "Building HeyDino",
    role: "Co-founder · Antwerp",
    description:
      "From shaping the product to building the React frontend, Node.js backend and AWS infrastructure.",
    initials: "HD",
  },
  {
    year: "Now",
    date: "Aug 2026–present",
    title: "Dino Cashera",
    role: "Independent project · In development",
    description:
      "Building a restaurant point-of-sale system with Avalonia, ASP.NET Core and MySQL.",
    initials: "d.",
  },
];
function Logo({ logo, initials }: { logo?: string; initials?: string }) {
  return (
    <span className="journey-logo" aria-hidden="true">
      {logo ? (
        <img
          src={`/logos/${logo}.png`}
          alt=""
          width="42"
          height="42"
          loading="lazy"
        />
      ) : (
        <span>{initials}</span>
      )}
    </span>
  );
}
function Milestone({ item }: { item: (typeof milestones)[number] }) {
  return (
    <li className="journey-milestone">
      <span className="journey-year eyebrow">{item.year}</span>
      <div className="journey-content">
        <div className="journey-heading">
          <Logo logo={item.logo} initials={item.initials} />
          <div>
            <h3>{item.title}</h3>
            <p className="journey-role">{item.role}</p>
          </div>
        </div>
        <p className="journey-date eyebrow">{item.date}</p>
        <p className="journey-description">{item.description}</p>
      </div>
    </li>
  );
}
export default function Journey() {
  return (
    <section
      className="journey section"
      id="journey"
      aria-labelledby="journey-title"
    >
      <h2 id="journey-title">The path so far.</h2>
      <p className="journey-intro">
        From learning Dutch to building software in Belgium.
      </p>
      <ol className="journey-list">
        {milestones.slice(0, 2).map((item) => (
          <Milestone key={item.title} item={item} />
        ))}
        <li className="journey-milestone">
          <span className="journey-year eyebrow">2025</span>
          <div className="journey-content">
            <h3>Forcebit &amp; Fluwsy</h3>
            <p className="journey-parallel-intro">
              Both roles began in February 2025.
            </p>
            <div className="journey-jobs">
              <article className="journey-job">
                <Logo logo="forcebit" />
                <p className="eyebrow">Feb–May 2025</p>
                <h4>Forcebit</h4>
                <p className="journey-job-role">Python developer intern</p>
                <p>
                  Real-time sensor monitoring with PyQt5, Python concurrency and
                  Raspberry Pi.
                </p>
                <p className="journey-job-detail eyebrow">
                  Leuven · Internship
                </p>
              </article>
              <article className="journey-job">
                <Logo logo="fluwsy" />
                <p className="eyebrow">Feb 2025–Apr 2026</p>
                <h4>Fluwsy</h4>
                <p className="journey-job-role">Frontend → Full-stack</p>
                <p>
                  React interfaces grew into Node.js APIs, then AWS deployment
                  and app maintenance.
                </p>
                <ul className="journey-job-detail eyebrow">
                  <li>Apr 2025 · Full-stack</li>
                  <li>Jul 2025 · Infrastructure / DevOps</li>
                </ul>
              </article>
            </div>
          </div>
        </li>
        {milestones.slice(2).map((item) => (
          <Milestone key={item.title} item={item} />
        ))}
      </ol>
    </section>
  );
}
