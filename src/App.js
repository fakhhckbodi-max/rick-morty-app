import React, { useState } from 'react';
import 'semantic-ui-css/semantic.min.css';
import CharacterList from './components/CharacterList';
import CharacterDetail from './components/CharacterDetail';
import { Container, Header } from 'semantic-ui-react';

function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  const handleCharacterSelect = (character) => {
    setSelectedCharacter(character);
    setShowDetail(true);
  };

  const handleBackToList = () => {
    setShowDetail(false);
    setSelectedCharacter(null);
  };

  return (
    <Container style={{ marginTop: '20px' }}>
      <Header as="h1" textAlign="center" color="green">
        Rick and Morty Characters
      </Header>
      
      {showDetail ? (
        <CharacterDetail 
          character={selectedCharacter} 
          onBack={handleBackToList}
        />
      ) : (
        <CharacterList onCharacterSelect={handleCharacterSelect} />
      )}
    </Container>
  );
}

export default App;