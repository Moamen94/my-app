import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Experience = () => {
  return (
    <section id="experience" className="py-5">
      <Container>
        <h2 className="text-center mb-4">الخبرة</h2>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>مطور ويب</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">شركة [جواكر] | 2022 - حتى الآن</Card.Subtitle>
                <Card.Text>
                  مسؤول عن تطوير وصيانة تطبيقات الويب باستخدام React.js. عملت على تحسين أداء الموقع وتجربة المستخدم، وشاركت في فرق عمل Agile.
                </Card.Text>
              </Card.Body>
            </Card>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>متدرب في تطوير الويب</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">شركة [سوق.كوم] | 2021</Card.Subtitle>
                <Card.Text>
                  اكتسبت خبرة عملية في تطوير الواجهات الأمامية والخلفية، وشاركت في بناء مشروع تجريبي.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Experience;