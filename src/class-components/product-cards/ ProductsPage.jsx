import { Component } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from './api.js';
// import { ProductDetailPage } from './ProductDetailPage.jsx';
import './product-card.css';

class Product extends Component {
  constructor(props) {
    super(props);

    this.state = {
      products: [],
      currentPage: 1,
      limit: 12,
      totalProduct: 0,
      loading: false,
      error: null,
    };
  }

  componentDidMount() {
    this.loadProducts();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.currentPage !== this.state.currentPage) {
      this.loadProducts();
    }
  }

  loadProducts = () => {
    const { limit, currentPage } = this.state;
    const skip = (currentPage - 1) * limit;

    this.setState({
      loading: true,
      error: null,
    });

    getProducts(limit, skip)
      .then((data) => {
        this.setState({
          products: data.products,
          totalProduct: data.total,
          loading: false,
        });
      })
      .catch(() => {
        this.setState({
          error: 'Ошибка',
          loading: false,
        });
      });
  };

  handlePrevPage = () => {
    if (this.state.currentPage <= 1) {
      return;
    }

    this.setState((prev) => ({
      currentPage: prev.currentPage - 1,
    }));
  };

  handleNextPage = () => {
    const totalPage = Math.ceil(this.state.totalProduct / this.state.limit);
    if (this.state.currentPage >= totalPage) {
      return;
    }

    this.setState((prev) => ({
      currentPage: prev.currentPage + 1,
    }));
  };

  render() {
    const { products, currentPage, limit, totalProduct, loading, error } = this.state;
    const totalPage = Math.ceil(totalProduct / limit);

    if (loading) {
      return <p>Загрузка</p>;
    }

    if (error) {
      return <p>{error}</p>;
    }

    return (
      <div>
        <div className="pagination">
          <button
            className="pagination__button"
            onClick={this.handlePrevPage}
            disabled={currentPage <= 1}
          >
            Назад
          </button>
          <span className="pagination__text">
            Страница {currentPage} из {totalPage}
          </span>
          <button
            className="pagination__button"
            onClick={this.handleNextPage}
            disabled={currentPage >= totalPage}
          >
            Вперед
          </button>
        </div>

        <ul className="cards">
          {products.map(({ id, title, price, images }) => (
            <li className="card" key={id}>
              <Link to={`/products/${id}`} className='card__link'>
              <img className="card__image" src={images[0]} alt={title} />
              <p className="card__text">{title}</p>
              <p className="card__text">{price}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Product;
