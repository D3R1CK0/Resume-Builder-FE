import { Box, Container, Stepper } from "@mui/material";
import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import Preview from "../components/Preview";
import StepperComponent from "../components/StepperComponent";

const Form = () => {
  const [resumeData, setResumeData] = useState({
    Name: "",
    JobTitle: "",
    Location: "",
    Email: "",
    PhoneNumber: "",
    GitLink: "",
    LinkedinLink: "",
    PortfolioLink: "",
    courseName: "",
    CollegeName: "",
    University: "",
    yop: "",
    job: "",
    compname: "",
    loc: "",
    duration: "",
    summary: "",
    skills: [],
  });
  console.log(resumeData.skills);
  return (
    <Box sx={{ overflowX: "hidden", width: "100%" }}>
      <Row style={{ marginTop: "60px" }}>
        <Col lg={6} sm={12}>
          <StepperComponent
            setResumeData={setResumeData}
            resumeData={resumeData}
          />
        </Col>
        <Col lg={6} sm={12}>
          <Preview resumeData={resumeData} />
        </Col>
      </Row>
    </Box>
  );
};

export default Form;
