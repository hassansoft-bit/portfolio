import React from "react";
import { Typography } from "antd";

const { Title, Paragraph } = Typography;

const About = () => {
  return (
    <div style={{ padding: "80px 20px", background: "#fff", textAlign: "center" }}>
      <Title level={2}>About Me</Title>
      <Paragraph style={{ maxWidth: 600, margin: "auto", fontSize: 18 }}>
        I’m a junior frontend developer passionate about building responsive and modern web interfaces. I enjoy learning React and improving my skills every day.
      </Paragraph>
    </div>
  );
};

export default About;