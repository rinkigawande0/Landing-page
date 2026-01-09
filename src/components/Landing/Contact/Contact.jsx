// import React from "react";
// import { Badge } from "../../ui/ContactUI/badge";
// import { Button } from "../../ui/ContactUI/button";
// import { Input } from "../../ui/ContactUI/input";
// import { Label } from "../../ui/ContactUI/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "../../ui/ContactUI/select";
// import { Textarea } from "../../ui/ContactUI/textarea";

// const ContactFormSection = () => {
//   const [formData, setFormData] = React.useState({
//   fullName: "",
//   email: "",
//   inquiryType: "",
//   message: "",
// });

// const [loading, setLoading] = React.useState(false);
// const [status, setStatus] = React.useState("");

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setStatus("");

//   try {
//     const res = await fetch("http://localhost:8000/api/contact", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData),
//     });

//     const data = await res.json();

//     if (res.ok) {
//       setStatus("Inquiry sent successfully!");
//       setFormData({
//         fullName: "",
//         email: "",
//         inquiryType: "",
//         message: "",
//       });
//     } else {
//       setStatus(data.message);
//     }
//   } catch (error) {
//     setStatus("Something went wrong");
//   } finally {
//     setLoading(false);
//   }
// };


//   return (
//     <section className="relative flex-1 bg-[linear-gradient(180deg,rgba(0,36,85,1)_0%,rgba(2,92,211,1)_100%)] py-20">
//       <div className="container mx-auto px-4">
//         <div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-7xl mx-auto">
          
//           {/* Form Section */}
//           <div className="w-full lg:w-[596px] bg-white rounded-[20px] p-9 translate-y-[-1rem] animate-fade-in  [--animation-delay:200ms]">
//             <Badge className="bg-[#01377e2e] text-[#01377e] border-[#01377e] hover:bg-[#01377e2e] px-[25px] py-2 rounded-[15px] text-base font-normal h-auto">
//               Contact Us
//             </Badge>

//             <h2 className="mt-5 font-bold text-[#01377e] text-4xl -ml-3">
//               Connect With IQPaths
//             </h2>

//             <p className="mt-4 font-normal text-[#01377e] text-base text-justify">
//               For inquiries related to our software solutions, learning
//               platforms, career tools, or partnerships, please contact IQPaths
//               using the details below. Our team will respond at the earliest
//               convenience.
//             </p>

//             <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
//               <div className="flex flex-col gap-1">
//                 <Label htmlFor="fullName" className="ml-2 text-[#01377e]">
//                   Full Name
//                 </Label>
//                 {/* <Input
//                   id="fullName"
//                   placeholder="Enter your name"
//                   className="h-[39px] bg-white rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"
//                 /> */}
//                 <Input
//   value={formData.fullName}
//   onChange={(e) =>
//     setFormData({ ...formData, fullName: e.target.value })
//   }
//    id="fullName"
//                   placeholder="Enter your name"
//                   className="h-[39px] bg-white rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"
// />

//               </div>

//               <div className="flex flex-col sm:flex-row gap-6">
//                 <div className="flex flex-col gap-1 flex-1">
//                   <Label htmlFor="email" className="ml-1 text-[#01377e]">
//                     Email Address
//                   </Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     placeholder="Enter your email"
//                     className="h-[39px] bg-white rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"
//                   />
//                 </div>

//                 <div className="flex flex-col gap-1 sm:w-[209px]">
//                   <Label htmlFor="inquiryType" className="ml-1 text-[#01377e]">
//                     Inquiry Type
//                   </Label>
//                   <Select>
//                     <SelectTrigger
//                       id="inquiryType"
//                       className="h-[39px] bg-white rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"
//                     >
//                       <SelectValue placeholder="Select from below" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="general">General Inquiry</SelectItem>
//                       <SelectItem value="software">Software Solutions</SelectItem>
//                       <SelectItem value="learning">Learning Platforms</SelectItem>
//                       <SelectItem value="career">Career Tools</SelectItem>
//                       <SelectItem value="partnership">Partnerships</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-1">
//                 <Label htmlFor="message" className="ml-1 text-[#01377e]">
//                   Message (optional)
//                 </Label>
//                 <Textarea
//                   id="message"
//                   placeholder="Type your message here"
//                   className="min-h-[132px] bg-white rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] resize-none"
//                 />
//               </div>

//               <Button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-[#80b7ff4c] text-[#01377e] border-2 border-[#01377e] hover:bg-[#80b7ff66] rounded-lg p-2.5 font-medium text-2xl h-auto"
//               >
//                 {loading ? "Sending..." : "Send Inquiry"}
//               </Button>

//               {status && (
//   <p className="text-center text-green-600 mt-4">{status}</p>
// )}
//             </form>
//           </div>

//           {/* Image Section */}
//           <div className="w-full lg:w-[556px] translate-y-[-1rem] animate-fade-in  [--animation-delay:400ms]">
//             <img
//               className="w-full h-auto object-cover rounded-[0px_20px_20px_0px]"
//               alt="Frame"
//               src="https://c.animaapp.com/mjfw7i44R6kjQ7/img/frame-39253.svg"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactFormSection;

import React from "react";
import { Badge } from "../../ui/ContactUI/badge";
import { Button } from "../../ui/ContactUI/button";
import { Input } from "../../ui/ContactUI/input";
import { Label } from "../../ui/ContactUI/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/ContactUI/select";
import { Textarea } from "../../ui/ContactUI/textarea";
import { sendInquiry } from "../../../axios/LandingPage";
import { toast } from "react-toastify";

