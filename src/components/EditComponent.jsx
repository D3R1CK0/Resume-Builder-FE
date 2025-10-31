import React from "react";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { AiFillEdit } from "react-icons/ai";

import { Container, TextField } from "@mui/material";
import { editResume } from "../services/AllApi";
import Swal from "sweetalert2";
const EditComponent = ({ resumeData }) => {
  const [show, setShow] = useState(false);
  const [skillInput, SetSkillInput] = useState("");
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [editData, setEditData] = useState(resumeData);

  const onAddSkills = () => {
    setEditData({ ...editData, skills: [...editData.skills, skillInput] });
  };
  const handleEdit = async () => {
    let apiResponse = await editResume(editData.id, editData);
    if (apiResponse.status == 200) {
      Swal.fire({
        title: "success",
        text: "Successfully edited",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "error",
        text: "Something Went Wrong",
        icon: "error",
      });
    }
    setShow(false);
  };
  return (
    <>
      <Button onClick={handleShow}>
        <AiFillEdit className="fs-2 text-dark" />
      </Button>

      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-6">
              <TextField
                value={editData.Name}
                onChange={(e) =>
                  setEditData({ ...editData, Name: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardN"
                label="Full Name"
                variant="standard"
              />
              <TextField
                value={editData.JobTitle}
                onChange={(e) =>
                  setEditData({ ...editData, JobTitle: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardJ"
                label="Job Title"
                variant="standard"
              />
              <TextField
                value={editData.Location}
                onChange={(e) =>
                  setEditData({ ...editData, Location: e.target.value })
                }
                sx={{ width: "100%" }}
                id="standardL"
                label="Location"
                variant="standard"
              />
              <TextField
                value={editData.Email}
                onChange={(e) =>
                  setEditData({ ...editData, Email: e.target.value })
                }
                sx={{ width: "100%" }}
                id="mail"
                label="Email"
                variant="standard"
              />
              <TextField
                value={editData.PhoneNumber}
                onChange={(e) =>
                  setEditData({ ...editData, PhoneNumber: e.target.value })
                }
                sx={{ width: "100%" }}
                id="phnnum"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                value={editData.GitLink}
                onChange={(e) =>
                  setEditData({ ...editData, GitLink: e.target.value })
                }
                sx={{ width: "100%" }}
                id="github"
                label="GitHub Profile Link"
                variant="standard"
              />
              <TextField
                value={editData.LinkedinLink}
                onChange={(e) =>
                  setEditData({ ...editData, LinkedinLink: e.target.value })
                }
                sx={{ width: "100%" }}
                id="linkedin"
                label="Linkedin Profile Link"
                variant="standard"
              />
              <TextField
                value={editData.PortfolioLink}
                onChange={(e) =>
                  setEditData({ ...editData, PortfolioLink: e.target.value })
                }
                sx={{ width: "100%" }}
                id="portfolio"
                label="Portfolio Link"
                variant="standard"
              />
            </div>
            <div className="col-6">
              <TextField
                value={editData.courseName}
                onChange={(e) =>
                  setEditData({ ...editData, courseName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="courseName"
                label="Course Name"
                variant="standard"
              />
              <TextField
                value={editData.CollegeName}
                onChange={(e) =>
                  setEditData({ ...editData, CollegeName: e.target.value })
                }
                sx={{ width: "100%" }}
                id="clg"
                label="CollegeName"
                variant="standard"
              />
              <TextField
                value={editData.University}
                onChange={(e) =>
                  setEditData({ ...editData, University: e.target.value })
                }
                sx={{ width: "100%" }}
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                value={editData.yop}
                onChange={(e) =>
                  setEditData({ ...editData, yop: e.target.value })
                }
                sx={{ width: "100%" }}
                id="passout"
                label="Year of Passout"
                variant="standard"
              />
              <TextField
                value={editData.job}
                onChange={(e) =>
                  setEditData({ ...editData, job: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkJob"
                label="Job or Internship"
                variant="standard"
              />
              <TextField
                value={editData.compname}
                onChange={(e) =>
                  setEditData({ ...editData, compname: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkCom"
                label="Company Name"
                variant="standard"
              />
              <TextField
                value={editData.loc}
                onChange={(e) =>
                  setEditData({ ...editData, loc: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkLoc"
                label="Location"
                variant="standard"
              />
              <TextField
                value={editData.duration}
                onChange={(e) =>
                  setEditData({ ...editData, duration: e.target.value })
                }
                sx={{ width: "100%" }}
                id="wrkDuration"
                label="Duration"
                variant="standard"
              />
              <TextField
                value={editData.summary}
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                multiline
                rows={2}
                sx={{ width: "100%", marginBottom: "10px" }}
                id="prof"
                label="Write a short summary of yourself"
                variant="standard"
              />
              <div>
                {editData.skills.map((eachSkill, index) => {
                  <Button variant="outlined" key={index}>
                    {eachSkill}
                  </Button>;
                })}
                <div className="d-flex">
                  <TextField
                    onChange={(e) => SetSkillInput(e.target.value)}
                    sx={{ width: "50%" }}
                    id="prof"
                    label="Skills"
                    variant="standard"
                  />
                  <Button onClick={onAddSkills}>Add Skills</Button>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleEdit}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditComponent;
