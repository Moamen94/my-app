import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Services = () => {
  return (
    <section id="services" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">services</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>تصميم الويب</Card.Title>
                <Card.Text>
                 بناء واجهات مستخدم متكاملة، ترتكز على تجربة المستخدم السلسة والتفاعل البديهي، مع ضمان التجاوب الكامل على جميع الشاشات
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>تطوير تطبيقات الموبايل</Card.Title>
                <Card.Text>
                 تصميم وتطوير تطبيقات موبايل مبتكرة لأجهزة Android و iOS، مع التركيز على الواجهات سهلة الاستخدام والأداء المتميز
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title> تصميم تجربة المستخدم (UX/UI)</Card.Title>
                <Card.Text>
                 تصميم واجهات وتجارب مستخدم (UX/UI) بديهية وجذابة، مما يضمن رضا المستخدم وزيادة التفاعل.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Services;