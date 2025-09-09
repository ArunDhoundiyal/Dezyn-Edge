'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
    ProjectTopBannerContainer,
    ProjectTopBannerHeading,
    ProjectTopBannerDescriptionMsg,
    IndicateLongBottomDownArrowIcon,
    ProjectImageContainer,
    ImageWrapper,
    ProjectImageWrapper,
    ProjectImage,
    ProjectParentImageContainer, 
    ProjectCategoryHeading, 
    ProjectCategoryHeadingFilterContainer, 
    ProjectCategoryFilterContainer, 
    ProjectCategoryName, 
    ProjectImageContentBackgroundContainer, 
    ProjectDescription, 
    ProjectHeading, 
    ProjectNavigationButton, 
    Arrow
    
} from '@/Components/GlobalStyled';

import { ourProjectData,  projectCategoryData} from '@/Components/Data';

const Projects = () => {
    const router = useRouter();
    const navigateToDetailedPage = (projectId) => {
        router.push(`/project/${projectId}`);
    }
    return (
        <>
            <ProjectTopBannerContainer>
                <ProjectTopBannerHeading>
                    Our Projects
                </ProjectTopBannerHeading>
                <ProjectTopBannerDescriptionMsg>
                    Explore a collection of projects we've proudly
                    delivered for clients across various industries.
                    Each image below showcases our commitment to quality,
                    creativity, and client satisfaction.
                </ProjectTopBannerDescriptionMsg>
                <IndicateLongBottomDownArrowIcon />
            </ProjectTopBannerContainer>
            <ProjectParentImageContainer>
                <ProjectCategoryHeadingFilterContainer>
                <ProjectCategoryHeading>Project Category</ProjectCategoryHeading>
                <ProjectCategoryFilterContainer>
                    {
                        projectCategoryData.map(({id, category})=>(
                            <ProjectCategoryName key={id}>
                                {category}
                            </ProjectCategoryName>       
                        ))
                    }
                </ProjectCategoryFilterContainer>
                </ProjectCategoryHeadingFilterContainer>
                <ProjectImageContainer>
                    {ourProjectData.map((eachItem) => (
                        <ProjectImageWrapper
                            key={eachItem.id}
                        >
                            <ProjectImageContentBackgroundContainer>
                                <ProjectHeading>{eachItem.name}</ProjectHeading>
                                <ProjectDescription>{eachItem.description}</ProjectDescription>
                                <ProjectNavigationButton onClick={()=>navigateToDetailedPage(eachItem.id)}>Explore Project <Arrow /></ProjectNavigationButton>
                            </ProjectImageContentBackgroundContainer>
                            <ProjectImage src={eachItem.image} alt={`${eachItem.name}-${eachItem.id}-image`} />
                        </ProjectImageWrapper>
                    ))}
                </ProjectImageContainer>
            </ProjectParentImageContainer>

        </>
    )
}

export default Projects