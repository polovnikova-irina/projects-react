import {useParams} from 'react-router-dom';
import ProductDetailPage from "./ProductDetailPage.jsx";

function ProductDetailPageRoute() {
    const {id} = useParams();

    return <ProductDetailPage id={id}/>

}

export default ProductDetailPageRoute