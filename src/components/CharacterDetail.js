import React from 'react';
import { Segment, Image, List, Button, Header, Grid, Label } from 'semantic-ui-react';

const CharacterDetail = ({ character, onBack }) => {
  if (!character) {
    return <div>No hay personaje seleccionado</div>;
  }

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

  // Función para obtener el color según el género
  const getGenderColor = (gender) => {
    switch (gender.toLowerCase()) {
      case 'male':
        return 'blue';
      case 'female':
        return 'pink';
      default:
        return 'grey';
    }
  };

  return (
    <Segment>
      <Button 
        primary 
        onClick={onBack} 
        style={{ marginBottom: '20px' }}
      >
        ← Volver a la Lista
      </Button>
      
      <Grid stackable>
        <Grid.Column width={6}>
          <Image 
            src={character.image} 
            size="large" 
            bordered 
            rounded
          />
        </Grid.Column>
        
        <Grid.Column width={10}>
          <Header as="h2" color="green">
            {character.name}
          </Header>
          
          <Segment>
            <List relaxed="very" size="large">
              <List.Item>
                <List.Icon name="heartbeat" />
                <List.Content>
                  <List.Header>Estado</List.Header>
                  <Label color={getStatusColor(character.status)} size="medium">
                    {character.status}
                  </Label>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="dna" />
                <List.Content>
                  <List.Header>Especie</List.Header>
                  <List.Description>{character.species}</List.Description>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="transgender" />
                <List.Content>
                  <List.Header>Género</List.Header>
                  <Label color={getGenderColor(character.gender)} size="medium">
                    {character.gender}
                  </Label>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="world" />
                <List.Content>
                  <List.Header>Origen</List.Header>
                  <List.Description>{character.origin.name}</List.Description>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="marker" />
                <List.Content>
                  <List.Header>Ubicación Actual</List.Header>
                  <List.Description>{character.location.name}</List.Description>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="calendar" />
                <List.Content>
                  <List.Header>Creado</List.Header>
                  <List.Description>
                    {new Date(character.created).toLocaleDateString('es-ES')}
                  </List.Description>
                </List.Content>
              </List.Item>
              
              <List.Item>
                <List.Icon name="tv" />
                <List.Content>
                  <List.Header>Episodios</List.Header>
                  <Label color="teal">
                    {character.episode.length} episodios
                  </Label>
                </List.Content>
              </List.Item>
            </List>
          </Segment>
        </Grid.Column>
      </Grid>
    </Segment>
  );
};

export default CharacterDetail;