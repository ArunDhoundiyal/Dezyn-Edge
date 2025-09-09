'use client';
import {useState, useEffect} from 'react';
import {ourProjectImageData} from './Data';
import {
    HomeOurProjectContainer,
    HomeOurProjectHeading, 
    HomeOurProjectDescription, 
    HomeOurProjectExploreButton, 
    HomeOurProjectInfiniteImageScrollingContainer, 
    HomeOurProjectImageContainer, 
    HomeOurProjectImageListItem, 
    HomeOurProjectImage, 
    HomeOurProjectNameContainer, 
    NavigateIcon, 
    HomeOurProjectExploreButtonContainer, 
    HomeOurProjectExploreBackButton
} from './GlobalStyled';
const HomeOurProject = () => {
    const [projectData, setProjectData] = useState([]);
    useEffect(()=>{
        const filterLacyData = ourProjectImageData.filter((eachItem)=> eachItem.projectName === 'Lacy');
        const filterEpicPodcast = ourProjectImageData.filter((eachItem) => eachItem.projectName === 'Epic Podcast');
        const filterHCISPL = ourProjectImageData.filter((eachItem)=> eachItem.projectName === 'HCISPL');
        const maxLength = Math.max(filterLacyData.length, filterEpicPodcast.length, filterHCISPL.length);
        const mixMergeProjectData = [];
        for (let index = 0; index < maxLength; index++){
            if (index < filterLacyData.length) mixMergeProjectData.push(filterLacyData[index]);
            if (index < filterEpicPodcast.length) mixMergeProjectData.push(filterEpicPodcast[index]);
            if (index < filterHCISPL.length) mixMergeProjectData.push(filterHCISPL[index]);
        }
        setProjectData(mixMergeProjectData);  
    },[]);
    return (
            <HomeOurProjectContainer>
                <HomeOurProjectHeading>
                    Our Projects
                </HomeOurProjectHeading>
                <HomeOurProjectDescription>
                    Explore our diverse project portfolio crafted for clients across various industries. Each image reflects our dedication to quality, creativity, and delivering exceptional results.
                </HomeOurProjectDescription>
                <HomeOurProjectExploreButtonContainer>
                <HomeOurProjectExploreButton>
                    Explore Our Projects <NavigateIcon />
                </HomeOurProjectExploreButton>    
                <HomeOurProjectExploreBackButton/>
                </HomeOurProjectExploreButtonContainer>
                <HomeOurProjectInfiniteImageScrollingContainer>
                    <HomeOurProjectImageContainer $isactive={true}>
                        {
                            [...projectData,...projectData].map(({id, projectName, image}, index) => (
                                <HomeOurProjectImageListItem key={`${id}-${index}`}>
                                    <HomeOurProjectImage src={image} alt={`project-image-${id}-${index}`} />
                                    <HomeOurProjectNameContainer>
                                        {projectName}
                                    </HomeOurProjectNameContainer>
                                </HomeOurProjectImageListItem>
                            ))
                        }                    
                        </HomeOurProjectImageContainer>
                    <HomeOurProjectImageContainer $isactive={false}>
                        {
                            [...projectData, ...projectData].map(({id, projectName, image}, index) => (
                                <HomeOurProjectImageListItem key={`${id}-${index}`}>
                                    <HomeOurProjectImage src={image} alt={`project-image-${id}-${index}`} />
                                    <HomeOurProjectNameContainer>
                                        {projectName}
                                    </HomeOurProjectNameContainer>                                
                                </HomeOurProjectImageListItem>
                            ))                        
                        }
                    </HomeOurProjectImageContainer>  
                    <HomeOurProjectImageContainer $isactive={true}>
                        {
                            [...projectData, ...projectData].reverse().map(({id, projectName, image}, index) => (
                                <HomeOurProjectImageListItem key={`${id}-${index}`}>
                                    <HomeOurProjectImage src={image} alt={`project-image-${id}-${index}`} />
                                    <HomeOurProjectNameContainer>
                                        {projectName}
                                    </HomeOurProjectNameContainer>                                
                                </HomeOurProjectImageListItem>
                            ))                        
                        }
                    </HomeOurProjectImageContainer>
                    <HomeOurProjectImageContainer $isactive={false}>
                        {
                            [...projectData, ...projectData].reverse().map(({id, projectName, image}, index) => (
                                <HomeOurProjectImageListItem key={`${id}-${index}`}>
                                    <HomeOurProjectImage src={image} alt={`project-image-${id}-${index}`} />
                                    <HomeOurProjectNameContainer>
                                        {projectName}
                                    </HomeOurProjectNameContainer>                                
                                </HomeOurProjectImageListItem>
                            ))                        
                        }
                    </HomeOurProjectImageContainer>         
                </HomeOurProjectInfiniteImageScrollingContainer>
            </HomeOurProjectContainer>
    )
}
export default HomeOurProject

