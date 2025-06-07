import React from 'react';

export default function PageHeader({ title, description, actionButton }) {
    return (
        <div className="sm:flex sm:items-center mb-6">
            <div className="sm:flex-auto">
                <h1 className="text-base font-semibold text-gray-900">{title}</h1>
                {description && (
                    <p className="mt-2 text-sm text-gray-500">{description}</p>
                )}
            </div>
            {actionButton && (
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    {actionButton}
                </div>
            )}
        </div>
    );
}