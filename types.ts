// FIX: Replaced JSX.Element with React.ReactElement to explicitly use the type from the React import, resolving issues with the global JSX namespace.
import React from 'react';

export interface Character {
  id: string;
  name: string;
  svg: React.ReactElement;
}

export interface Player {
  id: string;
  name: string;
  character: Character;
  isUser: boolean;
}