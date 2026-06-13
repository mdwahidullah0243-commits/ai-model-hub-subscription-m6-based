import { MdDelete } from "react-icons/md";
import { toast } from "react-toastify";

const CartModelCard = ({ cartModel, cartModelList, setCartModelList, setTotal }) => {
    const handleDelete = (item) => {
        const filteredCartModelList = cartModelList.filter(m => m.title !== item.title);
        setCartModelList(filteredCartModelList);

        setTotal(p => p - item.price)

        toast.error(`${item.title} is removed form cart!`)
    };

    return (
        <div className="flex items-center justify-between border border-slate-300 rounded-xl p-3">
            <div className="flex items-center gap-3">
                <div>
                    <img
                        className="h-12 w-12 object-contain"
                        src={cartModel.image}
                        alt={cartModel.title}
                    />
                </div>

                <div>
                    <h2 className="text-xl font-bold">
                        {cartModel.title}
                    </h2>
                </div>
            </div>

            <div className="flex items-center gap-10">
                <h3 className="text-2xl font-semibold">
                    ${cartModel.price}/month
                </h3>

                <button
                    onClick={() => handleDelete(cartModel)}
                    className=" btn rounded-full text-2xl px-2 py-1 text-red-500">
                    <MdDelete />
                </button>
            </div>
        </div>
    );
};

export default CartModelCard;