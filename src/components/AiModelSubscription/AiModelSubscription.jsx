import { useState } from "react";
import AiModels from "../AiModels/AiModels";
import ModelsCart from "../ModelsCart/ModelsCart";

const AiModelSubscription = () => {
    const [isActiveTab, setIsActiveTab] = useState('models');
    const [cartModelList, setCartModelList] = useState([]);
    const [total, setTotal] = useState(0);

    return (
        <div className="w-10/12 mx-auto mt-10">
            <div className="flex items-center justify-center gap-3">
                <button
                    onClick={() => setIsActiveTab('models')}
                    className={`btn hover:text-white hover:bg-cyan-500 rounded-full px-8 border-none text-base shadow-none ${isActiveTab === 'models' ? 'bg-cyan-500 text-white' : 'bg-slate-200'}`}>
                    Models
                </button>

                <button
                    onClick={() => setIsActiveTab('cart')}
                    className={`btn hover:text-white hover:bg-cyan-500 rounded-full px-8 border-none text-base shadow-none ${isActiveTab === 'cart' ? 'bg-cyan-500 text-white' : 'bg-slate-200'}`}>
                    Cart ({cartModelList.length})
                </button>
            </div>

            <div className="text-center space-y-2 mt-12">
                <h2 className="text-4xl font-bold">Choose Your AI Model</h2>
                <p>One subscription gives you access to all frontier AI models</p>
            </div>

            {
                isActiveTab === 'models'
                    ?
                    <AiModels
                        cartModelList={cartModelList}
                        setCartModelList={setCartModelList}
                        setTotal={setTotal} />
                    :
                    <ModelsCart
                        cartModelList={cartModelList}
                        setCartModelList={setCartModelList}
                        total={total}
                        setTotal={setTotal}
                        setIsActiveTab={setIsActiveTab} />
            }

        </div>
    );
};

export default AiModelSubscription;