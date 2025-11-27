import { Button } from '@/components/ui/button';
import { SelectedChapterIndexContext } from '@/context/SelectedChapterIndexContext';
import axios from 'axios';
import { CheckCircle, Loader2Icon, X } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useContext, useState } from 'react'
import YouTube from 'react-youtube';
import { toast } from 'sonner';

function ChapterContent({courseInfo,refreshData}) {
    const {courseId}=useParams();
    const {course,enrollCourse}=courseInfo ?? '';
   
    const courseContent=courseInfo?.courses?.courseContent;
    const {selectedChapterIndex,setSelectedChapterIndex}=useContext(SelectedChapterIndexContext);
    const videoData=courseContent?.[selectedChapterIndex]?.youtubeVideo;
    const topics=courseContent?.[selectedChapterIndex]?.courseData?.topics;

    let completedChapter=enrollCourse?.completedChapters ?? [];

    const [loading,setLoading]=useState(false);

    const markChapterCompleted=async()=>{
        setLoading(true);
            completedChapter.push(selectedChapterIndex);
            const result=await axios.put('/api/enrollCourse',{
                courseId:courseId,
                completedChapter:completedChapter,
            });

            console.log(result);
            refreshData();
            toast.success('Chapter Marked Completed!');
            setLoading(false);
        
    }

    const markIncompleteChapter=async()=>{
        setLoading(false);
            const completedChap=completedChapter.filter(item=>item!=selectedChapterIndex);
            const result=await axios.put('/api/enrollCourse',{
                courseId:courseId,
                completedChapter:completedChap 
            });

            console.log(result);
            refreshData();
            toast.success('Chapter Marked Incompleted!');
        setLoading(false);
    }


  return (
    <div className='p-10 ml-80'>
        <div className='flex justify-between items-center'>
        <h2 className='font-bold text-2xl'>{selectedChapterIndex+1}. {courseContent?.[selectedChapterIndex]?.courseData?.chapterName}</h2>
        {!completedChapter?.includes(selectedChapterIndex)? 
         <Button onClick={()=>markChapterCompleted()} disabled={loading}>
            {loading?<Loader2Icon className='animate-spin' /> :<CheckCircle/>} Mark as Completed </Button>:
        <Button variant='outline' onClick={markIncompleteChapter} disabled={loading}>{loading?<Loader2Icon className='animate-spin' /> :<X/>} Mark Incomplete</Button>}

        </div>

        <h2 className='my-2 font-bold text-lg'>Related Videos🎬</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2'>
            {videoData?.map((video,index)=>index < 3 && (
                <div key={index}>
                    <YouTube videoId={video?.videoId} opts={{
                        height:220,
                        width:350,
                        
                    }} />
                </div>
            ))}
        </div>

        <div className='mt-7'>
            {topics?.map((topic,index)=>(
                <div className='mt-10 p-5 bg-secondary rounded-2xl' key={index}>
                    <h2 className='font-bold text-2xl text-primary'>{index+1}. {topic?.topic}</h2>
                    <div dangerouslySetInnerHTML={{__html:topic?.content}} style={{lineHeight:2.5}}></div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ChapterContent