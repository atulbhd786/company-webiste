import { Circles } from "react-loader-spinner";

const Loader = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }} className="loaderBox">
      <Circles
        height="60"
        width="60"
        color="#0aa"
        ariaLabel="loading"
      />
      <p>Loading contact enquiries...</p>
    </div>
  );
};

export default Loader;
