const LeftContaint = () => {
  return (
    <>
      <div
        className=" me-3 mt-4 ps-2 d-flex flex-column justify-content-between"
        style={{ height: "450px", width: "400px" }}
      >
        <div>
          <h4 className=" fw-bold">Prospective customer segmentation</h4>
          <p className="mt-4 ms-2">
            Understanding the different types of customers helps businesses
            tailor their products, services, and marketing strategies. By
            segmenting prospective customers based on behavior, needs, and
            financial profiles, companies can engage more effectively and
            deliver personalized experiences.
          </p>
        </div>
        <div>
          <p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-up-right-icon lucide-arrow-up-right"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </p>
        </div>
      </div>
    </>
  );
};

export default LeftContaint;
