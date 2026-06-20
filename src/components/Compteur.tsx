import React, { Component } from 'react';
import './Compteur.css';

interface CompteurState {
  compte: number;
}

class Compteur extends Component<{}, CompteurState> {
  state: CompteurState = {
    compte: 0
  };

  incrementer = (): void => {
    this.setState({ compte: this.state.compte + 1 });
  };

  render() {
    return (
      <div className="compteur">
        <p>Compte : {this.state.compte}</p>
        <button onClick={this.incrementer}>Incrémenter</button>
      </div>
    );
  }
}

export default Compteur;
