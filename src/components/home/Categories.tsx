
import { ArrowRight } from 'lucide-react';
import './Categories.css';

const categories = [
  {
    id: '01',
    name: 'Frutas',
    description: 'Dulces y de temporada',
  },
  {
    id: '02',
    name: 'Verduras',
    description: 'Frescas y nutritivas',
  },
  {
    id: '03',
    name: 'Tubérculos',
    description: 'De nuestra tierra',
  },
  {
    id: '04',
    name: 'Hortalizas',
    description: 'Recién cosechadas',
  },
];

export default function Categories() {
  return (
    <section className="categories-section" id="categorias">
      <div className="categories-container">

        <div className="categories-header">
          <div>
            <span className="categories-eyebrow">
              Explora por categoría
            </span>

            <h2 className="categories-title">
              Encuentra lo que buscas
            </h2>
          </div>

          <a href="#productos" className="categories-link">
            Ver todos los productos
            <ArrowRight size={20} />
          </a>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#productos?categoria=${encodeURIComponent(category.name)}`}
              className="category-card"
            >
              <span className="category-number">
                {category.id}
              </span>

              <div className="category-content">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <ArrowRight
                  size={22}
                  className="category-arrow"
                />
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
