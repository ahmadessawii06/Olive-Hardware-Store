import gpu1 from "../../assets/gpu1.png";
import {GpuCard} from "../../components/gpucard/GpuCard"
function Gpu (){
    return (
        <div>
            <GpuCard image={gpu1} name="RTX 5060" />
        </div>



    ) ;
}
export default Gpu