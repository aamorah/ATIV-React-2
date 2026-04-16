import { useState, useEffect } from 'react'
import ProdutoCard from "./components/ProdutoCard.jsx";
import headphones from './assets/headphones.jpg'
import monitor from './assets/monitor.jpg'
import teclado from './assets/teclado.jpg'
import './App.css'

const App = () => {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ nome: '', preco: '', descricao: '', imagem: '' });

  useEffect(() => {
    // Simula API carregando do fundo do oceano...
    const timer = setTimeout(() => {
      const dadosIniciais = [
  { id: 1, nome: 'Headphones Pro', preco: 154.99, descricao: 'Isolamento acústico diferenciado...', imagem: headphones },
  { id: 2, nome: 'Monitor Ultrawide', preco: 670.90, descricao: '24 polegadas e tela côncava...', imagem: monitor },
  { id: 3, nome: 'Teclado Mecânico', preco: 375.00, descricao: 'Switches blue e conforto garantido...', imagem: teclado },
];

      setProdutos(dadosIniciais);
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = (e) => {
  e.preventDefault();
  if (form.nome && form.preco && form.descricao) {
    const novoProduto = {
      ...form,
      id: Date.now(), // Gera um ID único
      preco: parseFloat(form.preco),
      imagem: form.imagem || 'https://placeholder.com'
    };
    setProdutos([...produtos, novoProduto]);
    setForm({ nome: '', preco: '', descricao: '', imagem: '' });
  }
};

const removerProduto = (idParaRemover) => {
    const novaLista = produtos.filter(produto => produto.id !== idParaRemover);
    setProdutos(novaLista);
  };

  return (
    <div className="app-container">
      <header>
  <h1 className="tracking-in-expand-fwd-top">Catálogo DevStuff</h1>
  <p className="subtitle subtitle-appear">Confira aqui as novidades do mundo Tech!</p>
</header>

      <main>
        {loading ? (
  <div className="loading-container">
    <p className="loading-text">Carregando...</p>
  </div>
) : (
  <>
<div className="catalogo-grid">
  {produtos.map((produto) => (
    // Usa o id como key 
    <div key={produto.id} className="grid-item" style={{ '--delay': `0.1s` }}>
      <ProdutoCard {...produto} aoRemover={removerProduto} />
    </div>
  ))}
</div>

        <section className="form-section">
          <h2>Novo Dispositivo</h2>
          <form onSubmit={handleSubmit} className="glass-form">
            <div className="input-group">
              <label>Nome do Produto</label>
              <input type="text" name="nome" value={form.nome} onChange={handleChange} required placeholder="Ex: Mouse Gamer" />
            </div>
            
            <div className="input-group">
              <label>Preço (R$)</label>
              <input type="number" name="preco" value={form.preco} onChange={handleChange} step="0.01" required placeholder="0.00" />
            </div>

            <div className="input-group">
              <label>Descrição Técnica</label>
              <textarea name="descricao" value={form.descricao} onChange={handleChange} required placeholder="Detalhes do hardware..." />
            </div>

            <div className="input-group">
              <label>URL da Imagem</label>
              <input type="url" name="imagem" value={form.imagem} onChange={handleChange} placeholder="https://..." />
            </div>

            <button type="submit" className="btn-neon">Adicionar ao Sistema</button>
          </form>
        </section>
      </>
        )}
      </main>
    </div>
  );
};

export default App;