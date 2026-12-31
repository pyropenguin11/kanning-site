import React from 'react';
import { faFireFlameCurved, faGraduationCap, faUserTie, faGears} from '@fortawesome/free-solid-svg-icons';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import ResumeCard from '../content-display/ResumeCard';
import '../../styles/shared.css';
const Resume = () => {
  const summary = {
    blurb: 'Software Engineer with 5+ years of experience building and modernizing software in workforce management, retail, and healthcare. I work with C#/.NET, SQL Server, and Azure, with a focus on cloud migrations, event-driven integrations, and CI/CD.',
  };

  const education = [
    {
      school: 'University of Minnesota',
      location: 'Minneapolis, MN',
      items: [
        { title: 'M.S. in Computer Science', detail: 'December 2025' },
        { title: 'B.S. in Computer Science and Mathematics', detail: 'December 2019' },
      ],
    },
  ];

  const experience = [
    {
      company: 'C.H. Robinson',
      location: 'Eden Prairie, MN',
      roles: [
        {
          role: 'Software Engineer III',
          dates: 'December 2026 – Present',
        },
      ],
    },
    {
      company: 'TempWorks Software',
      location: 'Bloomington, MN',
      roles: [
        {
          role: 'Senior Software Engineer',
          dates: 'June 2026 – December 2026',
        },
        {
          role: 'Software Engineer',
          dates: 'July 2024 – June 2026',
        },
      ],
    },
    {
      company: 'Blain’s Farm and Fleet',
      location: 'Janesville, WI',
      roles: [
        {
          role: 'Software Developer',
          dates: 'January 2022 – June 2023',
        },
      ],
    },
    {
      company: 'Epic Systems',
      location: 'Madison, WI',
      roles: [
        {
          role: 'Software Developer',
          dates: 'February 2020 – December 2021',
        },
      ],
    },
    {
      company: 'TCF Bank',
      location: 'Plymouth, MN',
      roles: [
        {
          role: 'IT Digital Intern',
          dates: 'May 2018 – August 2018',
        },
      ],
    },
    {
      company: 'Optum',
      location: 'Minnetonka, MN',
      roles: [
        {
          role: 'IT Digital Intern',
          dates: 'June 2017 – August 2017',
        },
      ],
    },
  ];

  const technicalSkills = {
    coreLanguages: ['C#', 'JavaScript', 'TypeScript', 'SQL'],
    backend: ['.NET', 'Entity Framework', 'SQL Server', 'REST APIs'],
    frontend: ['React', 'Redux', 'RTK Query'],
    cloudAndDevOps: ['Azure App Service', 'Azure Front Door', 'Azure Functions', 'Azure Service Bus', 'Azure DevOps (YAML)', 'Docker'],
  };

  const cards = [
    {
      header: "Summary",
      icon: faFireFlameCurved,
      fragment: (
        <div className="resume-summary">
          <p>{summary.blurb}</p>
          <div className="resume-summary-contact">
            <span><a href="/contact">Contact form</a></span>
          </div>
        </div>
      ),
    },
    {
      header: "Work Experience",
      icon: faUserTie,
      fragment: (
        <div className="resume-section">
          {experience.map((employer) => (
            <div className="resume-entry" key={employer.company}>
              <div className="resume-entry-header">
                <h3>{employer.company}</h3>
                <span>{employer.location}</span>
              </div>
              {employer.roles.map((role) => (
                <div className="resume-entry" key={role.role}>
                  <div className="resume-entry-meta">
                    <strong>{role.role}</strong>
                    <span>{role.dates}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ),
    },
    {
      header: "Technical Skills",
      icon: faGears,
      fragment: (
        <div className="resume-section resume-skills">
          <div>
            <h4>Core Languages</h4>
            <p>{technicalSkills.coreLanguages.join(', ')}</p>
          </div>
          <div>
            <h4>Backend</h4>
            <p>{technicalSkills.backend.join(', ')}</p>
          </div>
          <div>
            <h4>Frontend</h4>
            <p>{technicalSkills.frontend.join(', ')}</p>
          </div>
          <div>
            <h4>Cloud and DevOps</h4>
            <p>{technicalSkills.cloudAndDevOps.join(', ')}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Education",
      icon: faGraduationCap,
      fragment: (
        <div className="resume-section">
          {education.map((entry) => (
            <div className="resume-entry" key={entry.school}>
              <div className="resume-entry-header">
                <h3>{entry.school}</h3>
                <span>{entry.location}</span>
              </div>
              <ul>
                {entry.items.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    },
  ];
  return (
    <>
      <div className="wrapper">
      <Navbar/>
      <div className="main-container">
        <div className="content-container">
        <h1>
          Resume
        </h1>
        <div className="cards-container">
          {cards.map((c) => {
            return (
              <ResumeCard
                key={c.header}
                header={c.header}
                icon={c.icon}
                fragment={c.fragment}
              />
            );
          })}
        </div>
        </div>
      </div>
      <Footer />
      </div>
    </>
  );
};

export default Resume;
