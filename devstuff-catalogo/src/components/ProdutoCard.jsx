import React from 'react';
import './ProdutoCard.css';

const ProdutoCard = ({ id, nome, preco, imagem, descricao, aoRemover }) => (
  <div className="produto-card">
    <img src={imagem} alt={nome} />
    <h3>{nome}</h3>
    <p className="preco">
      {preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
    </p>
    <p>{descricao}</p>
    
    <div className="card-actions">
      <button className="btn-comprar">Comprar Agora</button>
      
      {/* Novo botão de remover */}
      <button 
        className="btn-remover" 
        onClick={() => aoRemover(id)}
      >
        Excluir
      </button>
    </div>
  </div>
);

export default ProdutoCard;
