import React from "react";
import { Typography, Button } from "antd";

const { Title, Paragraph } = Typography;

const Contact = () => {
  return (
    <div style={{ padding: "80px 20px", background: "#f0f2f5", textAlign: "center" }}>
      <Title level={2}>Contact</Title>
      <Paragraph>Email: hassan_aga_dir@hotmail.com</Paragraph>
      <Button type="primary" href="https://github.com/hassansoft-bit" target="_blank" style={{ margin: 5 }}>
        GitHub
      </Button>
      <Button type="primary" href="https://www.linkedin.com/in/hassan-laamiri" target="_blank" style={{ margin: 5 }}>
        LinkedIn
      </Button>
    </div>
  );
};

export default Contact;