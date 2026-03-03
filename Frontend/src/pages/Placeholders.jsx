import React from "react";

const PlaceholderPage = ({ title }) => {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-[#c5a030] mb-4">{title}</h1>
            <p className="text-gray-400">This module is currently under development.</p>
            <div className="mt-8 p-12 border-2 border-dashed border-[#c5a030]/20 rounded-3xl flex items-center justify-center text-gray-600 font-bold uppercase tracking-widest">
                {title} Content Area
            </div>
        </div>
    );
};

export const Categories = () => <PlaceholderPage title="Category Management" />;

