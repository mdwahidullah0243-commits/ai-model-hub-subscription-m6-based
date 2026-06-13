import emptyCart from '../../assets/empty-cart.png';

const EmptyModelCart = ({ setIsActiveTab }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-xl border border-slate-300 bg-white">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <img src={emptyCart} alt="Empty Cart" />
            </div>

            <h3 className="text-2xl font-medium text-gray-900 mb-1">
                Your cart is empty
            </h3>

            <p className="text-lg text-gray-500 mb-6">
                Looks like you haven't added any AI models yet.
            </p>

            <button onClick={() => setIsActiveTab('models')} className="px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition cursor-pointer">
                Browse models
            </button>
        </div>
    );
};

export default EmptyModelCart;