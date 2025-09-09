import NotFound from '@/app/not-found';
import { ourProjectData } from '@/Components/Data';
import ProjectSlugCarausalDisplay from '@/Components/ProjectSlugCarausalDisplay';
import ProjectSlugImageCarausal from '@/Components/ProjectSlugImageCarausal';
import DisplayProjectImages from '@/Components/DisplayProjectImages';

const page = ({ params }) => {
  const { slug } = params;
  const checkProjectData = ourProjectData.find((eachItem) => eachItem.id === Number(slug));
  if (!checkProjectData) return <NotFound />;
  const { name, description, data } = checkProjectData;
  return (
    <>
      <ProjectSlugImageCarausal data={data} />
      <ProjectSlugCarausalDisplay
        data={data}
        name={name}
        description={description}
      />
      <DisplayProjectImages data={data} />
    </>

  );
};

export default page