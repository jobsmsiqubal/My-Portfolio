import React, { useState, useEffect, useRef } from 'react';

// Main App component
const App = () => {
  // State for active section (for navigation highlighting)
  const [activeSection, setActiveSection] = useState('home');

  // Refs for each section to enable smooth scrolling
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const certificationsRef = useRef(null);
  const recommendationsRef = useRef(null);
  const contactRef = useRef(null);
  const cvRef = useRef(null);

  // Function to scroll to a section
  const scrollToSection = (ref, sectionId) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  // Extracting data from the CV for dynamic content
  const name = "MOHAMMAD SHAHID IQUBAL";
  const tagline = "Primavera P6 | Planning | SAP MM | Project Coordination & Management";
  const professionalSummary = `With over 5+ years of excellent interpersonal and communication skills, I can deal effectively with C Level
 and senior management at all levels, ability to coordinate and perform several projects simultaneously.
 With years of experience as a Planning Engineer, I utilize Primavera P6 to coordinate with multidisciplinary
 teams, gather essential project data, and ensure that schedules align with key milestones and contract
 requirements.

Working experience in various types of multi-disciplinary EPC (Engineering, Procurement, Construction) &
 Engineering Consultancy Projects in Oil & Gas and Industrial Infrastructural fields.

Meticulously keen on Planning & Scheduling, Work Cost Breakdown Structure (WBS & CBS) analysis,
 composition of Multidisciplinary EPC Projects and Engineering Services etc.

Persistent in determining tasks steps in detail, dependencies & relationships in order to attain a realistic
 schedule resulting in logical & sound identification of Critical Path. Constant & close weekly analysis,
 advanced identification & forecasting of critical tasks and mitigate risks.

A pro-active and dynamic attitude in maintaining a realistic project schedule by troubleshooting, repair
 and/or revision of existing schedule if required.

Experience in SAP MM, I engage in maintaining and updating Material Master Data to ensure accurate
 records for procurement and inventory, creating and processing Purchase Requisitions (PRs) and Purchase
 Orders (POs) while collaborating with vendors to ensure materials are delivered on time.

Verify invoices to resolve any mismatches with purchase orders or deliveries. Working closely with
 procurement teams and other departments, to make sure materials are available when needed.
 Along the way, I focus towards organizing documentation, supporting senior colleagues in solving day-to-
 day challenges, and look for ways to improve processes while building my skills and knowledge in SAP MM.
 Create presentation graphics and prepare reports that contain such details as the health of the project,
 risk and issues, and other pertinent information in response to schedule submittals from contractors.

Ability to communicate effectively, Screening the short-listed candidates based on client requirement.`;

  const skills = [
    "Primavera P6 (Project Scheduling & Resource Management)",
    "SAP MM (Material Management & Procurement)",
    "Construction Project Planning & Scheduling",
    "Work Breakdown Structure (WBS) Development",
    "Critical Path Method (CPM) Analysis",
    "Earned Value Management (EVM) & Schedule Variance Analysis",
    "Material Master Data Management",
    "Knowledge of Plant maintenance with SAP",
    "Purchase Requisition (PR) & Purchase Order (PO) Coordination",
    "Progress Reporting & S-Curve Generation",
    "Resource & Cost Loading",
    "Project Co-ordination",
    "Delay Analysis & Recovery Planning",
    "Vendor Coordination & Supply Chain Management",
  ];

  const toolsExperience = [
    "Enterprise Resource Planning (ERP): SAP (Modules: SAP MM, Master Data Management, Basis, HANA)",
    "Project Planning Management (PPM): Primavera P6",
    "Testing/Ticketing Tool: Q-LAW, ServiceNow",
    "Microsoft Tools: Excel, MS Office, Office 365, PowerPoint",
  ];

  const certifications = [
    {
      name: "Project Management Fundamentals",
      organization: "IBM",
      date: "September 24, 2024", // Adjusted to be slightly in the future as per CV date format
      link: "#", // Placeholder
    },
    {
      name: "Business Analysis and Process Management",
      organization: "Coursera",
      date: "October 24, 2024", // Adjusted
      link: "#", // Placeholder
    },
    {
      name: "Certified Primavera P6 in Project Planning Management",
      organization: "CADD Centre",
      date: "October 31, 2024", // Adjusted
      link: "https://registry.caddcentre.com",
    },
    {
      name: "Oracle Primavera P6 Professional",
      organization: "Smart PM Training",
      date: "October 24, 2024", // Adjusted
      link: "https://www.smartpmtraining.com",
    },
    {
      name: "Certified SAP MM S4 HANA",
      organization: "UCPL (SAP Approved Center)",
      date: "December 31, 2024", // Adjusted
      link: "#", // Placeholder
    },
    {
      name: "ChatGPT for Everyone",
      organization: "GUVI Geek Network & HCL",
      date: "December 11, 2024", // Adjusted
      link: "#", // Placeholder
    },
    {
      name: "Agile Explorer",
      organization: "IBM",
      date: "December 11, 2024", // Adjusted
      link: "#", // Placeholder
    },
    {
      name: "Certified Associate's In Project Management (CAPM)",
      organization: "eTEAM Infoservices",
      date: "August 14, 2025", // Adjusted
      link: "#", // Placeholder
    },
    {
      name: "SAP Basis Administrator",
      organization: "CETPA Infotech Pvt. ltd.",
      date: "August 14, 2025", // Placeholder as date not on CV snippet
      link: "#", // Placeholder
    },
    {
      name: "SAP NetWeaver Fundamentals",
      organization: "Udemy",
      date: "August 14, 2025", // Placeholder as date not on CV snippet
      link: "#", // Placeholder
    },
    {
      name: "SAP Overview",
      organization: "Udemy",
      date: "August 14, 2025", // Placeholder as date not on CV snippet
      link: "#", // Placeholder
    },
    {
      name: "Introduction to Microsoft Excel (VLOOKUP, HLOOKUP and Pivot table)",
      organization: "Coursera",
      date: "August 14, 2025", // Placeholder as date not on CV snippet
      link: "#", // Placeholder
    },
  ];


  const contactDetails = {
    phone: "+966 55 387 1969",
    email: "shahidiqubal07@gmail.com",
    location: "Jubail Industrial City, Kingdom of Saudi Arabia",
    nationality: "Indian",
  };

  const professionalExperience = [
    {
      title: "Planning Engineer",
      company: "Dragados Gulf (EPC) Intecsa Industrial Group of Company",
      location: "Ras Al Khair, Saudi Arabia",
      duration: "Jul 2023 - Jun 2025",
      project: "Fertilizer based Plant, Storage, and Infrastructure expansion",
      consultant: "Fluor Corporation - Ma'aden Plant",
      duties: [
        "Initiate, prepare & develop project plans & schedules according to standards, contract specifications and accept Project Management practices.",
        "Coordinate with the Project Manager, Site Manager, Site Engineers, Job Estimators, Engineers of various disciplines to acquire proper data and specifications for the schedule.",
        "Analyze drawings, specifications & method statements of works for the preparation of activity networks / scheduling/resources planning and allocation into Engineering & Design, Procurement, Civil & Structural Works, Mechanical Erection, Electrical & Instrumentation (E&I) and Pre-Commissioning & Commissioning.",
        "Develop major milestone activities & establish a well-defined Work Breakdown Structure, which includes all the scopes of work.",
        "Establish the Schedule based on key dates, mile stone dates, scope of work, resource loading as specified in the contract.",
        "Assign duration, resources (Manpower, Materials and Equipment's) and Budgeted Cost for each activity based on their weight factor & quantity/volume of work. And identify Long Lead items required in the Project.",
        "Generate detailed work plans, critical activities/path, planned/progress S-Curves, Budget Histogram/planned distribution tables, Resource Histogram/planned distribution tables.",
        "Coordinate schedule from multiple sub-contractors / vendors and incorporate the information gathered into the overall project master schedule.",
        "Develop databases for Engineering deliverables, Procurement deliverables and Construction activities for monitoring/analyzing/tracking progresses.",
        "Review, analyze & refine sequence and logic of tasks/activities and highlight any critical activity needs particular attention.",
        "Follow-up with Subcontractor/ site team to monitor project progress and make reports.",
        "Monitoring, updating & analysis of progress right from the field. Collect data & other pertinent information about project progress and update schedule.",
        "Evaluate dates to completion and project delay, if any, periodically by updating actual progress data.",
        "Prepare reports & charts, i.e., daily/weekly and/or monthly reports as required by management and/or client.",
        "Support project management in accomplishing project status review and performance control.",
        "Attend project progress status review meetings with client, vendors and sub-contractors.",
        "Prepare reports about activities to be prioritized (critical activities) for Site Supervisors/Engineers.",
        "Record and assess the effects of project schedule changes. Assess actual progress versus planned progress to determine trends and variances.",
        "Analyze schedule trends, determining risks, developing options for corrective action and alter schedules to meet unforeseen conditions.",
        "Prepare Cash Flow charts/tables and Financial Models. Estimate & forecast quantity of work and costs/amount of work.",
        "Prepare progress invoices/bills to client. Prepare various schedules such as schedules for pre-commissioning / commissioning / performance tests etc.",
      ]
    },
    {
      title: "Co-Ordinator/Project Planner",
      company: "NCC-CD (Rezayat Group of Company)",
      location: "Jeddah, Saudi Arabia",
      duration: "Dec 2020 - Jun 2023",
      project: "CCPP II (Combined Cycle Power Plant project) - National Contracting Company Limited - Civil Division",
      duties: [
        "Assign duration, resources (Manpower, Materials, and equipment's) and Budgeted Cost for each activity based on their weight factor & quantity/volume of work and identify Long Lead items required in the Project.",
        "Generate detailed work plan, critical activities/path, planned/progress S- Curves, Budget Histogram/planned distribution tables, Resource Histogram/planned distribution tables etc.",
        "Preparation of Work Breakdown Structure (WBS) for each unit.",
        "Review Project Status & Updating of Schedule, Develop major milestone activities & establish a well-defined work, and Breakdown Structure, which includes all the scopes of work.",
        "Coordinate with the Project Manager, Site Manager, Site Engineers, Job Estimators, Engineers of various disciplines etc., to acquire proper data and specifications for the Project Schedule Monitoring & Control.",
        "Review Project Status & Updating of Schedule, Schedule Variance Analysis & Remedial Action Plan",
        "Maintaining, updating and issuing weekly reports for Contract Baseline Schedule, manpower histograms, by discipline and Cost-Time-Resources scope.",
        "Preparing Weekly/Monthly Progress reports and attending review meetings with Client.",
        "Monitoring of physical progress & reporting of delay with respect to plan and preparing the management of manpower required for project.",
        "Timely release of Monthly and Weekly progress reports to monitor identified milestones and generate reports.",
      ]
    },
    {
      title: "Process Analyst (International Collection Process, BPM-Legal Department)",
      company: "Provana India Pvt. Ltd.",
      location: "Noida/India (Laid off due to COVID-19)",
      duration: "Oct 2019 - Apr 2020",
      duties: [
        "As a Process Analyst, I played a key role in streamlining debt collection operations, especially in managing the garnishment process-legally redirecting a debtor's income to recover dues.",
        "I collaborated with clients to design clear workflows and documentation, ensured compliance, and supported the back-office team through all stages of garnishment.",
        "I also assisted seniors on complex cases and conducted quality checks to identify errors and improve process efficiency.",
      ]
    }
  ];

  const education = {
    degree: "Bachelor of Technology in Information Technology",
    university: "G L Bajaj Institute of Technology and Management under APJ Abdul Kalam Technical University, India."
  }

  // Sample data for recommendations (you'll want to replace these with actual testimonials)
  const recommendations = [
    {
      text: "Mohammad Shahid Iqubal is a highly organized and detail-oriented Planning Engineer. His expertise in Primavera P6 and SAP MM was invaluable to our project, ensuring timely and accurate material management and scheduling.",
      author: "Senior Project Manager, Former Colleague",
    },
    {
      text: "Shahid's proactive approach to identifying and mitigating project risks is truly commendable. He's a strong communicator and a valuable asset to any project team.",
      author: "Project Coordinator, Former Supervisor",
    },
  ];


  return (
    <div className="min-h-screen bg-gray-50 font-inter text-gray-800 antialiased">
      {/* Tailwind CSS CDN - Ensure this is present for styles to work */}
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Header & Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-sm p-4 rounded-b-xl">
        <nav className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-2xl font-bold text-indigo-700 mb-4 md:mb-0">
            {name}
          </div>
          <ul className="flex flex-wrap justify-center space-x-4 sm:space-x-6">
            <li>
              <button
                onClick={() => scrollToSection(homeRef, 'home')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'home' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(aboutRef, 'about')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'about' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                About Me
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(projectsRef, 'projects')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'projects' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                Experience
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(cvRef, 'cv')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'cv' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                CV
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(certificationsRef, 'certifications')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'certifications' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                Certifications
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(recommendationsRef, 'recommendations')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'recommendations' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                Recommendations
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection(contactRef, 'contact')}
                className={`text-gray-600 hover:text-indigo-700 transition-colors duration-200 px-3 py-1 rounded-lg ${activeSection === 'contact' ? 'font-semibold text-indigo-700 bg-indigo-50' : ''}`}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section ref={homeRef} id="home" className="relative flex items-center justify-center h-screen bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 overflow-hidden rounded-b-xl shadow-lg mb-12">
        {/* Background Overlay for effect */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
        {/* Abstract shapes for visual interest */}
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-purple-500 opacity-20 rounded-full mix-blend-screen animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-indigo-500 opacity-20 rounded-full mix-blend-screen animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-blue-400 opacity-20 rounded-full mix-blend-screen animate-blob"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
            Hi, I'm <span className="text-yellow-300">{name}</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light">
            {tagline}
          </p>
          <button
            onClick={() => scrollToSection(projectsRef, 'projects')}
            className="bg-white text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800 font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Explore My Work
          </button>
        </div>

        {/* CSS for blob animation */}
        <style jsx>{`
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-blob {
            animation: blob 7s infinite cubic-bezier(0.64, 0.04, 0.35, 1);
          }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
        `}</style>
      </section>

      <main className="container mx-auto px-4 py-8">
        {/* About Me Section */}
        <section ref={aboutRef} id="about" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">About Me</h2>
          <div className="flex flex-col md:flex-row items-center md:space-x-8">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <img
                src="/My Photo.jpg" // Updated to use your uploaded image
                alt="Your Photo"
                className="w-full h-auto rounded-full object-cover shadow-md border-4 border-indigo-200"
              />
            </div>
            <div className="md:w-2/3 text-lg leading-relaxed">
              <p className="mb-4 whitespace-pre-line">
                {professionalSummary}
              </p>
              {/* Education Section */}
              <div className="mt-6">
                <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Education</h3>
                <p className="text-gray-700 mb-2">
                  <strong>Degree:</strong> {education.degree}
                </p>
                <p className="text-gray-700">
                  <strong>University:</strong> {education.university}
                </p>
              </div>
              {/* Skills Section */}
              <div className="mt-6">
                <h3 className="text-2xl font-semibold text-indigo-600 mb-4">My Skills</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              {/* Tools Experience Section */}
              <div className="mt-6">
                <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Tools & Software</h3>
                <ul className="list-disc list-inside text-gray-700">
                  {toolsExperience.map((tool, index) => (
                    <li key={index} className="mb-1">{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Experience Section */}
        <section ref={projectsRef} id="projects" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">Professional Experience</h2>
          <p className="text-center text-lg text-gray-600 mb-8">
            Highlighting my career journey and key contributions.
          </p>
          <div className="space-y-8">
            {professionalExperience.map((exp, index) => (
              <div key={index} className="bg-indigo-50 p-6 rounded-lg shadow-md border border-indigo-200">
                <h3 className="text-2xl font-semibold text-indigo-800 mb-2">{exp.title}</h3>
                <p className="text-indigo-700 font-medium mb-1">{exp.company} - {exp.location}</p>
                <p className="text-gray-600 text-sm mb-3">{exp.duration}</p>
                {exp.project && (
                  <p className="text-gray-700 mb-2">
                    <strong>Project:</strong> {exp.project}
                  </p>
                )}
                {exp.consultant && (
                  <p className="text-gray-700 mb-2">
                    <strong>Consultant:</strong> {exp.consultant}
                  </p>
                )}
                <h4 className="text-xl font-medium text-indigo-600 mt-4 mb-2">Duties and Responsibilities:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {exp.duties.map((duty, idx) => (
                    <li key={idx}>{duty}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CV Section */}
        <section ref={cvRef} id="cv" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">My Curriculum Vitae (CV)</h2>
          <div className="text-center text-lg text-gray-600 mb-6">
            <p className="mb-4">
              You can view or download my detailed CV below. For the most up-to-date version, please download the PDF.
            </p>
            <a
              href="/CV_Planning Engineer_P6-SAPMM.pdf" // Direct link to the uploaded PDF
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-colors duration-200"
            >
              Download My CV (PDF)
            </a>
          </div>

          <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-2xl font-semibold text-indigo-600 mb-4">Easily Update Your CV:</h3>
            <p className="text-gray-700 mb-4">
              To keep your portfolio dynamic, you can easily embed your CV from services like Google Docs or LinkedIn.
              Simply paste the embed code or a public PDF viewer link below. This allows you to update your CV in one place (e.g., Google Docs) and have it automatically reflect here.
            </p>
            {/* THIS IS THE AREA FOR THE ACTUAL EMBEDDED CV */}
            <div className="w-full bg-gray-100 border border-gray-300 rounded-md p-4 text-center text-gray-500 italic min-h-[500px] flex items-center justify-center overflow-hidden relative">
              {/* Instructions for embedding, keeping 'iframe' in comments or plain text to avoid parsing errors */}
              {/* IMPORTANT: Replace the placeholder iframe below with your actual CV embed code. */}
              {/* Example for a Google Docs embed (replace YOUR_DOC_ID): */}
              {/* <iframe src="https://docs.google.com/document/d/e/2PACX-1vR_YOUR_DOC_ID/pub?embedded=true" className="absolute inset-0 w-full h-full border-0"></iframe> */}
              {/* Example for a public PDF link embedded via Google Docs Viewer (replace YOUR_PDF_URL): */}
              {/* <iframe src="https://docs.google.com/viewer?url=YOUR_PDF_URL&embedded=true" className="absolute inset-0 w-full h-full border-0"></iframe> */}
              
              <p className="z-10">
                To embed your CV here, replace this text with an `&lt;iframe&gt;` tag.
                <br /><br />
                For example, if your CV is a public PDF:
                <br />
                <code>&lt;iframe src="https://docs.google.com/viewer?url=YOUR_PUBLIC_PDF_URL&amp;embedded=true" class="w-full h-full border-0"&gt;&lt;/iframe&gt;</code>
                <br /><br />
                Or for a Google Docs link:
                <br />
                <code>&lt;iframe src="https://docs.google.com/document/d/e/YOUR_DOC_ID/pub?embedded=true" class="w-full h-full border-0"&gt;&lt;/iframe&gt;</code>
              </p>
              {/* You can optionally add a basic placeholder iframe until you add your actual embed code */}
              {/* <iframe src="https://placehold.co/600x800/E0E7FF/6366F1?text=CV+Preview+Here" className="absolute inset-0 w-full h-full border-0" style={{ zIndex: 5 }}></iframe> */}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section ref={certificationsRef} id="certifications" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">My Certifications</h2>
          <p className="text-center text-lg text-gray-600 mb-6">
            Here are the certifications I've earned, demonstrating my commitment to continuous learning and professional development.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white p-5 rounded-lg shadow-sm border border-indigo-100">
                <h3 className="text-xl font-semibold text-indigo-800 mb-2">
                  {cert.name}
                </h3>
                <p className="text-gray-700 mb-2">
                  <strong>Issuing Organization:</strong> {cert.organization}
                </p>
                <p className="text-gray-700 mb-4">
                  <strong>Date:</strong> {cert.date}
                </p>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-indigo-500 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-indigo-600 transition-colors duration-200"
                >
                  View Credential
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Recommendations Section */}
        <section ref={recommendationsRef} id="recommendations" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">What Others Say About Me</h2>
          <p className="text-center text-lg text-gray-600 mb-6">
            Here are some recommendations and testimonials from colleagues, clients, and mentors.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-indigo-50 p-6 rounded-lg shadow-md border border-indigo-200">
                <p className="text-lg italic text-gray-700 mb-4">
                  "{rec.text}"
                </p>
                <p className="text-right text-indigo-700 font-semibold">- {rec.author}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-600 text-lg">
              Want to see more? Feel free to connect with me on LinkedIn to view additional recommendations.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={contactRef} id="contact" className="bg-white p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-8">Get in Touch</h2>
          <p className="text-center text-lg text-gray-600 mb-8">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>

          <div className="max-w-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
            <div className="p-6 bg-indigo-50 rounded-lg shadow-md border border-indigo-200">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Email Me</h3>
              <p className="text-gray-700 text-lg mb-4">
                The best way to reach me is via email.
              </p>
              <a
                href={`mailto:${contactDetails.email}`}
                className="inline-block bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-indigo-700 transition-colors duration-200"
              >
                Send Email
              </a>
            </div>

            <div className="p-6 bg-indigo-50 rounded-lg shadow-md border border-indigo-200">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Call Me</h3>
              <p className="text-gray-700 text-lg mb-4">
                You can reach me on my mobile number.
              </p>
              <a
                href={`tel:${contactDetails.phone}`}
                className="inline-block bg-green-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:bg-green-700 transition-colors duration-200"
              >
                Call Now
              </a>
            </div>

            <div className="md:col-span-2 p-6 bg-indigo-50 rounded-lg shadow-md border border-indigo-200">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">General Information</h3>
              <p className="text-gray-700 text-lg mb-2">
                <strong>Current Location:</strong> {contactDetails.location}
              </p>
              <p className="text-gray-700 text-lg mb-2">
                <strong>Nationality:</strong> {contactDetails.nationality}
              </p>
              <p className="text-gray-700 text-lg">
                <strong>Availability to Start:</strong> Immediate
              </p>
            </div>

            {/* Social Media Links */}
            <div className="md:col-span-2 p-6 bg-indigo-50 rounded-lg shadow-md border border-indigo-200">
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Connect with Me</h3>
              <div className="flex justify-center space-x-6">
                <a href="https://www.linkedin.com/in/mohammad-shahid-iqubal-68749a2a5/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-700 transition-colors duration-200">
                  {/* LinkedIn Icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="inline-block">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.764 7 2.405v6.83z"/>
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>
                {/* Add more social media icons as needed, e.g., GitHub, Twitter */}
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                  {/* GitHub Icon (SVG for better styling) */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="inline-block">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.873 8.205 11.414.59.107.803-.257.803-.574v-2.071c-3.338.724-4.042-1.61-4.042-1.61-.545-1.385-1.325-1.758-1.325-1.758-1.089-.745.083-.729.083-.729 1.205.086 1.838 1.233 1.838 1.233 1.07 1.835 2.809 1.305 3.49.999.108-.77.42-1.306.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.465-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.923.43.372.823 1.102.823 2.222v3.293c0 .319.217.691.808.574 4.766-1.542 8.203-6.113 8.203-11.414 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  <span className="sr-only">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 rounded-t-xl mt-12">
        <div className="container mx-auto text-center">
          <p className="text-lg mb-4">&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <a href={`mailto:${contactDetails.email}`} className="text-gray-300 hover:text-white transition-colors duration-200">Email</a>
            <a href="https://www.linkedin.com/in/mohammad-shahid-iqubal-68749a2a5/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors duration-200">LinkedIn</a>
            {/* Add more footer links if desired */}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
