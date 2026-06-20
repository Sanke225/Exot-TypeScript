import React from 'react';
import './Salutation.css';

interface SalutationProps {
  nom: string;
}

const Salutation: React.FC<SalutationProps> = ({ nom }) => {
  return <div className="salutation">Bonjour, {nom} !</div>;
};

export default Salutation;
