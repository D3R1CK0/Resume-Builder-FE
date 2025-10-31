import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Container, TextField } from "@mui/material";
import { addResume } from "../services/AllApi";
import Swal from "sweetalert2";

const StepperComponent = ({ setResumeData, resumeData }) => {
  const [skillInput, setSkillInput] = useState("");
  const [skillArray, setSkillArray] = useState([]);
  console.log(skillArray);
  const [skills, setSkills] = useState([
    "React",
    "Node",
    "Express",
    "Angular",
    "MongoDB",
  ]);
  //array to store all the steps in the stepper,this is used to show the steps in the top of the component
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education details",
    "Work Experience",
    "Skills & Certifications",
    "Review & Submit",
  ];
  //state to handle the current state
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const createResume = async () => {
    try {
      if (
        resumeData.Name == "" ||
        resumeData.JobTitle == "" ||
        resumeData.Location == "" ||
        resumeData.Email == "" ||
        resumeData.PhoneNumber == "" ||
        resumeData.GitLink == "" ||
        resumeData.LinkedinLink == "" ||
        resumeData.PortfolioLink == "" ||
        resumeData.courseName == "" ||
        resumeData.CollegeName == "" ||
        resumeData.University == "" ||
        resumeData.yop == "" ||
        resumeData.job == "" ||
        resumeData.skills == []
      ) {
        Swal.fire({
          title: "Error!",
          text: "Please Fill The Form!",
          icon: "error",
        });
      } else {
        let apiResponse = await addResume(resumeData);
        if (apiResponse.status == 200) {
          Swal.fire({
            position: "middle",
            icon: "success",
            title: "Saved",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Error Occurred!",
        footer: '<a href="#">Why do I have this issue?</a>',
      });
      console.log(error);
    }
  };
  const pushSkills = (skill) => {
    if (resumeData.skills.includes(skill)) {
      Swal.fire({
        title: "Skill Already Added!",
        icon: "success",
        draggable: true,
      });
    } else {
      // setSkillArray([...skillArray,skills])
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
    }
  };
  const renderForm = (currentStep) => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <Typography variant="h4">Personal Details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, Name: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardN"
                label="Full Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, JobTitle: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardJ"
                label="Job Title"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, Location: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardL"
                label="Location"
                variant="standard"
              />
            </Box>
          </div>
        );

      case 1:
        return (
          <div>
            <Typography variant="h4">Contact Details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, Email: e.target.value })
                }
                sx={{ width: "100%" }}
                id="mail"
                label="Email"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, PhoneNumber: e.target.value })
                }
                sx={{ width: "100%" }}
                id="phnnum"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, GitLink: e.target.value })
                }
                sx={{ width: "100%" }}
                id="github"
                label="GitHub Profile Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, LinkedinLink: e.target.value })
                }
                sx={{ width: "100%" }}
                id="linkedin"
                label="Linkedin Profile Link"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    PortfolioLink: e.target.value,
                  })
                }
                sx={{ width: "100%" }}
                id="portfolio"
                label="Portfolio Link"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 2:
        return (
          <div>
            <Typography variant="h4">Education details</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, courseName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, CollegeName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="clg"
                label="CollegeName"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, University: e.target.value })
                }
                sx={{ width: "100%" }}
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, yop: e.target.value })
                }
                sx={{ width: "100%" }}
                id="passout"
                label="Year of Passout"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 3:
        return (
          <div>
            <Typography variant="h4">Work Experience</Typography>
            <Box>
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, job: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkJob"
                label="Job or Internship"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, compname: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkCom"
                label="Company Name"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, loc: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkLoc"
                label="Location"
                variant="standard"
              />
              <TextField
                onChange={(e) =>
                  setResumeData({ ...resumeData, duration: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkDuration"
                label="Duration"
                variant="standard"
              />
            </Box>
          </div>
        );
      case 4:
        return (
          <div>
            <Typography variant="h4">Skills</Typography>
            <Box>
              <TextField
                onChange={(e) => setSkillInput(e.target.value)}
                sx={{ width: "100%", marginBottom: "10px" }}
                id="skill"
                label="Add Skills"
                variant="standard"
              />
              <Button
                onClick={() => pushSkills(skillInput)}
                variant="contained"
              >
                Add
              </Button>
              <Typography variant="h6">Suggestions:</Typography>
              <Box>
                {skills.map((eachSkill, index) => (
                  <Button
                    onClick={() => pushSkills(eachSkill)}
                    sx={{ marginRight: "15px" }}
                    variant="outlined"
                    key={index}
                  >
                    {eachSkill}
                  </Button>
                ))}
              </Box>
            </Box>
          </div>
        );
      case 5:
        return (
          <div>
            <Typography variant="h4">Professional Summary</Typography>

            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              multiline
              rows={1}
              defaultValue="I am a passionate full stack developer with hands on experience on react and node ....."
              sx={{ width: "100%", marginBottom: "10px" }}
              id="prof"
              label="Write a short summary of yourself"
              variant="standard"
            />
          </div>
        );
      default:
        break;
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            //this are the initial configuration   of stepper
            const stepProps = {};
            const labelProps = {};

            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Box sx={{ flex: "1 1 auto" }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            {/* <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography> */}
            {renderForm(activeStep)}
            <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: "1 1 auto" }} />

              {activeStep === steps.length - 1 ? (
                <Button onClick={createResume}>Finish</Button>
              ) : (
                <Button onClick={handleNext}>Next</Button>
              )}
            </Box>
          </React.Fragment>
        )}
      </Box>
    </Container>
  );
};

export default StepperComponent;
