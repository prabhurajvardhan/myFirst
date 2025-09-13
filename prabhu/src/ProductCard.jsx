import "./ProductCard.css"

function ProductCard({ PName,PPrice,PAvl }) {
    return(
        <div className="container">
            <p className="Name">{PName}</p>
            <p className="Price">Price: {PPrice}</p>
            <p className="Avl">{PAvl}</p>
            
            
        </div>
    )
}

export default ProductCard