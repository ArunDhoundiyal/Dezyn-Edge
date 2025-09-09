'use client';
import { useState, useEffect } from 'react';
import { RxCross1 } from "react-icons/rx";
import { IoMdArrowDropright } from "react-icons/io";
import { IoMdArrowDropleft } from "react-icons/io";
import {
    DisplayImageFullSize,
    CloseButton,
    ImageDisplay,
    LeftButton,
    RightButton
}
    from
    '@/Components/GlobalStyled';
const DisplayImgFullSize = ({ imgIndex, setImgIndex, data }) => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        setVisible(imgIndex !== null);
    }, [imgIndex]);
    const closeImage = () => {
        setVisible(false);
        setImgIndex(null);
    }

    const onClickLeftButton = () => {
        setImgIndex(prev => (prev - 1 + data.length) % data.length);
    }

    const onClickRightButton = () => {
        setImgIndex(prev => (prev + 1) % data.length);
    }

    if (imgIndex === null && !visible) return null;
    return (
        <DisplayImageFullSize $isActive={visible}>
            <CloseButton onClick={closeImage}>
                <RxCross1 />
            </CloseButton>
            <LeftButton onClick={onClickLeftButton}><IoMdArrowDropleft /></LeftButton>
            {
                imgIndex !== null && (
                    <ImageDisplay src={data[imgIndex]} alt={`project-img-${imgIndex}`} />
                )
            }

            <RightButton onClick={onClickRightButton}><IoMdArrowDropright /></RightButton>
        </DisplayImageFullSize>
    )
}

export default DisplayImgFullSize