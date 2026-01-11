import React from "react";
import { Tag, Typography } from "antd";

const { Title } = Typography;

const skills = ["HTML", "CSS", "JavaScript", "React", "Git/GitHub", "Node.js","jira"];

const Skills = () => {
  return (
    <div style={{ padding: "80px 20px", background: "#f0f2f5", textAlign: "center" }}>
      <Title level={2}>Skills</Title>
      {skills.map((skill, index) => (
        <Tag key={index} color="blue" style={{ margin: 5, fontSize: 16 }}>
          {skill}
        </Tag>
      ))}
    </div>
  );
};

export default Skills;