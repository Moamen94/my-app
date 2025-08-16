import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-5">
      <Container>
        <h2 className="text-center mb-4">آراء العملاء</h2>
        <Row className="justify-content-center">
          <Col md={6} lg={4} className="mb-4">
            <Card className="p-4 text-center">
              <p className="fst-italic">
                "كان العمل مع [اسمك] تجربة رائعة! يتميز بالاحترافية العالية والقدرة على فهم متطلبات المشروع بدقة."
              </p>
              <footer className="blockquote-footer mt-3">
                [اسم العميل]
              </footer>
            </Card>
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <Card className="p-4 text-center">
              <p className="fst-italic">
                "لقد تجاوز [اسمك] كل التوقعات في هذا المشروع. النتيجة النهائية كانت ممتازة."
              </p>
              <footer className="blockquote-footer mt-3">
                [اسم العميل]
              </footer>
            </Card>
          </Col>
      
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;