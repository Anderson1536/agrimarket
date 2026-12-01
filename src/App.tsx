
import { Leaf, ArrowRight, Search, Plus } from 'lucide-react'

function App() {
  return (
    <main className="container section">

      {/* Identidad visual */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '48px',
          height: '48px',
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-white)',
          borderRadius: '16px 16px 16px 4px'
        }}>
          <Leaf size={26} />
        </div>

        <h2 style={{ fontWeight: 700 }}>
          Agri<span className="text-primary">Market</span>
        </h2>
      </div>

      {/* Presentación */}
      <span className="kicker">Sistema de diseño</span>

      <h1 className="page-title">
        Bienvenido a AgriMarket
      </h1>

      <p className="text-secondary">
        Del campo a tu mesa, sin intermediarios.
      </p>

      <hr className="divider" />

      {/* Botones */}
      <section style={{ marginBottom: '32px' }}>
        <h2 className="section-title">
          Botones
        </h2>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '16px'
        }}>
          <button type="button" className="btn btn-primary">
            Buscar
            <Search size={20} />
          </button>

          <button type="button" className="btn btn-primary">
            Publicar producto
            <Plus size={20} />
          </button>

          <button type="button" className="btn btn-secondary">
            Soy productor
          </button>

          <button type="button" className="btn btn-primary" disabled>
            Deshabilitado
          </button>
        </div>
      </section>

      {/* Formulario */}
      <section className="card" style={{
        maxWidth: '720px',
        marginBottom: '32px'
      }}>
        <h2 className="card-title">
          Información del producto
        </h2>

        <p className="text-secondary">
          Cuéntanos qué quieres ofrecer.
        </p>

        <div className="form-group" style={{ marginTop: '24px' }}>
          <label className="form-label" htmlFor="productName">
            Nombre del producto <span className="required">*</span>
          </label>

          <input
            id="productName"
            type="text"
            className="form-control"
            placeholder="Ej. Tomate chonto"
            required
          />
        </div>

        <div className="form-group" style={{ marginTop: '24px' }}>
          <label className="form-label" htmlFor="category">
            Categoría
          </label>

          <select id="category" className="form-control">
            <option>Hortalizas</option>
            <option>Frutas</option>
            <option>Verduras</option>
            <option>Tubérculos</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-block"
          style={{ marginTop: '24px' }}
        >
          Publicar producto
          <ArrowRight size={20} />
        </button>
      </section>

      {/* Indicadores */}
      <section>
        <h2 className="section-title">
          Indicadores de estado
        </h2>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '16px'
        }}>
          <span className="badge badge-available">
            <span className="status-dot" />
            Disponible
          </span>

          <span className="badge badge-available-soft">
            <span className="status-dot" />
            Disponible hoy
          </span>

          <span className="badge badge-new">
            Nueva
          </span>

          <span className="avatar">CR</span>
          <span className="avatar avatar-light">LM</span>
        </div>
      </section>

    </main>
  )
}

export default App
