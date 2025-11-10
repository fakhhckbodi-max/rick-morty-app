import React, { useState, useEffect } from 'react';
import { Grid, Card, Image, Loader, Message } from 'semantic-ui-react';

const CharacterList = ({ onCharacterSelect }) => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect para obtener los personajes de la API
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://rickandmortyapi.com/api/character');
        
        if (!response.ok) {
          throw new Error('Error al obtener los personajes');
        }
        
        const data = await response.json();
        setCharacters(data.results);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  // Función para obtener el color según el status
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'alive':
        return 'green';
      case 'dead':
        return 'red';
      default:
        return 'grey';
    }
  };

  if (loading) {
    return <Loader active inline="centered">Cargando personajes...</Loader>;
  }

  if (error) {
    return (
      <Message negative>
        <Message.Header>Error</Message.Header>
        <p>{error}</p>
      </Message>
    );
  }

  return (
    <Grid stackable>
      <Grid.Row>
        {characters.map((character) => (
          <Grid.Column key={character.id} width={4}>
            <Card 
              onClick={() => onCharacterSelect(character)}
              style={{ cursor: 'pointer', height: '100%' }}
            >
              <Image src={character.image} wrapped ui={false} />
              <Card.Content>
                <Card.Header>{character.name}</Card.Header>
                <Card.Meta>
                  <span style={{ color: getStatusColor(character.status) }}>
                    {character.status} - {character.species}
                  </span>
                </Card.Meta>
                <Card.Description>
                  {character.origin.name}
                </Card.Description>
              </Card.Content>
            </Card>
          </Grid.Column>
        ))}
      </Grid.Row>
    </Grid>
  );
};

export default CharacterList;