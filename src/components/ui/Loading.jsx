import { ClimbingBoxLoader } from "react-spinners";

const Loading = () => {
    return (
        <div className="flex items-center justify-center">
            <ClimbingBoxLoader
                color="#00cc5e"
                size={20}
            />
        </div>
    );
};

export default Loading;