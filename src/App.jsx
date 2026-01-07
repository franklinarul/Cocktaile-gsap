import gsap from "gsap";
import { ScrollTrigger,SplitText } from "gsap/all";
gsap.registerPlugin(ScrollTrigger,SplitText)
function App(){
return(
    <div>
        <h1 className="text-3xl text-red-200 flex-center h-[100vh]">App</h1>
    </div>
)
}
export default App