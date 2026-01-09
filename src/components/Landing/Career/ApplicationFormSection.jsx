import { CheckCircle, UploadIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { Badge } from "../../ui/CareerUI/badge";
import { Button } from "../../ui/CareerUI/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../ui/CareerUI/card";
import { Input } from "../../ui/CareerUI/input";
import { Label } from "../../ui/CareerUI/label";
import { ToastContainer, toast } from "react-toastify";
import { applyForJob } from "../../../axios/LandingPage";

const jobPositions = [
  {
    designation: "MERN Stack Developer",
    experience: "Fresher + Experianced",
    qualification: "B-Tech 2024-2026",
    requirement: "2",
  },
  {
    designation: "Python Developer",
    experience: "Fresher",
    qualification: "B-Tech/MCA 2024-2026",
    requirement: "1",
  },
  {
    designation: "HR Executive",
    experience: "Fresher",
    qualification: "MBA",
    requirement: "1",
  },
   {
    designation: "Marketing Executive",
    experience: "Fresher",
    qualification: "MBA",
    requirement: "2",
  },
];

const jobDescriptions = {
  "MERN Stack Developer": {
    position: "MERN Stack Developer",
    overview: "We are looking for a skilled MERN Stack Developer to design, develop, and maintain web applications that meet business and technical requirements while ensuring performance, scalability, and security.",
    responsibilities: [
      "Develop and maintain web applications using MongoDB, Express, React, and Node.js.",
      "Design and implement RESTful APIs to support front-end applications.",
      "Collaborate with UI/UX designers, backend developers, and product teams to deliver high-quality solutions.",
      "Write clean, reusable, and efficient code following coding standards.",
      "Perform debugging, performance tuning, and code reviews.",
      "Maintain documentation for code, processes, and system workflows.",
      "Stay up-to-date with emerging technologies and best practices."
    ],
    qualifications: [
      "Bachelor’s degree in Computer Science, Information Technology, or related field.",
      "Strong proficiency in JavaScript, Node.js, React, Express, and MongoDB.",
      "Understanding of REST APIs, web services, and modern front-end frameworks.",
      "Knowledge of version control tools like Git.",
      "Problem-solving mindset with attention to detail.",
      "Excellent communication and teamwork skills."
    ],
    experience: "Fresher or Experienced (0-3 years)",
    employmentType: "Full Time",
    industry: "Software Development / IT",
    location: "Flexible / Office-based",
    workingDays: "Monday to Saturday",
  },

  "Python Developer": {
    position: "Python Developer",
    overview: "We are seeking a Python Developer to develop backend services, APIs, and integrations for our web applications, ensuring code quality, performance, and scalability.",
    responsibilities: [
      "Develop and maintain backend services using Python and frameworks like Django or Flask.",
      "Work with APIs, databases, and third-party integrations.",
      "Write clean, maintainable, and efficient code.",
      "Debug and optimize existing applications for performance and security.",
      "Collaborate with front-end developers and product teams to deliver solutions.",
      "Participate in code reviews and maintain technical documentation."
    ],
    qualifications: [
      "Bachelor’s degree in Computer Science, Information Technology, or related field.",
      "Good knowledge of Python programming and frameworks (Django/Flask).",
      "Understanding of relational and NoSQL databases.",
      "Experience with RESTful APIs and version control (Git).",
      "Strong analytical and problem-solving skills."
    ],
    experience: "Fresher",
    employmentType: "Full Time",
    industry: "IT / Software",
    location: "Flexible / Office-based",
    workingDays: "Monday to Saturday",
  },

  "HR Executive": {
    position: "HR Executive",
    overview: "We are looking for a proactive HR Executive to manage recruitment, employee engagement, HR operations, and administrative functions within the organization.",
    responsibilities: [
      "Handle end-to-end recruitment including sourcing, screening, and scheduling interviews.",
      "Coordinate onboarding and offboarding processes for new hires and exits.",
      "Maintain HR records, attendance, and employee documentation.",
      "Issue HR letters such as Offer, Confirmation, Relieving, and Experience letters.",
      "Address employee grievances and support HR operations.",
      "Assist in policy implementation and compliance."
    ],
    qualifications: [
      "Bachelor’s degree in Human Resources, Business Administration, or related field.",
      "Excellent communication and interpersonal skills.",
      "Familiarity with HRMS, ATS, and MS Office.",
      "Organizational skills and attention to detail.",
      "Ability to work independently and in a team environment."
    ],
    experience: "Fresher | 1+ year experience preferred",
    employmentType: "Full Time",
    industry: "Recruitment / Staffing",
    location: "Flexible / Office-based",
    workingDays: "Monday to Saturday",
  },

  "Marketing Executive": {
    position: "Marketing Executive",
    overview: "We are seeking a dynamic Marketing Executive to plan and execute marketing strategies that enhance brand awareness, generate leads, and drive customer engagement across digital and offline channels.",
    responsibilities: [
      "Plan, develop, and execute integrated marketing campaigns.",
      "Manage social media strategy, content creation, and engagement.",
      "Collaborate with product, sales, and design teams for aligned campaigns.",
      "Analyze market trends and campaign performance to optimize strategies.",
      "Develop marketing collateral, presentations, and promotional materials.",
      "Coordinate with external agencies and vendors for campaign execution.",
      "Ensure brand consistency across all marketing communications."
    ],
    qualifications: [
      "Bachelor’s degree in Marketing, Business Administration, or related field.",
      "Proven experience in digital marketing, content creation, and campaign management.",
      "Strong analytical skills to measure and optimize marketing performance.",
      "Excellent written and verbal communication skills.",
      "Familiarity with marketing tools such as Google Analytics, SEO/SEM, and social media platforms.",
      "Creative mindset and attention to detail."
    ],
    experience: "Fresher or 1-3 years",
    employmentType: "Full Time",
    industry: "Marketing / IT Services",
    location: "Flexible / Remote options available",
    workingDays: "Monday to Saturday",
  },
};


const roles = [
  "MERN Stack Developer",
  "Python Developer",
  "HR Executive",
  "Marketing Executive",
];

const ApplicationFormSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    contact: "",
    role: "",
  });

  const [resume, setResume] = useState(null);
  const fileRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const applyFormRef = useRef(null);
  const [openJob, setOpenJob] = React.useState(null);

  // Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
  // Resume upload handler
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  //Submit handler
 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.fullName || !formData.email || !resume) {
    toast.error("Please fill all required fields");
    return;
  }

  setIsSubmitting(true);

  try {
    const result = await applyForJob(formData, resume);
    toast.success("Application submitted successfully!");

    setFormData({
      fullName: "",
      email: "",
      contact: "",
      role: "",
    });
    setResume(null);
  } catch (error) {
    toast.error(error.message || "Server error. Please try again later");
    console.error(error);
  } finally {
    setIsSubmitting(false);
  }
};

  useEffect(() => {
    document.body.style.overflow = openJob ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openJob]);

  return (
    <section
      className="
  relative w-full
  bg-[linear-gradient(180deg,rgba(0,36,85,1)_0%,rgba(2,92,211,1)_100%)]
  
  px-2 py-8          /* 📱 Mobile */
  sm:px-6 sm:py-10   /* 📱 Large mobile */
  md:px-10 md:py-12 /* 📱 Tablet */
  lg:px-20 lg:py-30 /* 🖥️ Desktop */
"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          <div className="flex flex-col gap-6 translate-y-[-1rem] animate-fade-in  [--animation-delay:0ms]">
            <div className="flex justify-start -ml-16 mb-6">
              <div className="flex items-start ml-10 gap-4">
                {/* ICON */}
                <span
                  className="
      w-9 h-9 flex items-center justify-center
      rounded-full bg-white/15 text-white
      animate-fade-in 
      [--animation-delay:0ms]
    "
                >
                  ✦
                </span>

                {/* LABEL */}
                <Badge
                  variant="outline"
                  className="
        bg-transparent border-0 text-[#fcfcfd]
        text-xl md:text-2xl
        font-semibold tracking-wide
        relative p-0
        animate-fade-in 
        [--animation-delay:120ms]

        after:content-['']
        after:absolute after:left-1/2 after:-bottom-2
        after:-translate-x-1/2
        after:w-12 after:h-[2px]
        after:bg-[#f2f3f6]
      "
                >
                  Careers at IQPaths
                </Badge>
              </div>
            </div>

            <h1 className="[font-family:'DM_Sans',Helvetica] font-bold text-white text-2xl lg:text-4xl tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in  [--animation-delay:200ms]">
              Build Your Future With IQ Paths
            </h1>

            <p className="[font-family:'Inter',Helvetica] lg:w-auto w-[98%] font-normal text-white text-base text-start tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in  [--animation-delay:400ms]">
              At IQ Paths, we create technology-driven learning and career solutions. We are a growing team of innovators, developers, trainers, and professionals who believe in continuous learning, collaboration, and real-world impact.
            </p>

            <p className="[font-family:'Inter',Helvetica] lg:w-auto w-[97%] font-normal text-white text-md text-justify tracking-[0.40px] leading-[normal] translate-y-[-1rem] animate-fade-in  [--animation-delay:600ms]">
              Whether you are a student, a fresher, or an experienced professional, IQPaths offers you the opportunity to learn, grow, and build meaningful solutions in the tech and education space.
            </p>

            <div className="translate-y-[-1rem] animate-fade-in  [--animation-delay:800ms]">
              <h2 className="[font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-[normal] mb-4 -ml-2">
                Current Openings:
              </h2>
              

<ul className="list-none [font-family:'Inter',Helvetica] font-medium text-white text-xl leading-7 space-y-2">
  {roles.map((role, index) => (
    <li key={index} className="flex items-start gap-3">
      <CheckCircle className="w-5 h-5 text-blue-400 mt-1" />
      <span>{role}</span>
    </li>
  ))}
</ul>

            </div>
          </div>
          {/* Job Description Modal */}
          {openJob && (
            <div
              className="fixed inset-0 z-[999] flex justify-center items-start bg-black/40 overflow-y-auto p-4"
              onClick={() => setOpenJob(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="
        bg-white
        w-full max-w-3xl
        rounded-xl
        mt-16 mb-16
        flex flex-col
        shadow-2xl
        max-h-[90vh]
        overflow-y-auto
      "
              >
               {/* HEADER */}
<div className="flex justify-between items-start p-6 border-b">
  <div>
    <h2 className="text-2xl md:text-3xl font-bold text-[#003e90]">
      {jobDescriptions[openJob.designation]?.position}
      <span className="text-xl"> - Job Description</span>
    </h2>
    {/* Job Overview */}
    <p className="text-sm mt-2 text-gray-600">
      {jobDescriptions[openJob.designation]?.overview}
    </p>
  </div>

  <button
    onClick={() => setOpenJob(null)}
    className="text-2xl font-bold text-gray-600 hover:text-black"
  >
    ✕
  </button>
</div>

{/* BODY (SCROLLABLE) */}
<div className="p-6 space-y-6">
  {/* Responsibilities */}
  <section>
    <h3 className="text-lg font-semibold mb-2">Roles & Responsibilities</h3>
    <ul className="list-disc pl-5 space-y-1 text-sm">
      {jobDescriptions[openJob.designation]?.responsibilities.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </section>

  {/* Qualifications */}
  <section>
    <h3 className="text-lg font-semibold mb-2">Qualifications & Skills</h3>
    <ul className="list-disc pl-5 space-y-1 text-sm">
      {jobDescriptions[openJob.designation]?.qualifications.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </section>

  {/* Meta / Details */}
  <section className="text-sm space-y-1">
    <p>
      <b>Employment Type:</b>{" "}
      {jobDescriptions[openJob.designation]?.employmentType}
    </p>
    <p>
      <b>Industry:</b> {jobDescriptions[openJob.designation]?.industry}
    </p>
    <p>
      <b>Location:</b> {jobDescriptions[openJob.designation]?.location}
    </p>
    <p>
      <b>Working Days:</b> {jobDescriptions[openJob.designation]?.workingDays}
    </p>
   
  </section>

  {/* APPLY BUTTON */}
  <button
    onClick={() => {
      setFormData((prev) => ({
        ...prev,
        role: jobDescriptions[openJob.designation]?.position,
      }));
      setOpenJob(null);
      applyFormRef.current?.scrollIntoView({ behavior: "smooth" });
    }}
    className="w-full bg-[#0055c6] text-white py-3 rounded-lg text-lg hover:bg-[#004bb0]"
  >
    Apply Now
  </button>
</div>

              </div>
            </div>
          )}

          <div
            ref={applyFormRef}
            className="scroll-mt-24 md:scroll-mt-32 flex justify-center lg:justify-end translate-y-[-1rem] animate-fade-in  [--animation-delay:400ms]"
          >
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <Card className="lg:w-full w-[97%] mt-[10%] max-w-[564px] bg-white rounded-[20px] overflow-hidden border-0 shadow-lg max-h-[700px]">
                <CardHeader className="pb-6">
                  <CardTitle className="[font-family:'DM_Sans',Helvetica] font-bold text-[#01377e] text-4xl tracking-[0] leading-[normal]">
                    Apply Here
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-1">
                    <Label
                      htmlFor="fullName"
                      className="ml-2 [font-family:'Inter',Helvetica] font-normal text-[#01377e] text-base text-justify tracking-[0] leading-[normal]"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="h-[39px] px-4 py-2.5 bg-white rounded-lg border border-solid border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] [font-family:'Inter',Helvetica] font-normal text-base placeholder:text-[#c4c4c4]"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label
                        htmlFor="email"
                        className="ml-1 [font-family:'Inter',Helvetica] font-normal text-[#01377e] text-base text-justify tracking-[0] leading-[normal]"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="h-[39px] px-4 py-2.5 bg-white rounded-lg border border-solid border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] [font-family:'Inter',Helvetica] font-normal text-base placeholder:text-[#c4c4c4]"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label
                        htmlFor="contact"
                        className="ml-1 [font-family:'Inter',Helvetica] font-normal text-[#01377e] text-base text-justify tracking-[0] leading-[normal]"
                      >
                        Contact No.
                      </Label>
                      <Input
                        id="contact"
                        type="tel"
                        value={formData.contact}
                        onChange={handleChange}
                        placeholder="Enter your phone no."
                        className="h-[39px] px-4 py-2.5 bg-white rounded-lg border border-solid border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] [font-family:'Inter',Helvetica] font-normal text-base placeholder:text-[#c4c4c4]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label
                      htmlFor="role"
                      className="ml-1 [font-family:'Inter',Helvetica] font-normal text-[#01377e] text-base text-justify tracking-[0] leading-[normal]"
                    >
                      Applying For (Role)
                    </Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="What roll you are applying for?"
                      className="h-[39px] px-4 py-2.5 bg-white rounded-lg border border-solid border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] [font-family:'Inter',Helvetica] font-normal text-base placeholder:text-[#c4c4c4]"
                    />
                  </div>

                  <div className="space-y-4 p-[18px] bg-white rounded-[10px] border border-solid border-[#0000001a]">
                    <div className="flex items-center justify-center gap-1 mb-3 px-1.5">
                      <span className="[font-family:'Inter',Helvetica] font-normal text-[#01377e] text-base text-justify tracking-[0] leading-[normal]">
                        Upload Your Resume
                      </span>
                    </div>

                    <input
                      type="file"
                      id="resume"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      ref={fileRef}
                      onChange={handleFileChange}
                    />

                    <Button
                      type="button"
                      onClick={() => fileRef.current.click()}
                      className="w-full h-auto bg-[#0f172b] hover:bg-[#0f172b]/90 text-white rounded-lg border border-solid border-[#0000001a] px-[93px] py-1.5 transition-colors"
                    >
                      <UploadIcon className="w-4 h-4 mr-[17px]" />
                      <span className="[font-family:'Arial-Regular',Helvetica] font-normal text-sm text-center tracking-[0] leading-5">
                        {resume ? resume.name : "Upload File"}
                      </span>
                    </Button>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-auto bg-[#80b7ff4c] hover:bg-[#80b7ff66] text-[#01377e] rounded-lg border-2 border-solid border-[#01377e] p-2.5 transition-colors"
                  >
                    <span className="[font-family:'Inter',Helvetica] font-medium text-2xl tracking-[0] leading-[normal]">
                      {isSubmitting ? "Processing..." : "Apply"}
                    </span>
                  </Button>
                </CardContent>
              </Card>
            </form>
          </div>
        </div>
        <ToastContainer
          position="top-right"
          autoClose={3000} //  3 seconds me auto hide
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss={false}
          draggable
          pauseOnHover
          theme="light"
        />

        <div className="space-y-9 translate-y-[-1rem] animate-fade-in  [--animation-delay:1000ms]">
          <div className="bg-[#ebf3ff] rounded-[10px] px-[26px] py-1">
            <h2 className="[font-family:'DM_Sans',Helvetica] font-bold text-[#0258c9] text-4xl tracking-[0] leading-[normal] text-center">
              Available Positions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobPositions.map((job, index) => (
              <Card
                key={index}
                className="relative bg-white rounded-[14px] border-[0.96px] border-solid border-[#004575] shadow-[0px_4.71px_7.86px_#00000026] translate-y-[-1rem] animate-fade-in "
                style={{ "--animation-delay": `${1200 + index * 200}ms` }}
              >
                <div>
                  <div className="flex justify-end relative group">
                    <button
                      onClick={() => setOpenJob(job)}
                      className="
      absolute top-3 right-3
      bg-[#0661d7]
      text-black
      p-2 
      h-[30px]
      rounded-[20px]
      hover:bg-[#1375f4]
      hover:text-white
      transition
    "
                    >
                      <p className="-mt-1">👁</p>
                    </button>

                    {/* Tooltip */}
                    <div
                      className="
      absolute
      top-3
      right-14
      flex
      items-center
      gap-1
      bg-[#111827]
      text-white
      text-xs
      font-medium
      px-3
      py-1.5
      rounded-md
      shadow-lg
      
      translate-x-2
      pointer-events-none
      group-hover:opacity-100
      group-hover:translate-x-0
      transition-all
      duration-200
      ease-out
      z-50
    "
                    >
                      View Job Description
                      {/* Arrow */}
                      <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-[#111827] rotate-45"></span>
                    </div>
                  </div>

                  <CardContent className="flex flex-col items-center justify-center gap-[18.85px] p-6">
                    <div className="flex flex-col items-start justify-center gap-[7.86px] w-full">
                      <p className="[font-family:'Lexend',Helvetica] font-normal text-[#07152e] text-[14.4px] tracking-[-0.07px] leading-[18.8px]">
                        <span className="font-semibold tracking-[-0.01px]">
                          Designation:{" "}
                        </span>
                        <span className="tracking-[-0.01px]">
                          {job.designation}
                        </span>
                      </p>

                      <p className="[font-family:'Lexend',Helvetica] font-normal text-[#07152e] text-[14.4px] tracking-[-0.07px] leading-[18.8px]">
                        <span className="font-semibold tracking-[-0.01px]">
                          Experience:{" "}
                        </span>
                        <span className="tracking-[-0.01px]">
                          {job.experience}
                        </span>
                      </p>

                      <p className="[font-family:'Lexend',Helvetica] font-normal text-[#07152e] text-[14.4px] tracking-[-0.07px] leading-[18.8px]">
                        <span className="font-semibold tracking-[-0.01px]">
                          Qualification:{" "}
                        </span>
                        <span className="tracking-[-0.01px]">
                          {job.qualification}
                        </span>
                      </p>

                      <p className="[font-family:'Lexend',Helvetica] font-normal text-[#07152e] text-[14.4px] tracking-[-0.07px] leading-[18.8px]">
                        <span className="font-semibold tracking-[-0.01px]">
                          Requirement:{" "}
                        </span>
                        <span className="tracking-[-0.01px]">
                          {job.requirement}
                        </span>
                      </p>
                    </div>

                    <Button
                      className="w-full h-auto bg-[#0055c6] hover:bg-[#0055c6]/90 text-white rounded-lg border-2 border-solid border-[#cde3ff] p-2.5 transition-colors"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          role: job.designation,
                        }));
                        applyFormRef.current?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                    >
                      <span className="[font-family:'Inter',Helvetica] font-medium text-2xl tracking-[0] leading-[normal]">
                        Apply
                      </span>
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationFormSection;
