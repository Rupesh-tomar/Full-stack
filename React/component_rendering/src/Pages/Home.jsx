import Product from "../components/Product"

const Home = () => {

    function selectedProduct(productName){
    console.log(productName);
        
    }
  return (
  <>
    <div></div>
    <div className="flex ">
    <Product selectedProduct={selectedProduct} pdtName="Men Flip Flops" />
    <Product selectedProduct={selectedProduct} pdtName="Mens Slipper" />
    <Product selectedProduct={selectedProduct} pdtName="Athele shoes" />
    

    </div>
    </>
  );
};

export default Home;
