const SlideImages = (props) => {
  return (
    <>
      <div className="right ms-3 p-2 d-flex overflow-x-scroll">
        {props.users.map((elem, i) => {
          return (
            <div
              key={i}
              className="boxes flex-shrink-0 mx-2 overflow-hidden position-relative rounded-5 "
            >
              <img className=" w-100 h-100 object-fit-cover" src={elem.img} />
              <div className=" position-absolute top-0 w-100 h-100 d-flex flex-column justify-content-between p-4">
                <div>
                  <span className=" bg-white text-black fw-medium py-1 px-3 rounded-circle">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <p className=" lh-1 text-white ">{elem.intro}</p>
                  <div className=" d-flex justify-content-between">
                    <button
                      className=" rounded-5 py-1 px-2 text-white border-0"
                      style={{ backgroundColor: elem.color }}
                    >
                      {elem.tag}
                    </button>
                    <button
                      className="rounded-5 py-1 px-2 text-white border-0"
                      style={{ backgroundColor: elem.color }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-arrow-right-icon lucide-arrow-right"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SlideImages;
