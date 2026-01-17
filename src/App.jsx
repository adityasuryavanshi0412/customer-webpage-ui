import LeftContaint from "./components/LeftContaint";
import Navbar from "./components/Navbar";
import SlideImages from "./components/SlideImages";

const users = [
  {
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Passionate about achieving goals and exploring new opportunities.",
    color: "royalblue",
    tag: "Satisfied",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Looking for better services and support to meet needs.",
    color: "lightseagreen",
    tag: "Underserved",
  },
  {
    img: "https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Seeks financial solutions and better access to banking services.",
    color: "orange",
    tag: "Underbanked",
  },
  {
    img: "https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "An average user trying to balance lifestyle and career.",
    color: "pink",
    tag: "Average",
  },
  {
    img: "https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Everyday user with simple needs and routines.",
    color: "black",
    tag: "Average",
  },
];

function App() {
  return (
    <div className=" p-4 min-vh-100">
      <Navbar />
      <div className="d-flex mt-2 flex-wrap flex-md-nowrap">
        <LeftContaint />
        <SlideImages users={users} />
      </div>
    </div>
  );
}

export default App;
