"use client"
import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Compass, LayoutDashboard, PencilRulerIcon, Receipt, UserCircle2Icon } from 'lucide-react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AddNewCourseDialog from './AddNewCourseDialog'


const SidebarOptions=[
     {
        title:'Dashboard',
        icon:LayoutDashboard,
        path:'/workspace/#'
    },

    {
        title:'My Learning',
        icon:LayoutDashboard,
        path:'/workspace/myLearning'
    },
    {
        title:'Explore Courses',
        icon:Compass,
        path:'/workspace/explore'
    },
    {
        title:'AI Tools',
        icon:PencilRulerIcon,
        path:'/workspace/ai-tools'
    },

    {
        title:'Billing',
        icon:Receipt,
        path:'/workspace/billing'
    },

    {
        title:'Profile',
        icon:UserCircle2Icon,
        path:'/workspace/profile'
    }
]

function AppSidebar() {
   const path=usePathname();
  return (
    <Sidebar>
      <SidebarHeader className='flex items-center flex-row p-4'>
        <Image src={'/logo.svg'} alt='logo' width={35} height={35} />
        <h2 className='text-3xl font-bold'>Learners</h2>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <AddNewCourseDialog>
                <Button>Create New Course</Button>
            </AddNewCourseDialog>
        </SidebarGroup>
        <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                    {SidebarOptions.map((item,index)=>(
                        <SidebarMenuItem key={index}>
                            <SidebarMenuButton asChild className={'p-5'}>
                                <Link href={item.path} className={`text-[17px] ${path.includes(item.path)&&'text-primary bg-blue-50'}`}>
                                <item.icon className='h-8 w-8' />
                                <span> {item.title} </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

export default AppSidebar