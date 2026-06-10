import { useSound } from '../hooks/useSound';

const products = [
  { id: 1, name: 'CocoPure Original', price: '$3.99', desc: 'Pure coconut water, no additives', icon: '🥥', color: '#e8f5e9', img: 'https://images.pexels.com/photos/11218810/pexels-photo-11218810.jpeg?w=400&auto=compress&cs=tinysrgb' },
  { id: 2, name: 'CocoPure Pineapple', price: '$4.49', desc: 'Infused with tropical pineapple', icon: '🍍', color: '#fff3e0', img: 'https://images.pexels.com/photos/11398730/pexels-photo-11398730.jpeg?w=400&auto=compress&cs=tinysrgb' },
  { id: 3, name: 'CocoPure Mango', price: '$4.49', desc: 'Sweet mango coconut blend', icon: '🥭', color: '#fff8e1', img: 'https://images.pexels.com/photos/11398730/pexels-photo-11398730.jpeg?w=400&auto=compress&cs=tinysrgb' },
  { id: 4, name: 'CocoPure Sparkling', price: '$4.99', desc: 'Effervescent coconut water', icon: '✨', color: '#e3f2fd', img: 'https://images.pexels.com/photos/11218810/pexels-photo-11218810.jpeg?w=400&auto=compress&cs=tinysrgb' },
  { id: 5, name: 'CocoPure Matcha', price: '$5.49', desc: 'Coconut water + matcha green tea', icon: '🍵', color: '#e8f5e9', img: 'https://images.pexels.com/photos/11398730/pexels-photo-11398730.jpeg?w=400&auto=compress&cs=tinysrgb' },
  { id: 6, name: 'CocoPure Variety Pack', price: '$24.99', desc: '12-pack mixed flavors', icon: '📦', color: '#fce4ec', img: 'https://images.pexels.com/photos/11218810/pexels-photo-11218810.jpeg?w=400&auto=compress&cs=tinysrgb' },
];

export default function Shopping() {
  const { playClick, playHover } = useSound();

  return (
    <div className="page shopping-page">
      <div className="page-header">
        <h1 className="page-title">Shop <span className="text-green">CocoPure</span></h1>
        <p className="page-desc">Find your perfect coconut hydration</p>
      </div>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-gel-card" onMouseEnter={playHover}>
            <div className="product-img" style={{ backgroundImage: `url(${p.img})` }} />
            <div className="product-info">
              <div className="product-icon" style={{ background: p.color }}>{p.icon}</div>
              <h3 className="product-name">{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <div className="product-bottom">
                <span className="product-price">{p.price}</span>
                <button className="gel-btn gel-btn-small" onClick={playClick}>
                  <span>Add</span>
                  <span className="gel-btn-gloss" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
