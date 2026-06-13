import { useState } from "react";
import { toast } from "react-toastify";

const AiModelCard = ({ model, cartModelList, setCartModelList, setTotal }) => {
    const [isSubcribed, setIsSubscribed] = useState(false);

    const handleSubscription = () => {
        const isModelExistingInCart = cartModelList.find(m => m.title === model.title);
        
        if(isModelExistingInCart) {
            toast.error(`${model.title} is already exist in cart!`);
            return;
        }

        setIsSubscribed(true);

        const updatedCartModelList = [...cartModelList, model];
        setCartModelList(updatedCartModelList);

        setTotal(p => p + model.price);

        toast.success(`${model.title} is added in cart!`);
    };

    return (
        <div className="shadow-lg rounded-xl border overflow-hidden border-zinc-300">
            <div className="flex justify-center items-center h-56 bg-zinc-200">
                <img className="h-40 w-40 object-contain" src={model.image} />
            </div>

            <div className="p-4 space-y-3">
                <h2 className="text-2xl font-bold">{model.title}</h2>
                <p>{model.description}</p>
                <div className="text-2xl font-bold">${model.price}/month</div>
                <button
                    onClick={handleSubscription}
                    className={`btn shadow-none text-lg text-shadow-none w-full ${isSubcribed ? 'bg-[#00cc77]' : 'bg-red-500'} text-white rounded-xl mt-5`}>
                    {isSubcribed ? "Subscribed" : "Subscribe Now"}
                </button>
            </div>
        </div>
    );
};

export default AiModelCard;