const ContactFormSection = () => {
  const [formData, setFormData] = React.useState({
    fullName: "",
    email: "",
    inquiryType: "",
    message: "",
  });

  const [loading, setLoading] = React.useState(false);
  const [status, setStatus] = React.useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setStatus("");

  try {
    const data = await sendInquiry(formData);
    toast.success("Inquiry sent successfully!");
    setFormData({
      fullName: "",
      email: "",
      inquiryType: "",
      message: "",
    });
  } catch (error) {
    toast.error(error.message || "Something went wrong");
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="relative flex-1 bg-[linear-gradient(180deg,rgba(0,36,85,1)_0%,rgba(2,92,211,1)_100%)] py-20">
      <div className="container mx-auto px-4">

        {/* WRAPPER */}
         <div className="relative max-w-7xl mx-auto -translate-y-4
 md:mt-20  flex flex-col lg:flex-row items-stretch">


          {/* FORM SECTION */}
          <div className="
  relative w-full lg:w-1/2
  bg-white rounded-[20px_20px_0px_0px] lg:rounded-[20px_0px_0px_20px]
  p-9 z-10
  animate-fade-in  [--animation-delay:200ms]
">



             <div className="flex justify-start -ml-10 mb-6">
  <div className="flex items-start ml-10 gap-4">
    {/* ICON */}
    <span
      className="
        w-10 h-10 flex items-center justify-center
        rounded-full bg-[#01377e]/10 text-[#01377e]
        text-lg 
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
        bg-transparent border-0 text-[#01377e]
        text-xl md:text-2xl
        font-semibold tracking-wide
        relative p-0
        animate-fade-in 
        [--animation-delay:120ms]

        after:content-['']
        after:absolute after:left-1/2 after:-bottom-2
        after:-translate-x-1/2
        after:w-12 after:h-0.5
        after:bg-[#01377e]
      "
    >
      contact us
    </Badge>
  </div>
</div>

            <h2 className="mt-5 font-bold text-[#01377e] text-2xl lg:text-4xl w-125 -ml-3 lg:-ml-3">
              Connect With IQ Paths
            </h2>

            <p className="mt-4 font-normal text-[#01377e] text-base text-justify">
              For inquiries related to our software solutions, learning
              platforms, career tools, or partnerships, please contact IQPaths.
            </p>

            <form className="mt-10 space-y-6" onSubmit={handleSubmit}>

              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <Label htmlFor="fullName" className="ml-2 text-[#01377e]">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  placeholder="Enter your name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
               className="h-9.75 bg-white text-[#01377e] placeholder:text-[#01377e]/60 rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"

                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-6">

                {/* Email */}
                <div className="flex flex-col gap-1 flex-1">
                  <Label htmlFor="email" className="ml-1 text-[#01377e]">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                      className="h-9.75 bg-white text-[#01377e] placeholder:text-[#01377e]/60 rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"
                    required
                  />
                </div>

                {/* Inquiry Type */}
                <div className="flex flex-col gap-2 ml-4 sm:w-52.25">
                  <Label htmlFor="inquiryType" className="ml-1 text-[#01377e]">
                     Type
                  </Label>
                  <Select
                    value={formData.inquiryType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, inquiryType: value })
                    }
                    className=""
                  >
                    <SelectTrigger
                      id="inquiryType"
                    className="h-9.75 bg-white text-[#01377e] rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040]"


                    >
                      <SelectValue placeholder="Select from below" />
                    </SelectTrigger>
                    <SelectContent className="bg-white text-[#01377e] border border-[#0025573b] rounded-lg shadow-lg">
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="software">Software Solutions</SelectItem>
                      <SelectItem value="learning">Learning Platforms</SelectItem>
                      <SelectItem value="career">Career Tools</SelectItem>
                      <SelectItem value="partnership">Partnerships</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <Label htmlFor="message" className="ml-1 text-[#01377e]">
                  Message (optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Type your message here"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                 className="min-h-33 bg-white text-[#01377e] placeholder:text-[#01377e]/60 rounded-lg border-[#0025573b] shadow-[inset_1px_2px_2px_#00000040] resize-none"

                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#80b7ff4c] text-[#01377e] border-2 border-[#01377e] hover:bg-[#80b7ff66] rounded-lg p-2.5 font-medium text-2xl h-auto"
              >
                {loading ? "Sending..." : "Send Inquiry"}
              </Button>

              {status && (
                <p className="text-center text-green-600 mt-4">
                  {status}
                </p>
              )}
            </form>
          </div>

          {/* IMAGE SECTION */}
          <div className="
  w-full lg:w-1/2
  h-65 sm:h-85 lg:h-auto
  overflow-hidden
  animate-fade-in  [--animation-delay:400ms]
">
  <img
    className="w-full h-full object-cover
      rounded-[0px_0px_20px_20px] lg:rounded-[0px_20px_20px_0px]"
    alt="Contact Illustration"
    src="/src/assets/LandingPage/efb9e454817d4458dd4c87e902679c68656a6b85.gif"
  />
</div>

          {/* <div className="hidden lg:block absolute top-0 right-11 w-[596px] h-full animate-fade-in  [--animation-delay:400ms]">
        <img
          src="/src/assets/LandingPage/CNT.webp"
          alt="Contact Illustration"
          className="w-full h-full object-cover rounded-[0px_20px_20px_0px]"
        />
      </div> */}


        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
