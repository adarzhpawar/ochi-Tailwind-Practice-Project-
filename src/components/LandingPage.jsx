import { FiArrowUpRight } from "react-icons/fi";

const LandingPage = () => {
  return (
    <div className="w-full h-screen bg-bg ">
        <div className="text mt-30 px-16">
            <div className="masker font-head">
                <h1 className="text-text uppercase leading-14 font-semibold text-9xl">We Create</h1>
            </div>
            <div className="masker font-head">
                <div className="w-fit flex items-center gap-2">
                    <div className="w-35 bg-red-300 h-22 relative top-2 rounded-xl overflow-hidden">
                        <img className="h-full object-cover bg-center" src="src/assets/images/hero-text.jpg" alt="hero-text" />
                    </div>
                    <h1 className="text-text uppercase leading-none font-semibold text-9xl">eye-opening</h1>
                </div>
            </div>
            <div className="masker font-head">
                <h1 className="text-text uppercase leading-14 font-semibold text-9xl">presentations</h1>
            </div>
        </div>
        <div className="border-t mt-50 border-text font-sub flex justify-between items-center px-16 py-5">
            {['Presentation and storytelling agency', 'For innovation teams and global brands'].map((item, index) => <p className="text-md font-light">{item}</p>)}
            <div className="start flex items-center gap-3">
                <div className="uppercase px-4 py-1 border rounded-full border-text">Start the Project</div>
                <div className="rounded-full border h-8 w-8 flex items-center justify-center"><FiArrowUpRight /></div>
            </div>
        </div>
    </div>
  )
}

export default LandingPage