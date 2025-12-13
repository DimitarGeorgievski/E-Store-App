import { Link } from "react-router-dom";
import type { Product } from "../../models/product.model";
import Button from "../Button/Button";
import "./ProductCard.css";
import { toggleCart } from "../../state/slices/products.slice";
import { toast } from "react-toastify";
import { useAppDispatch } from "../../utils/hooks";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  return (
    <div className="ProductCard">
      <Link to={`/products/${product.id}`}>
        <h3>{product.title}</h3>
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="card-details">
        <p>${product.price}</p>
        <Button
          onBtnClick={() => {
            if (product.inCart) {
              dispatch(toggleCart(product));
              toast.error("Product removed from cart");
            } else {
              dispatch(toggleCart(product));
              toast.success("Product added to cart");
            }
          }}
        >
          {product.inCart ? (
            "ADDED"
          ) : (
            <i className="fa-solid fa-cart-arrow-down"></i>
          )}
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;
