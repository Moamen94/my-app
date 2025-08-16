

import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

import myPhoto from '../../assets/my-photo.jpg'; 

const About = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <h2 className="text-center mb-4">نبذة عني</h2>
        <Row className="align-items-center">
          <Col md={6} className="text-center mb-4 mb-md-0">
            <Image 
              src={myPhoto} 
              roundedCircle 
              fluid 
              alt="صورة شخصية" 
            />
          </Col>
          <Col md={6}>
            <p>
              أهلاً بك، أنا مؤمن. مهندس برمجيات ومطور مواقع ويب، أجمع بين الفكر الهندسي المنهجي والشغف الإبداعي لبناء حلول رقمية فعالة وجذابة.

منذ بداية مسيرتي، أكرس جهدي لتصميم وتطوير تطبيقات ويب عصرية باستخدام أحدث التقنيات مثل React.js. أؤمن بأن الكود النظيف والممارسات الاحترافية هي أساس بناء منتجات برمجية قوية ومستدامة.

تتمثل رؤيتي في تحويل الأفكار إلى واقع ملموس عبر واجهات مستخدم سلسة وتجارب فريدة. سواء كان الأمر يتعلق ببناء موقع شخصي، أو تطوير تطبيق تجاري، فإن هدفي هو تقديم حلول تتجاوز التوقعات وتترك أثرًا إيجابيًا.

أتطلع دائمًا للتواصل مع محترفين جدد وتبادل الخبرات، وإيجاد فرص للتعاون في مشاريع طموحة.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;