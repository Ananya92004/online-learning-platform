// import { useParams } from 'next/navigation'
import React from 'react'
import EditCourse from '../../editCourse/[courseId]/page';

function ViewCourse() {
  // const {courseId} = useParams();
  return (
    <div>
      <EditCourse viewCourse={true} />
    </div>
  )
}

export default ViewCourse