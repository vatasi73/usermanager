import { Button } from '@mantine/core';
import { Link } from 'react-router-dom';

export function BackButton() {
  return (
    <Button 
      component={Link} 
      to="/" 
      variant="subtle" 
      size="sm"
    >
      Назад к списку
    </Button>
  );
}
