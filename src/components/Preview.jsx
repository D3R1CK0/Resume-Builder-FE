import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React from "react";
import { Row } from "react-bootstrap";
import { FaDownload } from "react-icons/fa6";

const Preview = ({ resumeData }) => {
  const onDownloadClick = async () => {
    let paperElement = document.getElementById("result");
    let paperCanvas = await html2canvas(paperElement, { scale: 2 });
    let paperImageData = paperCanvas.toDataURL("image/png");
    console.log(paperImageData);
    let pdf = new jsPDF("p", "mm", "a4");
    let pdfWidth = pdf.internal.pageSize.getWidth();
    let pdfHeight = (paperCanvas.height * pdfWidth) / paperCanvas.width;
    pdf.addImage(paperImageData, "png", 0, 0, pdfWidth, pdfHeight);
    pdf.save("resume.pdf");
  };
  return (
    <Container>
      <Button variant="contained" onClick={onDownloadClick}>
        <FaDownload />
      </Button>
      <Paper id="result" sx={{ height: "600px" }} elevation={10}>
        <Typography variant="h4" align="center">
          {resumeData.Name}
        </Typography>
        <Typography color="blue" align="center">
          {resumeData.JobTitle}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography align="center">{resumeData.Location}</Typography> |
          <Typography align="center">{resumeData.Email} </Typography> |
          <Typography align="center">{resumeData.PhoneNumber}</Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <a href="">{resumeData.GitLink}</a>|
          <a href="">{resumeData.LinkedinLink}</a>|
          <a href="">{resumeData.PortfolioLink}</a>
        </Box>
        <Divider sx={{ marginTop: "30px" }}>Summary</Divider>
        <Typography align="center">{resumeData.summary}</Typography>
        <Divider sx={{ marginTop: "30px" }}>Education</Divider>
        <Typography align="center"></Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography align="center">{resumeData.courseName} </Typography> |
          <Typography align="center">{resumeData.CollegeName}</Typography> |
          <Typography align="center">{resumeData.University}</Typography> |
          <Typography align="center">{resumeData.yop}</Typography>
        </Box>
        <Divider sx={{ marginTop: "30px" }}>Professional Experience</Divider>
        <Typography align="center"></Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Typography align="center">{resumeData.job}</Typography> |
          <Typography align="center">{resumeData.compname}</Typography> |
          <Typography align="center">{resumeData.loc}</Typography> |
          <Typography align="center">{resumeData.duration}</Typography>
        </Box>
        <Divider sx={{ marginTop: "30px" }}>Skills</Divider>
        <Stack direction={"row"} spacing={2}>
          {resumeData.skills.map((eachskill, index) => (
            <Button key={index} variant="outlined">
              {eachskill}
            </Button>
          ))}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Preview;
