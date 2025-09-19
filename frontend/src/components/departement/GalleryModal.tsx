import React, { useEffect } from 'react';
import { useModal } from '../../contexts/GaleriModelContext';

const GalleryModal: React.FC = () => {
    const { isOpen, articles, currentIndex, closeModal, navigateToNext, navigateToPrev, jumpToIndex } = useModal();

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (isOpen) {
                switch (event.key) {
                    case 'Escape': closeModal(); break;
                    case 'ArrowLeft': navigateToPrev(); break;
                    case 'ArrowRight': navigateToNext(); break;
                }
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, closeModal, navigateToPrev, navigateToNext]);

    if (!isOpen || articles.length === 0) {
        return null;
    }

    const selectedArticle = articles[currentIndex];

    return (
        <div data-aos="fade" data-aos-easing="ease-in-out" data-aos-duration="600" className="fixed z-[9999] inset-0 flex items-center justify-center backdrop-blur-sm">
            <div onClick={closeModal} className="absolute inset-0 bg-gradient-to-b from-black via-gold-2/70 to-black opacity-95"></div>
            <div className="relative w-full h-full flex items-center justify-center">
                {articles.length > 1 && (
                    <div className="absolute top-10 left-6 md:left-12 bg-[#5A8751] text-black px-4 py-2 z-10 rounded-lg font-bold text-sm shadow-lg transform rotate-[-2deg]">
                        <div className="flex items-center space-x-3">
                            <span className="w-2 h-2 bg-black rounded-full"></span>
                            <span className='text-white-1'>{currentIndex + 1} / {articles.length}</span>
                            <span className="w-2 h-2 bg-black rounded-full"></span>
                        </div>
                    </div>
                )}
                <button onClick={closeModal} className="absolute top-8 cursor-pointer right-8 z-50 bg-gold-2 text-black-1 hover:bg-gold-1 rounded-full p-3 transition-all duration-300 shadow-2xl" aria-label="Close cinema">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
                <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-8 lg:px-16">
                    <div className="relative max-w-6xl w-full">
                        <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-auto max-h-[80vh] object-contain" />
                        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-30 rounded-lg"></div>
                    </div>
                </div>
                <div className="absolute bottom-32 md:bottom-12 left-8 right-8 z-10">
                    {articles.length > 1 && (
                        <>
                            <button onClick={navigateToPrev} className="absolute md:fixed md:ml-8 lg:ml-16 -left-1 md:left-4 cursor-pointer sm:left-8 -top-1/2 transform md:top-1/2 -translate-y-16 z-10 bg-black-1/70 text-white hover:bg-black-2/90 rounded-full p-4 transition-all duration-300 shadow-2xl hover:scale-105" aria-label="Previous scene"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="15,18 9,12 15,6"></polyline></svg></button>
                            <button onClick={navigateToNext} className="absolute md:fixed md:mr-8 lg:mr-16 -right-1 md:right-4 cursor-pointer sm:right-8 -top-1/2 transform md:top-1/2 -translate-y-16 z-10 bg-black-1/70 text-white hover:bg-black-2/90 rounded-full p-4 transition-all duration-300 shadow-2xl hover:scale-105" aria-label="Next scene"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polyline points="9,18 15,12 9,6"></polyline></svg></button>
                        </>
                    )}
                    <div className="bg-gradient-to-r from-black/80 via-black/60 to-transparent p-6 rounded-lg">
                        <div className="relative md:max-w-[calc(100%-350px)]">
                            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold sm:mb-2 text-gold-2 font-poppins">{selectedArticle.title}</h3>
                            <p className="text-gray-200 text-xs sm:text-base font-cromlin-bold sm:leading-relaxed max-w-2xl">{selectedArticle.description}</p>
                        </div>
                        {/* {selectedArticle.date && (
                            <div className="mt-4 inline-block">
                                <div className="bg-[#9A4581] text-white px-4 py-2 rounded-lg font-bold text-sm transform rotate-[1deg] shadow-lg">
                                    <div className="flex items-center space-x-2">
                                        <span className="w-2 h-2 bg-black-1 rounded-full"></span>
                                        <span>{new Date(selectedArticle.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        <span className="w-2 h-2 bg-black-1 rounded-full"></span>
                                    </div>
                                </div>
                            </div>
                        )} */}

                        {/* Strip  */}
                        {articles.length > 1 && (
                            <div className="absolute -bottom-28 left-1/2 -translate-x-1/2 md:bottom-8 md:left-auto md:right-0 md:translate-x-0 z-20">
                                <div className="relative transform md:rotate-[-15deg]">
                                    <div className="bg-black-1 py-1.5 md:py-2 rounded-lg shadow-2xl border-2 border-gold-2 overflow-visible">
                                        <div className="flex justify-between px-3 md:px-6 mb-1.5 md:mb-2">
                                            {[...Array(8)].map((_, i) => (
                                                <div key={i} className="w-1.5 h-2 md:w-2 md:h-3 bg-white rounded"></div>
                                            ))}
                                        </div>

                                        {/* Film frames */}
                                        <div className="flex space-x-2 overflow-x-auto overflow-y-visible no-scrollbar max-w-[240px] md:max-w-xs px-3 py-2">
                                            {articles.map((article, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        jumpToIndex(index);
                                                    }}
                                                    className={`flex-shrink-0 relative transition-all duration-300 ${index === currentIndex
                                                            ? 'scale-125 z-30'
                                                            : 'hover:scale-110 z-20'
                                                        }`}
                                                >
                                                    <div
                                                        className={`w-10 h-10 md:w-14 md:h-18 border-2 rounded-sm overflow-hidden ${index === currentIndex
                                                                ? 'border-yellow-400 shadow-lg shadow-yellow-400/50'
                                                                : 'border-gray-600 hover:border-gray-400'
                                                            }`}
                                                    >
                                                        <img
                                                            src={article.imageUrl}
                                                            alt={article.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </button>
                                            ))}
                                        </div>

                                        <div className="flex justify-between px-3 md:px-6 mt-1.5 md:mt-2">
                                            {[...Array(8)].map((_, i) => (
                                                <div key={i} className="w-1.5 h-2 md:w-2 md:h-3 bg-white rounded"></div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="absolute inset-0 bg-black opacity-20 rounded-lg transform translate-x-1 translate-y-1 -z-10"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GalleryModal;