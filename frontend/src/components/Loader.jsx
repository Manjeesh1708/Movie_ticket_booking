const Loader = ({ fullPage = false, message = "Loading..." }) => {
    const loaderContent = (
        <div className="flex flex-col items-center justify-center space-y-4">
            <div className="relative">
                {/* Outer Ring */}
                <div className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                
                {/* Inner Pulsing Circle */}
                <div className="absolute inset-0 m-auto w-8 h-8 bg-indigo-600 rounded-full animate-pulse blur-sm opacity-50"></div>
                <div className="absolute inset-0 m-auto w-4 h-4 bg-indigo-400 rounded-full"></div>
            </div>
            
            {message && (
                <p className="text-indigo-400 font-medium tracking-widest text-xs uppercase animate-pulse">
                    {message}
                </p>
            )}
        </div>
    );

    if (fullPage) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950 bg-opacity-90 backdrop-blur-sm">
                {loaderContent}
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center p-12">
            {loaderContent}
        </div>
    );
};

export default Loader;
