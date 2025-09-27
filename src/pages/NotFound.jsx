import blob from "../assets/blob.svg";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-50 via-white to-blue-50">
      <div className="relative flex-grow flex items-center justify-center overflow-hidden">
        {/* Background Blobs */}
        <img
          src={blob}
          alt="blob decoration"
          className="absolute top-[-100px] left-[-100px] w-96 h-96 opacity-20 transform rotate-45"
        />
        <img
          src={blob}
          alt="blob decoration"
          className="absolute bottom-[-100px] right-[-100px] w-96 h-96 opacity-20 transform rotate-12"
        />

        {/* Central Content */}
        <div className="z-10 text-center px-4">
          <h1
            className="text-6xl font-bold text-blue-400 mb-6"
            style={{
              textShadow: "3px 3px 5px rgba(0, 0, 0, 0.2)",
            }}
          >
            404
          </h1>
          <h2 className="text-3xl font-semibold text-gray-700 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg">
            Oops! The page you are looking for doesn’t exist or has been moved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
