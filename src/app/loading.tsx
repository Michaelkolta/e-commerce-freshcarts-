import React from "react";
import { Circles } from "react-loader-spinner";

const Loading = () => {
  return (
    <div className="flex flex-wrap min-h-screen items-center justify-center">
      <Circles
        height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />
    </div>
  );
};

export default Loading;
