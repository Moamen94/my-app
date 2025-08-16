import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

import projectImage from '../../assets/project1.jpg';
import lidelImage from '../../assets/lidel.png';
import constructionImage from '../../assets/construction.png';

const Projects = () => {
  return (
    <section id="projects" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">مشاريعي</h2>
        <Row>
        
          <Col md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={projectImage} alt="صورة المشروع الأول" />
              <Card.Body>
                <Card.Title>مشروع صفحة سيارات</Card.Title>
                <Card.Text>
                  مشروع عبارة عن واجهة مستخدم لصفحة سيارات، تم تطويرها باستخدام React.js و HTML5 و CSS3. تركز على تصميم جذاب وتجربة تصفح سلسة للزوار.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

         
          <Col md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={lidelImage} alt="صورة مشروع Lidel" />
              <Card.Body>
                <Card.Title>مشروع Lidel</Card.Title>
                <Card.Text>
                  مشروع Lidel: تطبيق متكامل للتجارة الإلكترونية مبني باستخدام React.js و Node.js، مع قاعدة بيانات MongoDB. يركز على تجربة المستخدم السهلة وواجهة الإدارة القوية.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

        
          <Col md={6} lg={4} className="mb-4">
            <Card>
              <Card.Img variant="top" src={constructionImage} alt="صورة مشروع تحت الإنشاء" />
              <Card.Body>
                <Card.Title>مشروع تحت الإنشاء</Card.Title>
                <Card.Text>
                 صفحة ويب تعريفية لشركة إنشاءات رائدة، تعرض خدماتها المتنوعة في مجال البناء والهندسة المعمارية، بالإضافة إلى مشاريعها السابقة وقيمها الأساسية.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Projects;