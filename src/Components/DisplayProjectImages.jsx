'use client';
import { useState } from 'react';
import DisplayImgFullSize from '@/Components/DisplayImgFullSize';
import {
    ProjectSlugImageListDisplayContainer,
    ProjectSlugImageListDisplay,
    ProjectSlugImageListItem,
    ProjectSlugImage
} from '@/Components/GlobalStyled';

const DisplayProjectImages = ({data}) => {
    const [imgIndex, setImgIndex] = useState(null);
    console.log(imgIndex);
    
    
    return (
        <>
        <DisplayImgFullSize imgIndex={imgIndex} setImgIndex={setImgIndex} data={data} />
        <ProjectSlugImageListDisplayContainer>
            <ProjectSlugImageListDisplay>
                {
                    data.map((currentImg, index) => (
                        <ProjectSlugImageListItem 
                        key={index} 
                        onClick={()=>{setImgIndex(index)}}
                        >
                            <ProjectSlugImage key={index} src={currentImg} alt={`img-${index}`} />
                        </ProjectSlugImageListItem>
                    ))
                }
            </ProjectSlugImageListDisplay>
        </ProjectSlugImageListDisplayContainer>
        </>

    )
}

export default DisplayProjectImages