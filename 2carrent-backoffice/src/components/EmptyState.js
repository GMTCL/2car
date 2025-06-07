const EmptyState = ({ icon, title, description, colSpan = 4 }) => {
    return (
        <tr>
            <td colSpan={colSpan} className="py-12 text-center">
                <div className="flex flex-col items-center justify-center text-gray-500">
                    <div className="bg-gray-50 rounded-full p-3 mb-4">
                        {icon || (
                            <svg
                                className="w-12 h-12 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                />
                            </svg>
                        )}
                    </div>
                    <h3 className="text-lg font-medium text-gray-600 mb-1">
                        {title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">
                        {description}
                    </p>
                </div>
            </td>
        </tr>
    );
};

export default EmptyState;