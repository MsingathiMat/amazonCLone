'use client'

import {
  LayoutDashboard,
  ListTodo,
  ChevronRight,
  Settings,
  BookOpen,
} from 'lucide-react'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ReactNode, useEffect, useState } from 'react'

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar'


/* ================================
   COLOR VARIABLES (EASILY CHANGEABLE)
================================ */
const ActiveColor = '#F4A023'       // Active menu background for main items
const HoverColor = '#77c1a5'        // Hover background color
const InactiveColor = 'transparent' // Default inactive background
const IndicatorColor = '#F4A023'     // Small circle for active sub-menu
const TextColor = '#000000'         // Default text color
const ActiveTextColor = '#ffffff'   // Active text color

const BASE_ROUTE = '/admin'

/* ================================
   OBJECT-BASED SIDEBAR CONFIG
================================ */
type SubMenu = { label: string; path: string }
type LinkItem = { label: string; icon?: React.ElementType; path: string }
type GroupItem = { label: string; icon: React.ElementType; children: SubMenu[] }

interface SidebarConfig {
  header: ReactNode[]
  content: (LinkItem | GroupItem)[]
  footer: LinkItem[]
}

const SIDEBAR_CONFIG: SidebarConfig = {
  header: [
    <Image className='m-5 ml-12' alt='lgo' width={120} height={50} src={"/assets/logo_long.svg"}/>
  ],
  content: [
    { label: 'Dashboard', icon: LayoutDashboard, path: 'dashboard' },
    {
      label: 'Product',
      icon: ListTodo,
      children: [
         { label: 'Create', path: 'addProduct' },
        { label: 'List', path: 'productList' }
       
      ],
    },
     {
      label: 'Category',
      icon: ListTodo,
      children: [
         { label: 'Create', path: 'addCategory' },
        { label: 'List', path: 'categoryList' }
       
      ],
    },
  ],
  footer: [
    { label: 'Learn', icon: BookOpen, path: 'learn' },
    { label: 'Settings', icon: Settings, path: 'settings' },
  ],
}

export function AppSidebar() {
  const pathname = usePathname()
  const [openMap, setOpenMap] = useState<Record<number, boolean>>({})

  const normalize = (path: string) =>
    path.replace(/\/+/g, '/').replace(/\/$/, '')

  const fullPath = (path = ''): string =>
    normalize(`${BASE_ROUTE}/${path}`)

  const isActive = (path = ''): boolean =>
    pathname === fullPath(path) || pathname.startsWith(fullPath(path) + '/')

  const isAnyChildActive = (children: SubMenu[]): boolean =>
    children.some(child => isActive(child.path))

  useEffect(() => {
    const next: Record<number, boolean> = {}
    SIDEBAR_CONFIG.content.forEach((item, index) => {
      if ('children' in item) next[index] = false
    })
    setOpenMap(next)
  }, [])

  const toggle = (index: number) => {
    setOpenMap(prev => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  return (
    <Sidebar>
      {/* HEADER */}
      <SidebarHeader>
        {
        SIDEBAR_CONFIG?.header?.map((comp,index)=><div key={index}>{comp}</div>)
        
        }
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="ml-2 pr-4">
            <SidebarMenu >
              {SIDEBAR_CONFIG.content.map((item, index) => {
                if ('path' in item) {
                  const Icon = item.icon
                  const active = isActive(item.path)
                  return (
                    <SidebarMenuItem  key={item.label}>
                      <SidebarMenuButton
                        asChild
                        style={{
                          backgroundColor: active ? ActiveColor : InactiveColor,
                          color: active ? ActiveTextColor : TextColor,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                        }}
                      >
                        <Link
                          href={fullPath(item.path)}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                          {Icon && <Icon />}
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                }

                if ('children' in item) {
                  const Icon = item.icon
                  const open = openMap[index] ?? false
                  const parentActive = isAnyChildActive(item.children)

                  return (
                    <SidebarMenuItem  key={item.label}>
                      {/* Parent button */}
                      <SidebarMenuButton className=' cursor-pointer'
                        onClick={() => toggle(index)}
                        style={{
                          backgroundColor: parentActive ? ActiveColor : InactiveColor,
                          color: parentActive ? ActiveTextColor : TextColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Icon />
                          <span>{item.label}</span>
                        </div>
                        <ChevronRight style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }} />
                      </SidebarMenuButton>

                      {/* Submenu */}
                      {open && (
                        <SidebarMenuSub >
                          {item.children.map(sub => {
                            const subActive = isActive(sub.path)
                            return (
                              <SidebarMenuSubItem key={sub.label}>
                                <SidebarMenuSubButton
                                  asChild
                                  style={{
                                    backgroundColor: InactiveColor, // Always transparent
                                    color: TextColor,
                                    display: 'flex',
                                    alignItems: 'center',
                                    
                                  }}
                                >
                                 <Link
  href={fullPath(sub.path)}
  style={{
    display: 'flex',
    alignItems: 'center',
    width: '100%',
   
  }}
>
  {subActive && (
    <span
      style={{
        width: '0.5rem',
        height: '0.5rem',
        borderRadius: '50%',
        backgroundColor: IndicatorColor,
        
      }}
    />
  )}
  <span>{sub.label}</span>
</Link>

                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            )
                          })}
                        </SidebarMenuSub>
                      )}
                    </SidebarMenuItem>
                  )
                }

                return null
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter>
        <SidebarMenu>
          {SIDEBAR_CONFIG.footer.map(item => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  style={{
                    backgroundColor: active ? ActiveColor : InactiveColor,
                    color: active ? ActiveTextColor : TextColor,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <Link
                    href={fullPath(item.path)}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    {Icon && <Icon />}
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
