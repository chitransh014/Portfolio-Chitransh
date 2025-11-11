import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Projects/leaf.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Simon Game"
              description="Developed an interactive memory game replicating the classic SIMON GAME using dynamic color sequences. Handled user input, game logic and visual feedback through DOM manipulation and event handling."
              ghLink="https://github.com/chitransh014/SimonGame"
              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Wanderlust"
              description="Wanderlust is an online marketplace that connects people looking to rent their homes with travelers seeking accommodations. It offers a wide range of lodging options, from unique homes to boutique hotels. Used MongoDB as a database for efficient data-storage and management."
              ghLink="https://github.com/chitransh014/WanderLust"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Todo App"
              description="Developed a full-stack mobile productivity app that helps users plan tasks, manage goals, and stay focused using an integrated Pomodoro timer and learning tracker. Designed with a focus on simplicity, performance, and real-world usability."
              ghLink="https://github.com/chitransh014/Todo"
              
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
