'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import {
    DisplayProjectSlugCarausalContainer,
    DisplayProjectSlugCarausalImageContaienr,
    DisplayProjectSlugCarausalImage
} from '@/Components/GlobalStyled';
import { ourProjectData } from './Data';


const ProjectSlugImageCarausal = ({ data }) => {
    const imgRef = useRef(null);
    const [animationDuration, setAnimationDuration] = useState(20);

    const imgData = useMemo(() => {
        if (data.length < 5) return data;
        const extractImageData = ourProjectData.map((eachItem) => eachItem.data.length);
        const maxLengthImgData = Math.max(...extractImageData);
        let newDataArray = [];
        for (let i = 0; i < maxLengthImgData; i++) {
            newDataArray.push(data[i % data.length]);
        }
        return newDataArray;
    }, [data]);


    useEffect(() => {
        const calculateDuration = () => {
            const calculateHalfViewportHeight = (window.innerHeight * 0.5) - 80;
            let totalWidth = 0;

            if (imgRef.current) {
                const allImgs = imgRef.current.querySelectorAll('img') || [];

                allImgs.forEach(img => {
                    const width = (img.naturalWidth / img.naturalHeight) * calculateHalfViewportHeight;
                    img.style.width = width + 'px';
                    img.style.height = calculateHalfViewportHeight + 'px';
                    totalWidth += width;
                });

                const speed = 80; // pixels per second
                const duration = Math.floor(totalWidth / speed);
                setAnimationDuration(duration);
            }
        };

        const handleResize = () => {
            calculateDuration();
        };

        if (imgRef.current) {
            const allImgs = imgRef.current.querySelectorAll('img') || [];
            let loadedCount = 0;

            const onLoad = () => {
                loadedCount++;
                if (loadedCount === allImgs.length) {
                    calculateDuration();
                }
            };

            allImgs.forEach(img => {
                if (img.complete) {
                    loadedCount++;
                } else {
                    img.addEventListener('load', onLoad);
                }
            });

            // if all were already complete
            if (loadedCount === allImgs.length) {
                calculateDuration();
            }

            // cleanup
            return () => {
                allImgs.forEach(img => img.removeEventListener('load', onLoad));
                window.removeEventListener('resize', handleResize);
            };
        }

        window.addEventListener('resize', handleResize);
    }, [imgData]);


    return (
        <>
            <DisplayProjectSlugCarausalContainer $isActive={data.length >= 5}>
                <DisplayProjectSlugCarausalImageContaienr $animationDuration={animationDuration} ref={imgRef}>
                    {
                        imgData.map((currentElement, index) => (
                            <DisplayProjectSlugCarausalImage
                                key={`first-${index}`}
                                src={currentElement}
                                alt={`img-${index}`}
                            />
                        ))
                    }
                    {
                        imgData.map((currentElement, index) => (
                            <DisplayProjectSlugCarausalImage
                                key={`second-${index}`}
                                src={currentElement}
                                alt={`img-${index}`}
                            />
                        ))
                    }
                </DisplayProjectSlugCarausalImageContaienr>
            </DisplayProjectSlugCarausalContainer>
        </>
    )
}

export default ProjectSlugImageCarausal;