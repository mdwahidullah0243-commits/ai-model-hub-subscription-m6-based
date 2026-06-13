import { useEffect, useState } from "react";
import Loading from "../ui/Loading";
import AiModelCard from "../AiModelCard/AiModelCard";


const AiModels = ({ cartModelList, setCartModelList, setTotal }) => {
    const [loading, setLoading] = useState(false);
    const [models, setModels] = useState([]);

    useEffect(() => {
        const fetchingAiModels = async () => {
            setLoading(true);

            const res = await fetch('/models.json');
            const data = await res.json();

            setModels(data);
            setLoading(false);
        };

        fetchingAiModels();
    }, []);

    if (loading) {
        return <Loading />
    };

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 my-20">
            {
                models.map(model => (
                    <AiModelCard 
                        key={model.id} 
                        model={model}
                        cartModelList={cartModelList}
                        setCartModelList={setCartModelList}
                        setTotal={setTotal} />
                ))
            }
        </div>
    );
};

export default AiModels;