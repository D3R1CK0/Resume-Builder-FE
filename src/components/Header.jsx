import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { MdMenu } from "react-icons/md";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'indigo'}}>
        <Toolbar>
          <MdMenu />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, ml: 4 }}>
            Resume Builder
          </Typography>

          <Tooltip
            title="A Resume Builder App is an essential tool for job seekers looking to create polished and effective resumes. By combining ease of use with professional design options, these apps empower users to present their qualifications confidently and increase their chances of landing job interviews."
            placement="bottom-start"
          >
            <Button color="inherit">About Us</Button>
          </Tooltip>
          <Link style={{color:'white'}} to='/history'><Button color="inherit" variant="outlined">History</Button></Link>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Header;
