import React from "react";
import { Card, Row, Col, Typography, Button } from "antd";

const { Title, Paragraph } = Typography;

const projects = [
  {
    title: "Landing Page",
    description: "Responsive modern landing page using HTML/CSS",
    github: "#",
    live: "#",
  },
  {
    title: "Todo App",
    description: "React todo app with localStorage",
    github: "#",
    live: "#",
  },
  {
    title: "Weather App",
    description: "Fetch API data and display weather cards",
    github: "#",
    live: "#",
  },
];

const Projects = () => {
  return (
    <div id="projects" style={{ padding: "80px 20px", background: "#fff" }}>
      <Title level={2} style={{ textAlign: "center", marginBottom: 40 }}>
        Projects
      </Title>
      <Row gutter={[24, 24]} justify="center">
        {projects.map((project, index) => (
          <Col xs={24} sm={12} md={8} key={index}>
            <Card
              title={project.title}
              bordered={false}
              hoverable
              style={{ borderRadius: 10 }}
            >
              <Paragraph>{project.description}</Paragraph>
              <Button
                type="link"
                href={project.github}
                target="_blank"
                style={{ padding: 0 }}
              >
                GitHub
              </Button>
              {" | "}
              <Button
                type="link"
                href={project.live}
                target="_blank"
                style={{ padding: 0 }}
              >
                Live Demo
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Projects;