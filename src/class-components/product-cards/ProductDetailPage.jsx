import {Component} from "react";
import {getProductById} from "./api.js";

class ProductDetailPage extends Component {
    constructor(props) {
        super(props)

        this.state = {
            product: null, loading: false, error: null,
        };

    }

    componentDidMount() {
        this.loadProduct();
    }

    loadProduct = () => {
        this.setState({
            loading: true, error: null
        })

        getProductById(this.props.id)
            .then((data) => this.setState({
                product: data, loading: false
            }))
            .catch((e) => this.setState({
                loading: false, error: 'Ошибка'
            }))
    }

    render() {
        const {product, loading, error} = this.state;

        if (loading) {
            return <p>Загрузка</p>;
        }

        if (error) {
            return <p>{error}</p>;
        }

        if (!product) {
            return null;
        }

        return (<div>
            <h1>{product.title}</h1>
            <p>{product.price}</p>
            <p>{product.description}</p>
            <img src={product.thumbnail} alt={product.title}/>
        </div>)
    }
}

export default ProductDetailPage;
