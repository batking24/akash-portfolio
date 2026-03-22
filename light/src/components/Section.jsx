import React from 'react';

const Section = ({ title, children, className = '' }) => {
    return (
        <section className={`py-12 md:py-16 ${className}`}>
            {title && (
                <h2 className="text-xl md:text-2xl font-bold tracking-tight text-[#2D2A26] mb-8">
                    {title}
                </h2>
            )}
            {children}
        </section>
    );
};

export default Section;
