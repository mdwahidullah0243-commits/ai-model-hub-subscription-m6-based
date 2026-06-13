import { toast } from "react-toastify";
import CartModelCard from "../CartModelCard/CartModelCard";
import EmptyModelCart from "../EmptyModelCart/EmptyModelCart";

const ModelsCart = ({ cartModelList, setCartModelList, setTotal, total, setIsActiveTab }) => {
    const handlePayment = () => {
        setCartModelList([]);

        toast.success('Your payment successfull !!');
    };

    return (
        <div className="w-10/12 mx-auto my-20">
            {/* title */}
            <h2 className="text-3xl font-semibold mb-8">
                Your Cart
            </h2>

            {
                cartModelList.length === 0
                    ?
                    <EmptyModelCart setIsActiveTab={setIsActiveTab} />
                    :
                    <>
                        <div className="space-y-5">
                            {
                                cartModelList.map(cartModel => (
                                    <CartModelCard
                                        key={cartModel.id}
                                        cartModel={cartModel}
                                        cartModelList={cartModelList}
                                        setCartModelList={setCartModelList}
                                        setTotal={setTotal} />
                                ))
                            }
                        </div>

                        <div className="flex justify-between bg-black text-white py-3 px-8 mt-10 rounded-xl text-2xl font-bold">
                            <div>Total</div>
                            <div>$ {total}</div>
                        </div>

                        <button
                            onClick={handlePayment}
                            className="btn w-full mt-5 bg-red-500 text-white text-2xl  rounded-xl h-auto py-2">
                            Proceed to Checkout
                        </button>
                    </>
            }
        </div>
    );
};

export default ModelsCart;