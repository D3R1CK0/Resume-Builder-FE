import React from "react";
import Card from "react-bootstrap/Card";
import { LuMailOpen } from "react-icons/lu";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaWhatsapp, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "indigo", color: "white", padding: "40px 20px" }}>
      <Card
        className="text-center"
        style={{ backgroundColor: "inherit", border: "none", color: "white" }}
      >
        <Card.Body>
          <Card.Title>Contact Us</Card.Title>
          <Card.Text>
            <LuMailOpen style={{ marginRight: "8px" }} /> rbuilder@gmail.com
          </Card.Text>
          <Card.Text>
            <IoPhonePortraitOutline style={{ marginRight: "8px" }} /> 9898989898
          </Card.Text>
          <Card.Title style={{ marginTop: "20px" }}>Connect with Us</Card.Title>
          <Card.Text>
            <FaWhatsapp style={{ margin: "0 10px" }} />
            <FaInstagram style={{ margin: "0 10px" }} />
            <FaLinkedin style={{ margin: "0 10px" }} />
          </Card.Text>
        </Card.Body>
      </Card>
      
    </footer>
  );
};

export default Footer;
