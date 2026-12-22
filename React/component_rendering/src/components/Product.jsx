import asses from "../assets"
const Product = (props) => {

    function AddtoCart()
    {
       props.selectedProduct(props.pdtName);
    }
  return (
    <>
    <hr />
    
    <div className=" border rounded m-3 p-5 w-lg">
        <img className="border border-black px-35 py-40  text-white rounded " src="">
        </img>

        <span className="font-light">Action</span>
        <div className="text-lg font-small text-black-400">{props.pdtName}</div>
         
     </div>

    </>
  );
};

export default Product;