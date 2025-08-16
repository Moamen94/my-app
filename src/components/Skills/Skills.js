import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

const Skills = () => {
  const skillsList = [
    'React',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Bootstrap',
    'Node.js',
    'Express',
    'MongoDB',
    'Git',
    'REST APIs'
  ];

  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Skills</h2>
        <Row className="justify-content-center">
          <Col md={10} className="text-center">
            {skillsList.map((skill, index) => (
              <Badge 
                key={index} 
                bg="primary" 
                className="m-2 p-2 fs-5"
              >
                {skill}
              </Badge>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;