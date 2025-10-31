import React from "react";
import Box from "@mui/material/Box";
import Button from "react-bootstrap/Button";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import grid1 from "../assets/grid1.png";
import grid2 from "../assets/grid2.png";
import grid3 from "../assets/grid3.png";
import grid4 from "../assets/grid4.png";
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
const Home = () => {
  return (
    <>
      <div
        style={{
          backgroundImage:
            "url('https://www.cpasitesolutions.com/cpa-websites/wp-content/uploads/2024/06/local-seo-for-bookeepers-1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          width: "100%",
          height: "450px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          component="section"
          sx={{
            p: 5,
            borderRadius: 3,
            backgroundColor: "rgba(253, 245, 245, 0.9)",
            boxShadow: 3,
            width: { xs: "80%", sm: "60%", md: "30%" },
            textAlign: "center",
          }}
        >
          <h3>Designed to get hired.</h3>
          <p style={{ fontSize: "20px", marginBottom: "20px" }}>
            Your skills, your story, your next job — all in one.
          </p>
          <Link to="/ResumeGenerator">
            {" "}
            <Button style={{ backgroundColor: "indigo" }}>
              MAKE YOUR RESUME
            </Button>
          </Link>
        </Box>
      </div>{" "}
      <br />
      <br />
      <section id="tools">
        <h3 style={{ textAlign: "center" }}>Tools</h3>
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Item>
                {" "}
                <Box sx={{ width: "100%", textAlign: "start", color: "black" }}>
                  <Stack spacing={2}>
                    <h3>Resume</h3>
                    <p>
                      Create unlimited new resumes and easily edit them
                      afterwards.
                    </p>
                    <h3>Cover Letters</h3>
                    <p>Easily write professional cover letters.</p>
                    <h3>Jobs</h3>
                    <p>Automatically receive new and relevant job postings.</p>
                    <h3>Applications</h3>
                    <p>
                      Effortlessly manage and track your job applications in an
                      organized manner.
                    </p>
                  </Stack>
                </Box>
              </Item>
            </Grid>
            <Grid size={6}>
              <Item>
                <img
                  src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
                  style={{
                    width: "90%",
                    maxWidth: "400px",
                    height: "326.45px",
                    borderRadius: "12px",
                    objectFit: "contain",
                  }}
                />
              </Item>
            </Grid>
          </Grid>
        </Box>
      </section>
      <section id="secondBg">
        <div
          style={{
            backgroundImage:
              "url('https://www.icu.ac.jp/en/assets/img/academics/ph_gs_ma_01.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            width: "100%",
            height: "450px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        ></div>
      </section>
      <section id="testimony">
        <h3 style={{ textAlign: "center" }}>Testimony</h3>
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={2}>
            <Grid size={6}>
              <Item>
                {" "}
                <Box
                  sx={{
                    width: "100%",
                    textAlign: "start",
                    color: "black",
                    height: "472px",
                  }}
                >
                  <Stack spacing={2}>
                    <h3>Trusted by professionals worldwide.</h3>
                    <p style={{ fontSize: "20px" }}>
                      At LiveCareer, we don't just help you create résumés — we
                      help you land the job. Whether you're a seasoned
                      professional or just starting out, our tools are designed
                      to get results. In fact, users who used LiveCareer
                      reported getting hired an average of 48 days faster. Join
                      thousands of job-seekers who’ve fast-tracked their careers
                      with a résumé that truly stands out.
                    </p>
                  </Stack>
                </Box>
              </Item>
            </Grid>
            <Grid item xs={12}>
              {[1, 2, 3, 4].map((row) => (
                <Grid container spacing={2} key={row} sx={{ marginBottom: 2 }}>
                  <Grid item xs={3}>
                    <img
                      src={grid1}
                      alt="grid1"
                      style={{ width: "100%", borderRadius: 8 }}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <img
                      src={grid2}
                      alt="grid2"
                      style={{ width: "100%", borderRadius: 8 }}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <img
                      src={grid3}
                      alt="grid3"
                      style={{ width: "100%", borderRadius: 8 }}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <img
                      src={grid4}
                      alt="grid4"
                      style={{ width: "100%", borderRadius: 8 }}
                    />
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Box>
      </section>
    </>
  );
};

export default Home;
