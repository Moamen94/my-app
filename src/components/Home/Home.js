

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Home = () => {
  return (
    <section id="home">
      <Container>
        <Row className="justify-content-center text-center">
          <Col md={8}>
            <h1>مرحباً بك في عالمي</h1>
            <p>أنا مطور ويب شغوف بتقديم أفضل الحلول الرقمية.</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Home;