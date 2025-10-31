import React from "react";
import { styled } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { FaFileAlt } from "react-icons/fa";
import { FaFileArrowDown } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}));
const ResumeGenerator = () => {
  return (
    <div style={{ marginTop: "5%" }}>
      <h3 style={{ textAlign: "center" }}>
        Create a job-winning Resume in minutes
      </h3>
      <Box sx={{ width: "100%", color: "black" }}>
        <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
          <Grid size={6}>
            <Item>
              <FaFileAlt
                style={{ fontSize: "40px" }}
                className="text-primary"
              />
              <h2>Add your information</h2>
              <p>Add pre-written examples to each section</p>
              <h3>Step 1</h3>
            </Item>
          </Grid>
          <Grid size={6}>
            <Item>
              <FaFileArrowDown
                style={{ fontSize: "40px" }}
                className="text-danger"
              />
              <h2>Download your Resume</h2>
              <p>Download and start applying</p>
              <h3>Step 2</h3>
            </Item>
          </Grid>
        </Grid>
      </Box>
      <div className="d-flex justify-content-center">
        <Link to="/Form">
          {" "}
          <button
            style={{
              backgroundColor: "indigo",
              borderRadius: "5px",
              color: "white",
              marginTop: "60px",
            }}
          >
            LET'S START
          </button>
        </Link>
      </div>
      <div style={{ marginTop: "60px" }}></div>
    </div>
  );
};

export default ResumeGenerator;
