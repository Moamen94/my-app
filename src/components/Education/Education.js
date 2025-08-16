import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Education = () => {
  return (
    <section id="education" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">التعليم</h2>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>بكالوريوس في علوم الحاسوب</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">جامعة اليرموك  2018 - 2022</Card.Subtitle>
                <Card.Text>
                  تخرجت بتقدير ممتاز، وتخصصت في تطوير البرمجيات وقواعد البيانات. شاركت في العديد من المشاريع الأكاديمية التي عززت مهاراتي العملية.
                </Card.Text>
              </Card.Body>
            </Card>
            
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Education;