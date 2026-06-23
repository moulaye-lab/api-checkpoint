// src/UserList.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';

function UserList() {
  // Déclaration de l'état pour enregistrer la liste des utilisateurs
  const [listOfUser, setListOfUser] = useState([]);
  // États supplémentaires pour le chargement et la gestion des erreurs
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Hook useEffect pour consommer l'API au montage du composant
  useEffect(() => {
    axios.get('https://typicode.com')
      .then((response) => {
        setListOfUser(response.data); // Enregistrement des données dans le state
        setLoading(false);
      })
      .catch((err) => {
        setError("Impossible de récupérer les données des utilisateurs.");
        setLoading(false);
      });
  }, []); // Tableau de dépendances vide = s'exécute une seule fois au montage

  // Affichage d'un spinner pendant le chargement des données
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center my-5 py-5">
        <Spinner animation="border" variant="primary" role="status" className="me-2" />
        <span className="fs-5 text-muted">Chargement des profils...</span>
      </div>
    );
  }

  // Affichage d'un message en cas d'échec de la requête API
  if (error) {
    return <Alert variant="danger" className="my-5 text-center">{error}</Alert>;
  }

  return (
    <Container className="my-5">
      <h1 className="text-center mb-5 fw-bold text-dark">👥 Annuaire des Utilisateurs</h1>
      
      {/* Parcours et rendu de la liste listOfUser avec .map */}
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {listOfUser.map((user) => (
          <Col key={user.id}>
            <Card className="h-100 shadow-sm border-0 rounded-3 text-center overflow-hidden bg-white">
              {/* Avatar généré dynamiquement à partir du nom d'utilisateur */}
              <div className="bg-primary bg-gradient py-4 text-white">
                <div 
                  className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center mx-auto shadow-sm"
                  style={{ width: '70px', height: '70px', fontSize: '1.8rem', fontWeight: 'bold' }}
                >
                  {user.name.charAt(0)}
                </div>
              </div>
              
              <Card.Body className="pt-4">
                <Card.Title className="fw-bold mb-1 fs-5 text-dark">{user.name}</Card.Title>
                <Card.Text className="text-muted small mb-3">@{user.username}</Card.Text>
                
                <div className="text-start border-top pt-3 mt-2" style={{ fontSize: '0.9rem' }}>
                  <p className="mb-2 text-secondary">
                    📧 <strong>Email :</strong> <br />
                    <span className="text-dark">{user.email}</span>
                  </p>
                  <p className="mb-2 text-secondary">
                    📞 <strong>Téléphone :</strong> <br />
                    <span className="text-dark">{user.phone.split(' ')[0]}</span>
                  </p>
                  <p className="mb-0 text-secondary">
                    🏢 <strong>Entreprise :</strong> <br />
                    <span className="text-dark text-truncate d-block">{user.company.name}</span>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default UserList;
